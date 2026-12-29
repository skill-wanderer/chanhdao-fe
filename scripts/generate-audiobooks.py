#!/usr/bin/env python3
"""Resumable, crash-safe multi-worker audiobook generator for Chánh Đạo using VieNeu-TTS."""

from __future__ import annotations

import argparse
import html
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
from concurrent.futures import ProcessPoolExecutor, as_completed
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path

import numpy as np

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", line_buffering=True)
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", line_buffering=True)

REPO_ROOT = Path(__file__).resolve().parent.parent
LIBRARY_DIR = REPO_ROOT / ".output" / "public" / "_library"
DEFAULT_OUTPUT_DIR = "audio"
DEFAULT_VOICE = "Thiền Tâm Đức"
DEFAULT_PRECISION = "int8"
DEFAULT_BITRATE = "48k"
DEFAULT_WORKERS = 5
DEFAULT_THREADS = 2
DEFAULT_MAX_CHARS = 280

SKIP_TAGS = {"script", "style", "svg", "noscript", "sup"}
BLOCK_TAGS = {"h1", "h2", "h3", "h4", "h5", "h6", "p", "li", "blockquote", "aside", "tr", "td", "th"}
HEADING_TAGS = {"h1", "h2", "h3", "h4", "h5", "h6"}

CJK_RE = re.compile(r"[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\u3000-\u303f]+")
RETURN_GLYPHS_RE = re.compile(r"[↩↵↑]+")
EMPTY_PARENS_RE = re.compile(r"\(\s*[,.;:]*\s*\)|\[\s*[,.;:]*\s*\]")
LATIN_WORD_RE = re.compile(r"[A-Za-zÀ-ỹĐđ0-9]")

# Per-worker singleton state (populated once per process via _init_worker)
_WORKER_TTS = None
_WORKER_SR = 48000
_WORKER_VOICE = DEFAULT_VOICE
_WORKER_FFMPEG = None
_WORKER_BITRATE = DEFAULT_BITRATE
_WORKER_MAX_CHARS = DEFAULT_MAX_CHARS


def find_ffmpeg() -> str | None:
    path = shutil.which("ffmpeg")
    if path:
        return path
    local_app_data = os.environ.get("LOCALAPPDATA")
    if not local_app_data:
        return None
    winget_dir = Path(local_app_data) / "Microsoft" / "WinGet"
    if not winget_dir.exists():
        return None
    matches = sorted(winget_dir.rglob("ffmpeg.exe"))
    return str(matches[-1]) if matches else None


def clean_spoken_text(raw: str) -> str:
    text = html.unescape(raw)
    # Remove CJK/Hanzi characters and footnote glyphs/markers
    text = CJK_RE.sub(" ", text)
    text = RETURN_GLYPHS_RE.sub(" ", text)
    text = text.replace("(*)", " ")
    # Expand common Vietnamese abbreviations
    text = re.sub(r"\bHT\.", "Hòa thượng", text)
    text = re.sub(r"\bTT\.", "Thượng tọa", text)
    text = re.sub(r"\bĐĐ\.", "Đại đức", text)
    text = re.sub(r"\b(?:TP|Tp)\.", "Thành phố", text)
    text = re.sub(r"\b(?:NXB|Nxb)\.", "Nhà xuất bản", text)
    # Replace ampersand conjunction between words
    text = re.sub(r"\s+&\s+", " và ", text)
    # Normalize ellipses cleanly (keep lowercase continuation as comma pause)
    text = text.replace("…", "...")
    text = re.sub(r",\s*\.\.\.\s*(?=[a-zà-ỹđ])", ", ", text)
    text = re.sub(r",\s*\.\.\.", ".", text)
    text = re.sub(r"\.\.\.", ".", text)
    # Remove empty parens/brackets left after stripping Hanzi
    text = EMPTY_PARENS_RE.sub(" ", text)
    # Normalize quotes & whitespace/punctuation spacing
    text = text.replace("“", '"').replace("”", '"')
    text = re.sub(r"\s+", " ", text).strip()
    text = re.sub(r"\s+([,.;:?!])", r"\1", text)
    text = re.sub(r"\.{2,}", ".", text)
    text = re.sub(r":\.", ":", text)
    text = re.sub(r",\.", ".", text)
    text = re.sub(r"^[,.;:\s]+", "", text).strip()
    # Skip blocks without any Vietnamese/Latin/digit word characters (e.g. pure Hanzi)
    if not text or not LATIN_WORD_RE.search(text):
        return ""
    if text[-1] not in ".?!:":
        text += "."
    return text


class ChapterHTMLParser(HTMLParser):
    """Extract ordered spoken blocks (text, is_heading) from library chapter HTML."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.blocks: list[tuple[str, bool]] = []
        self._buf: list[str] = []
        self._skip_depth = 0
        self._heading_depth = 0

    def _flush(self, is_heading: bool = False) -> None:
        if not self._buf:
            return
        joined = "".join(self._buf)
        self._buf.clear()
        cleaned = clean_spoken_text(joined)
        if cleaned:
            self.blocks.append((cleaned, is_heading))

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        tag = tag.lower()
        if tag in SKIP_TAGS:
            self._skip_depth += 1
            return
        if self._skip_depth:
            return
        if tag == "br" or tag == "hr":
            self._flush(self._heading_depth > 0)
            return
        if tag in {"ul", "ol"}:
            self._flush(self._heading_depth > 0)
            return
        if tag in BLOCK_TAGS:
            self._flush(self._heading_depth > 0)
            if tag in HEADING_TAGS:
                self._heading_depth += 1

    def handle_endtag(self, tag: str) -> None:
        tag = tag.lower()
        if tag in SKIP_TAGS:
            if self._skip_depth > 0:
                self._skip_depth -= 1
            return
        if self._skip_depth:
            return
        if tag in BLOCK_TAGS:
            is_heading = tag in HEADING_TAGS or self._heading_depth > 0
            self._flush(is_heading)
            if tag in HEADING_TAGS and self._heading_depth > 0:
                self._heading_depth -= 1

    def handle_data(self, data: str) -> None:
        if self._skip_depth:
            return
        self._buf.append(data)

    def get_blocks(self) -> list[tuple[str, bool]]:
        self._flush(self._heading_depth > 0)
        return self.blocks


def _split_by_comma_or_words(text: str, max_chars: int) -> list[str]:
    subparts = re.split(r"(?<=,)\s+", text)
    out: list[str] = []
    cur = ""
    for sp in subparts:
        sp = sp.strip()
        if not sp:
            continue
        if not cur:
            if len(sp) <= max_chars:
                cur = sp
            else:
                words = sp.split()
                wcur = ""
                for w in words:
                    if not wcur:
                        wcur = w
                    elif len(wcur) + 1 + len(w) <= max_chars:
                        wcur = f"{wcur} {w}"
                    else:
                        out.append(wcur)
                        wcur = w
                if wcur:
                    out.append(wcur)
        elif len(cur) + 1 + len(sp) <= max_chars:
            cur = f"{cur} {sp}"
        else:
            out.append(cur)
            if len(sp) <= max_chars:
                cur = sp
            else:
                words = sp.split()
                wcur = ""
                for w in words:
                    if not wcur:
                        wcur = w
                    elif len(wcur) + 1 + len(w) <= max_chars:
                        wcur = f"{wcur} {w}"
                    else:
                        out.append(wcur)
                        wcur = w
                cur = wcur
    if cur:
        out.append(cur)
    return out


def split_long_block(text: str, max_chars: int = DEFAULT_MAX_CHARS) -> list[str]:
    text = text.strip()
    if len(text) <= max_chars:
        return [text]
    parts = re.split(r"(?<=[.?!;:])\s+", text)
    chunks: list[str] = []
    current = ""
    for part in parts:
        part = part.strip()
        if not part:
            continue
        if not current:
            if len(part) <= max_chars:
                current = part
            else:
                chunks.extend(_split_by_comma_or_words(part, max_chars))
        elif len(current) + 1 + len(part) <= max_chars:
            current = f"{current} {part}"
        else:
            chunks.append(current)
            if len(part) <= max_chars:
                current = part
            else:
                chunks.extend(_split_by_comma_or_words(part, max_chars))
                current = ""
    if current:
        chunks.append(current)
    return chunks


def extract_chunks(chapter_html: str, max_chars: int = DEFAULT_MAX_CHARS) -> list[tuple[str, float, bool, str]]:
    parser = ChapterHTMLParser()
    parser.feed(chapter_html)
    blocks = parser.get_blocks()

    chunks: list[tuple[str, float, bool, str]] = []
    current_section = ""
    for text, is_heading in blocks:
        if is_heading:
            current_section = text
        subchunks = split_long_block(text, max_chars=max_chars)
        for idx, sub in enumerate(subchunks):
            is_last_in_block = idx == len(subchunks) - 1
            if is_last_in_block:
                pause_s = 0.65 if is_heading else 0.55
            else:
                pause_s = 0.35
            chunks.append((sub, pause_s, is_heading, current_section))

    if chunks:
        last_text, _, last_heading, last_section = chunks[-1]
        chunks[-1] = (last_text, 0.4, last_heading, last_section)
    return chunks


def format_srt_time(seconds: float) -> str:
    total_ms = max(0, int(round(seconds * 1000)))
    hours, rem = divmod(total_ms, 3_600_000)
    mins, rem = divmod(rem, 60_000)
    secs, ms = divmod(rem, 1000)
    return f"{hours:02d}:{mins:02d}:{secs:02d},{ms:03d}"


def format_mmss(seconds: float) -> str:
    total = max(0, int(round(seconds)))
    mins, secs = divmod(total, 60)
    return f"{mins:02d}:{secs:02d}"


def build_srt_text(cues: list[dict]) -> str:
    lines: list[str] = []
    for idx, cue in enumerate(cues, start=1):
        lines.append(str(idx))
        lines.append(f"{format_srt_time(cue['start'])} --> {format_srt_time(cue['end'])}")
        lines.append(cue["text"])
        lines.append("")
    return "\n".join(lines)


def is_chapter_complete(out_dir: Path, book_slug: str, chapter_slug: str) -> bool:
    ch_dir = out_dir / book_slug
    mp3_path = ch_dir / f"{chapter_slug}.mp3"
    ts_path = ch_dir / f"{chapter_slug}.timestamps.json"
    return mp3_path.exists() and mp3_path.stat().st_size > 1024 and ts_path.exists()


def _init_worker(precision: str, threads: int, voice: str, bitrate: str, max_chars: int) -> None:
    global _WORKER_TTS, _WORKER_SR, _WORKER_VOICE, _WORKER_FFMPEG, _WORKER_BITRATE, _WORKER_MAX_CHARS
    os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
    from vieneu import Vieneu

    _WORKER_TTS = Vieneu(mode="v3turbo", precision=precision, threads=threads)
    _WORKER_SR = int(getattr(_WORKER_TTS, "sample_rate", 48000))
    _WORKER_VOICE = voice
    _WORKER_FFMPEG = find_ffmpeg()
    _WORKER_BITRATE = bitrate
    _WORKER_MAX_CHARS = max_chars
    if not _WORKER_FFMPEG:
        raise RuntimeError("ffmpeg executable not found inside worker process.")


def _synthesize_chapter_task(task: dict) -> dict:
    book_slug = task["book_slug"]
    chapter_slug = task["chapter_slug"]
    out_dir = Path(task["out_dir"])
    ch_json_path = LIBRARY_DIR / "books" / book_slug / f"{chapter_slug}.json"
    ch_dir = out_dir / book_slug
    ch_dir.mkdir(parents=True, exist_ok=True)

    mp3_path = ch_dir / f"{chapter_slug}.mp3"
    srt_path = ch_dir / f"{chapter_slug}.srt"
    ts_path = ch_dir / f"{chapter_slug}.timestamps.json"

    tmp_mp3 = ch_dir / f"{chapter_slug}.tmp.mp3"
    tmp_srt = ch_dir / f"{chapter_slug}.tmp.srt"
    tmp_json = ch_dir / f"{chapter_slug}.tmp.json"
    tmp_wav_path: Path | None = None

    try:
        chapter_data = json.loads(ch_json_path.read_text(encoding="utf-8"))
        chunks = extract_chunks(chapter_data.get("html", ""), max_chars=_WORKER_MAX_CHARS)
        if not chunks:
            return {
                "ok": False,
                "book_slug": book_slug,
                "chapter_slug": chapter_slug,
                "error": "No speakable text extracted after normalization.",
            }

        audio_parts: list[np.ndarray] = []
        timestamps: list[dict] = []
        cursor_samples = 0
        spoken_word_count = 0
        t0 = time.perf_counter()

        for i, (chunk_text, pause_s, is_heading, section) in enumerate(chunks, start=1):
            spoken_word_count += len(chunk_text.split())
            audio = _WORKER_TTS.infer(
                text=chunk_text,
                voice=_WORKER_VOICE,
                max_chars=_WORKER_MAX_CHARS,
                silence_p=0.15,
            )
            arr = np.asarray(audio, dtype=np.float32).reshape(-1)
            c_start = cursor_samples / _WORKER_SR
            c_end = (cursor_samples + len(arr)) / _WORKER_SR
            timestamps.append(
                {
                    "index": i,
                    "start": round(c_start, 3),
                    "end": round(c_end, 3),
                    "text": chunk_text,
                    "is_heading": is_heading,
                    "section": section,
                }
            )
            audio_parts.append(arr)
            cursor_samples += len(arr)
            if pause_s > 0:
                pause_samples = int(round(pause_s * _WORKER_SR))
                audio_parts.append(np.zeros(pause_samples, dtype=np.float32))
                cursor_samples += pause_samples

        gen_elapsed = time.perf_counter() - t0
        full_audio = np.concatenate(audio_parts)
        duration = len(full_audio) / _WORKER_SR

        peak = float(np.max(np.abs(full_audio))) if full_audio.size else 0.0
        if peak > 0.99:
            full_audio = full_audio * (0.95 / peak)

        fd, tmp_wav_name = tempfile.mkstemp(prefix=f"{book_slug}_{chapter_slug}_", suffix=".wav")
        os.close(fd)
        tmp_wav_path = Path(tmp_wav_name)
        _WORKER_TTS.save(full_audio, tmp_wav_path)

        cmd = [
            _WORKER_FFMPEG,
            "-y",
            "-loglevel",
            "error",
            "-i",
            str(tmp_wav_path),
            "-ac",
            "1",
            "-b:a",
            _WORKER_BITRATE,
            str(tmp_mp3),
        ]
        res = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
        if res.returncode != 0:
            raise RuntimeError(f"ffmpeg failed ({res.returncode}): {res.stderr.strip()}")

        ts_payload = {
            "book": book_slug,
            "chapter": chapter_slug,
            "bookTitle": chapter_data.get("bookTitle", book_slug),
            "title": chapter_data.get("title", chapter_slug),
            "voice": _WORKER_VOICE,
            "sample_rate": _WORKER_SR,
            "duration": round(duration, 3),
            "words": spoken_word_count,
            "chunks": timestamps,
        }
        tmp_srt.write_text(build_srt_text(timestamps), encoding="utf-8")
        tmp_json.write_text(json.dumps(ts_payload, ensure_ascii=False, indent=2), encoding="utf-8")

        # Atomic replace so interrupted runs never leave partial final files
        os.replace(tmp_mp3, mp3_path)
        os.replace(tmp_srt, srt_path)
        os.replace(tmp_json, ts_path)

        mp3_bytes = mp3_path.stat().st_size
        syl_per_min = (spoken_word_count / (duration / 60.0)) if duration > 0 else 0.0
        rtf = (gen_elapsed / duration) if duration > 0 else 0.0

        return {
            "ok": True,
            "book_slug": book_slug,
            "chapter_slug": chapter_slug,
            "title": chapter_data.get("title", chapter_slug),
            "chunks": len(chunks),
            "words": spoken_word_count,
            "duration": round(duration, 3),
            "gen_elapsed": round(gen_elapsed, 3),
            "mp3_bytes": mp3_bytes,
            "syl_per_min": round(syl_per_min, 1),
            "rtf": round(rtf, 3),
        }
    except Exception as exc:
        for p in (tmp_mp3, tmp_srt, tmp_json):
            try:
                if p.exists():
                    p.unlink()
            except OSError:
                pass
        return {
            "ok": False,
            "book_slug": book_slug,
            "chapter_slug": chapter_slug,
            "error": f"{type(exc).__name__}: {exc}",
        }
    finally:
        if tmp_wav_path and tmp_wav_path.exists():
            try:
                tmp_wav_path.unlink()
            except OSError:
                pass


class Logger:
    def __init__(self, log_path: Path | None) -> None:
        self._fp = log_path.open("a", encoding="utf-8", buffering=1) if log_path else None

    def write(self, msg: str) -> None:
        ts = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        line = f"[{ts}] {msg}"
        print(line, flush=True)
        if self._fp:
            self._fp.write(line + "\n")
            self._fp.flush()

    def close(self) -> None:
        if self._fp:
            self._fp.close()
            self._fp = None


def load_books_and_chapters(order: str, books_filter: set[str] | None) -> list[dict]:
    index_data = json.loads((LIBRARY_DIR / "index.json").read_text(encoding="utf-8"))
    books = list(index_data.get("books", index_data))

    if books_filter:
        books = [b for b in books if b["slug"] in books_filter]

    if order == "shortest":
        books.sort(key=lambda b: (int(b.get("words", 0)), b["slug"]))
    elif order == "slug":
        books.sort(key=lambda b: b["slug"])
    # "library" keeps index.json order

    catalog: list[dict] = []
    for b in books:
        b_slug = b["slug"]
        b_json_path = LIBRARY_DIR / "books" / f"{b_slug}.json"
        if not b_json_path.exists():
            continue
        b_json = json.loads(b_json_path.read_text(encoding="utf-8"))
        chapters = [
            {
                "slug": ch["slug"],
                "title": ch.get("title", ch["slug"]),
                "words": int(ch.get("words", 0)),
            }
            for ch in b_json.get("chapters", [])
        ]
        catalog.append(
            {
                "slug": b_slug,
                "title": b.get("title", b_slug),
                "words": int(b.get("words", 0)),
                "chapters": chapters,
            }
        )
    return catalog


def scan_existing_progress(catalog: list[dict], out_dir: Path) -> tuple[int, int, float, int]:
    """Return (completed_books, completed_chapters, completed_audio_sec, total_mp3_bytes)."""
    completed_books = 0
    completed_chapters = 0
    completed_audio_sec = 0.0
    total_mp3_bytes = 0

    for b in catalog:
        b_slug = b["slug"]
        b_done = 0
        for ch in b["chapters"]:
            c_slug = ch["slug"]
            if is_chapter_complete(out_dir, b_slug, c_slug):
                b_done += 1
                completed_chapters += 1
                mp3_path = out_dir / b_slug / f"{c_slug}.mp3"
                ts_path = out_dir / b_slug / f"{c_slug}.timestamps.json"
                total_mp3_bytes += mp3_path.stat().st_size
                try:
                    ts_data = json.loads(ts_path.read_text(encoding="utf-8"))
                    completed_audio_sec += float(ts_data.get("duration", 0.0))
                except Exception:
                    pass
        if b["chapters"] and b_done == len(b["chapters"]):
            completed_books += 1

    return completed_books, completed_chapters, completed_audio_sec, total_mp3_bytes


def write_progress_json(
    out_dir: Path,
    *,
    voice: str,
    precision: str,
    workers: int,
    threads: int,
    bitrate: str,
    total_books: int,
    total_chapters: int,
    completed_books: int,
    completed_chapters: int,
    completed_audio_sec: float,
    total_mp3_bytes: int,
    session_gen_sec: float,
    session_audio_sec: float,
    session_done: int,
    session_failed: int,
    remaining_chapters: int,
    remaining_words: int,
    wall_elapsed_sec: float,
) -> None:
    avg_rtf = (session_gen_sec / session_audio_sec) if session_audio_sec > 0 else None
    est_remaining_audio_sec = remaining_words / (165.0 / 60.0) if remaining_words > 0 else 0.0
    est_remaining_wall_hours = None
    if session_audio_sec > 0 and wall_elapsed_sec > 0:
        throughput_audio_per_wall = session_audio_sec / wall_elapsed_sec
        est_remaining_wall_hours = round((est_remaining_audio_sec / throughput_audio_per_wall) / 3600.0, 2)

    payload = {
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "voice": voice,
        "precision": precision,
        "workers": workers,
        "threads_per_worker": threads,
        "bitrate": bitrate,
        "completed_books": completed_books,
        "total_books": total_books,
        "completed_chapters": completed_chapters,
        "total_chapters": total_chapters,
        "remaining_chapters": remaining_chapters,
        "remaining_words": remaining_words,
        "completed_audio_hours": round(completed_audio_sec / 3600.0, 3),
        "total_mp3_mb": round(total_mp3_bytes / (1024 * 1024), 2),
        "session_completed": session_done,
        "session_failed": session_failed,
        "session_wall_minutes": round(wall_elapsed_sec / 60.0, 2),
        "avg_worker_rtf": round(avg_rtf, 3) if avg_rtf is not None else None,
        "est_remaining_hours": est_remaining_wall_hours,
    }
    prog_path = out_dir / "_progress.json"
    tmp_path = out_dir / "_progress.tmp.json"
    tmp_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp_path, prog_path)


def append_warning(out_dir: Path, message: str) -> None:
    ts = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    warn_path = out_dir / "_warnings.log"
    with warn_path.open("a", encoding="utf-8") as wf:
        wf.write(f"[{ts}] {message}\n")


def main() -> int:
    parser = argparse.ArgumentParser(description="Batch-generate Chánh Đạo audiobooks into audio/.")
    parser.add_argument("--order", choices=("shortest", "library", "slug"), default="shortest")
    parser.add_argument("--books", default=None, help="Comma-separated book slugs to process")
    parser.add_argument("--limit-chapters", type=int, default=0, help="Stop after queuing N pending chapters (0 = all)")
    parser.add_argument("--voice", default=DEFAULT_VOICE)
    parser.add_argument("--precision", choices=("fp32", "int8"), default=DEFAULT_PRECISION)
    parser.add_argument("--bitrate", default=DEFAULT_BITRATE)
    parser.add_argument("--workers", type=int, default=DEFAULT_WORKERS)
    parser.add_argument("--threads", type=int, default=DEFAULT_THREADS)
    parser.add_argument("--max-chars", type=int, default=DEFAULT_MAX_CHARS)
    parser.add_argument("--output-dir", default=DEFAULT_OUTPUT_DIR)
    parser.add_argument("--log-file", default=None, help="Optional path to append live progress logs")
    parser.add_argument("--dry-run", action="store_true", help="List pending books/chapters without synthesizing")
    args = parser.parse_args()

    out_dir = Path(args.output_dir)
    if not out_dir.is_absolute():
        out_dir = REPO_ROOT / out_dir
    out_dir.mkdir(parents=True, exist_ok=True)

    log_path = Path(args.log_file) if args.log_file else None
    if log_path and not log_path.is_absolute():
        log_path = REPO_ROOT / log_path
    if log_path:
        log_path.parent.mkdir(parents=True, exist_ok=True)
    logger = Logger(log_path)

    try:
        books_filter = None
        if args.books:
            books_filter = {s.strip() for s in args.books.split(",") if s.strip()}

        catalog = load_books_and_chapters(args.order, books_filter)
        total_books = len(catalog)
        total_chapters = sum(len(b["chapters"]) for b in catalog)
        book_chapter_totals = {b["slug"]: len(b["chapters"]) for b in catalog}

        completed_books, completed_chapters, completed_audio_sec, total_mp3_bytes = scan_existing_progress(catalog, out_dir)
        book_done_counts: dict[str, int] = {}
        pending_tasks: list[dict] = []
        remaining_words = 0

        for b in catalog:
            b_slug = b["slug"]
            done_in_book = 0
            for ch in b["chapters"]:
                c_slug = ch["slug"]
                if is_chapter_complete(out_dir, b_slug, c_slug):
                    done_in_book += 1
                    continue
                remaining_words += ch["words"]
                pending_tasks.append(
                    {
                        "book_slug": b_slug,
                        "book_title": b["title"],
                        "chapter_slug": c_slug,
                        "chapter_title": ch["title"],
                        "words": ch["words"],
                        "out_dir": str(out_dir),
                    }
                )
            book_done_counts[b_slug] = done_in_book

        if args.limit_chapters > 0:
            pending_tasks = pending_tasks[: args.limit_chapters]

        logger.write(
            f"START order={args.order} voice='{args.voice}' precision={args.precision} "
            f"workers={args.workers} threads={args.threads} bitrate={args.bitrate}"
        )
        logger.write(
            f"STATUS books={completed_books}/{total_books} chapters={completed_chapters}/{total_chapters} "
            f"pending={len(pending_tasks)} remaining_words={remaining_words:,} "
            f"already_audio={completed_audio_sec/3600:.2f}h ({total_mp3_bytes/(1024*1024):.2f} MB)"
        )

        if args.dry_run:
            for t in pending_tasks[:25]:
                logger.write(f"  PENDING {t['book_slug']}/{t['chapter_slug']} ({t['words']} words)")
            if len(pending_tasks) > 25:
                logger.write(f"  ... and {len(pending_tasks) - 25} more pending chapters")
            return 0

        if not pending_tasks:
            write_progress_json(
                out_dir,
                voice=args.voice,
                precision=args.precision,
                workers=args.workers,
                threads=args.threads,
                bitrate=args.bitrate,
                total_books=total_books,
                total_chapters=total_chapters,
                completed_books=completed_books,
                completed_chapters=completed_chapters,
                completed_audio_sec=completed_audio_sec,
                total_mp3_bytes=total_mp3_bytes,
                session_gen_sec=0.0,
                session_audio_sec=0.0,
                session_done=0,
                session_failed=0,
                remaining_chapters=0,
                remaining_words=0,
                wall_elapsed_sec=0.0,
            )
            logger.write("ALL SELECTED CHAPTERS ALREADY COMPLETE.")
            return 0

        if not find_ffmpeg():
            logger.write("ERROR: ffmpeg executable not found.")
            return 1

        session_start = time.perf_counter()
        session_done = 0
        session_failed = 0
        session_gen_sec = 0.0
        session_audio_sec = 0.0
        remaining_chapters = len(pending_tasks)

        workers = max(1, min(args.workers, len(pending_tasks)))
        logger.write(f"Launching {workers} worker process(es) (first model load may take ~10-20s)...")

        try:
            with ProcessPoolExecutor(
                max_workers=workers,
                initializer=_init_worker,
                initargs=(args.precision, args.threads, args.voice, args.bitrate, args.max_chars),
            ) as executor:
                futures = {executor.submit(_synthesize_chapter_task, task): task for task in pending_tasks}
                for fut in as_completed(futures):
                    task = futures[fut]
                    try:
                        res = fut.result()
                    except Exception as exc:
                        res = {
                            "ok": False,
                            "book_slug": task["book_slug"],
                            "chapter_slug": task["chapter_slug"],
                            "error": f"WorkerError: {exc}",
                        }

                    remaining_chapters -= 1
                    remaining_words = max(0, remaining_words - task["words"])

                    if res["ok"]:
                        session_done += 1
                        completed_chapters += 1
                        completed_audio_sec += res["duration"]
                        total_mp3_bytes += res["mp3_bytes"]
                        session_gen_sec += res["gen_elapsed"]
                        session_audio_sec += res["duration"]

                        b_slug = res["book_slug"]
                        book_done_counts[b_slug] = book_done_counts.get(b_slug, 0) + 1
                        book_finished = book_done_counts[b_slug] == book_chapter_totals.get(b_slug, -1)
                        if book_finished:
                            completed_books += 1

                        wall_s = time.perf_counter() - session_start
                        logger.write(
                            f"DONE [{completed_chapters}/{total_chapters}] {b_slug}/{res['chapter_slug']} | "
                            f"{format_mmss(res['duration'])} audio in {format_mmss(res['gen_elapsed'])} "
                            f"(RTF {res['rtf']:.2f}x, {res['syl_per_min']:.0f} syl/m, {res['mp3_bytes']/1024:.0f} KB)"
                        )
                        if res["syl_per_min"] < 100 or res["syl_per_min"] > 240:
                            warn_msg = (
                                f"PACE_WARN {b_slug}/{res['chapter_slug']}: "
                                f"{res['syl_per_min']} syl/min ({res['words']} words, {res['duration']}s)"
                            )
                            append_warning(out_dir, warn_msg)
                            logger.write(f"WARN {warn_msg}")
                        if book_finished:
                            logger.write(f"BOOK_COMPLETE [{completed_books}/{total_books}] {b_slug}")
                    else:
                        session_failed += 1
                        err_msg = f"FAIL {res['book_slug']}/{res['chapter_slug']}: {res.get('error')}"
                        append_warning(out_dir, err_msg)
                        logger.write(err_msg)

                    write_progress_json(
                        out_dir,
                        voice=args.voice,
                        precision=args.precision,
                        workers=workers,
                        threads=args.threads,
                        bitrate=args.bitrate,
                        total_books=total_books,
                        total_chapters=total_chapters,
                        completed_books=completed_books,
                        completed_chapters=completed_chapters,
                        completed_audio_sec=completed_audio_sec,
                        total_mp3_bytes=total_mp3_bytes,
                        session_gen_sec=session_gen_sec,
                        session_audio_sec=session_audio_sec,
                        session_done=session_done,
                        session_failed=session_failed,
                        remaining_chapters=remaining_chapters,
                        remaining_words=remaining_words,
                        wall_elapsed_sec=time.perf_counter() - session_start,
                    )
        except KeyboardInterrupt:
            logger.write("INTERRUPTED by user. Completed chapters are saved safely; rerun to resume.")
            return 130

        wall_total = time.perf_counter() - session_start
        logger.write(
            f"FINISHED session_done={session_done} session_failed={session_failed} "
            f"books={completed_books}/{total_books} chapters={completed_chapters}/{total_chapters} "
            f"total_audio={completed_audio_sec/3600:.2f}h ({total_mp3_bytes/(1024*1024):.2f} MB) "
            f"wall={wall_total/60:.1f}m"
        )
        return 0 if session_failed == 0 else 1
    finally:
        logger.close()


if __name__ == "__main__":
    raise SystemExit(main())

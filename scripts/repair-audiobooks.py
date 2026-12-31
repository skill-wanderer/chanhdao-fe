#!/usr/bin/env python3
"""Surgically repairs bad chunks (loops, 24 s cap cutoffs, skipped clauses) in existing MP3s.

    .venv-tts\\Scripts\\python.exe scripts\\repair-audiobooks.py --published-only --dry-run
    .venv-tts\\Scripts\\python.exe scripts\\repair-audiobooks.py --published-only --workers 2
    .venv-tts\\Scripts\\python.exe scripts\\repair-audiobooks.py --books book-a,book-b

Leaves every clean chunk untouched: decodes each affected chapter MP3 to mono float32,
re-synthesizes only the flagged chunks at max_chars=140 (matching speech RMS volume),
splices them back at exact timestamps.json boundaries, checks textHash and MP3 size,
and atomically replaces .mp3, .srt, and .timestamps.json.
"""

from __future__ import annotations

import argparse
from collections import Counter
import importlib.util
import json
import multiprocessing
import os
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path

import numpy as np

SCRIPTS_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS_DIR))

from audiobook_text import (  # noqa: E402
    AUDIO_DIR,
    DEFAULT_BITRATE,
    DEFAULT_MAX_CHARS,
    DRAFTS_FOLDER,
    REPO_ROOT,
    chapter_files,
    find_ffmpeg,
    read_times,
    size_fits,
    split_long_block,
    text_hash,
    use_utf8_output,
)


def _load_generator():
    spec = importlib.util.spec_from_file_location("generate_audiobooks", SCRIPTS_DIR / "generate-audiobooks.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


generator = _load_generator()

DEFAULT_LIST_FILE = Path(os.environ.get("AUDIOBOOK_LIST_FILE") or REPO_ROOT / "app" / "data" / "library-audio.json")
URL_RE = re.compile(r"https?:|www\.|@")


def needs_repair(chunk: dict) -> tuple[bool, str]:
    """Return (flagged, reason) for a chunk entry from timestamps.json."""
    text = chunk.get("text", "").strip()
    if not text or URL_RE.search(text):
        return False, ""
    dur = float(chunk["end"]) - float(chunk["start"])
    off = generator.odd_length(text, dur)
    exp = generator.expected_seconds(text)
    if off > 0:
        if dur >= generator.FRAME_CAP_SECONDS:
            return True, "24s-cap"
        return True, ("loop/long" if dur > exp else "short")
    if len(text) >= 150 and (exp - dur) >= 1.8:
        return True, "skipped"
    return False, ""


def speech_rms(wav: np.ndarray) -> float:
    """Active-speech RMS (samples above 0.015), falling back to full RMS if quiet."""
    if not len(wav):
        return 0.0
    active = wav[np.abs(wav) > 0.015]
    if len(active) < 480:
        active = wav
    return float(np.sqrt(np.mean(active.astype(np.float64) ** 2)))


def match_volume(sound: np.ndarray, target_rms: float) -> np.ndarray:
    """Scale replacement speech gently to match the chapter's existing speech RMS."""
    rep_rms = speech_rms(sound)
    if rep_rms > 1e-4 and target_rms > 1e-4:
        gain = min(1.5, max(0.5, target_rms / rep_rms))
        sound = sound * np.float32(gain)
    peak = float(np.max(np.abs(sound))) if len(sound) else 0.0
    if peak > 0.95:
        sound = sound * np.float32(0.95 / peak)
    return sound.astype(np.float32, copy=False)


def decode_mp3(ffmpeg: str, mp3_path: Path, sample_rate: int) -> np.ndarray:
    cmd = [ffmpeg, "-v", "error", "-i", str(mp3_path), "-f", "f32le", "-ac", "1", "-ar", str(sample_rate), "-"]
    raw = subprocess.check_output(cmd)
    return np.frombuffer(raw, dtype=np.float32).copy()


def encode_mp3(ffmpeg: str, f32_path: Path, target: Path, sample_rate: int, bitrate: str, peak: float) -> None:
    command = [ffmpeg, "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(sample_rate), "-ac", "1", "-i", str(f32_path)]
    if peak > 0.99:
        command += ["-af", f"volume={0.95 / peak:.6f}"]
    command += ["-ac", "1", "-b:a", bitrate, str(target)]
    result = subprocess.run(command, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if result.returncode != 0:
        raise RuntimeError(f"ffmpeg failed ({result.returncode}): {result.stderr.strip()[-300:]}")


CHUNK_TARGET_RE = re.compile(r"^([^/#]+)/([^/#]+)#(\d+)$")


def _words(s: str) -> list[str]:
    return re.findall(r"[^\W\d_]+", s.lower())


def _bigrams(s: str) -> set[tuple[str, str]]:
    words = _words(s)
    return {(words[i], words[i + 1]) for i in range(len(words) - 1)}


def _has_repeat(s: str) -> bool:
    words = _words(s)
    if any(v >= 2 for v in Counter(words).values()):
        return True
    bigrams = [(words[i], words[i + 1]) for i in range(len(words) - 1)]
    return any(v >= 2 for v in Counter(bigrams).values())


def split_for_manual_repair(text: str, target_chars: int = 55, hard_max: int = DEFAULT_MAX_CHARS) -> list[str]:
    """Split a chunk along sentence/comma boundaries so repeated phrases are separated."""
    text = text.strip()
    if not text:
        return []
    clauses: list[str] = []
    for sent in re.split(r"(?<=[.?!;:])\s+", text):
        sent = sent.strip()
        if not sent:
            continue
        if len(sent) <= target_chars and not _has_repeat(sent):
            clauses.append(sent)
        else:
            for piece in re.split(r"(?<=,)\s+", sent):
                piece = piece.strip()
                if not piece:
                    continue
                if len(piece) <= hard_max:
                    clauses.append(piece)
                else:
                    clauses.extend(split_long_block(piece, max_chars=hard_max))
    out: list[str] = []
    for cl in clauses:
        if (
            out
            and len(out[-1]) + 1 + len(cl) <= target_chars
            and not (_bigrams(out[-1]) & _bigrams(cl))
            and len(set(_words(out[-1])) & set(_words(cl))) < 2
        ):
            out[-1] = f"{out[-1]} {cl}"
        else:
            out.append(cl)
    return out or [text]


def parse_chunk_targets(audio_dir: Path, spec: str) -> list[dict]:
    """Parse comma-separated 1-based book/chapter#index targets into repair tasks."""
    entries = [item.strip() for item in spec.split(",") if item.strip()]
    if not entries:
        raise ValueError("No chunk targets provided in --chunks")
    grouped: dict[tuple[str, str], set[int]] = {}
    times_cache: dict[tuple[str, str], dict] = {}
    for entry in entries:
        match = CHUNK_TARGET_RE.match(entry)
        if not match:
            raise ValueError(f"Invalid chunk target {entry!r} (expected book/chapter#index with 1-based index)")
        book, chapter, idx_str = match.groups()
        index = int(idx_str)
        key = (book, chapter)
        if key not in times_cache:
            if (audio_dir / DRAFTS_FOLDER / book / f"{chapter}.jsonl").exists():
                raise ValueError(f"Target chapter {book}/{chapter} has an active draft in {DRAFTS_FOLDER}/")
            files = chapter_files(audio_dir, book, chapter)
            if not files.mp3.exists() or not files.times.exists():
                raise ValueError(f"Missing MP3 or timestamps.json for {book}/{chapter}")
            times = read_times(files.times)
            if times is None:
                raise ValueError(f"Broken timestamps.json for {book}/{chapter}")
            if not size_fits(files.mp3.stat().st_size, times["duration"], times.get("bitrate", DEFAULT_BITRATE)):
                raise ValueError(f"MP3 size mismatch for {book}/{chapter}")
            times_cache[key] = times
        total = len(times_cache[key]["chunks"])
        if index < 1 or index > total:
            raise ValueError(f"Chunk index #{index} out of range for {book}/{chapter} (1..{total})")
        grouped.setdefault(key, set()).add(index - 1)
    return [
        {"book": book, "chapter": chapter, "flagged": [(idx, "manual") for idx in sorted(indices)]}
        for (book, chapter), indices in sorted(grouped.items())
    ]


def find_tasks(audio_dir: Path, books: set[str] | None) -> list[dict]:
    """Scan existing completed chapters and return those with chunks needing repair."""
    tasks: list[dict] = []
    for p in sorted(audio_dir.rglob("*.timestamps.json")):
        book = p.parent.name
        if book.startswith("_"):
            continue
        if books is not None and book not in books:
            continue
        chapter = p.name.removesuffix(".timestamps.json")
        if chapter.endswith(".tmp") or chapter.endswith(".repair.tmp"):
            continue
        if (audio_dir / DRAFTS_FOLDER / book / f"{chapter}.jsonl").exists():
            continue
        files = chapter_files(audio_dir, book, chapter)
        if not files.mp3.exists() or not files.times.exists():
            continue
        times = read_times(files.times)
        if times is None:
            continue
        if not size_fits(files.mp3.stat().st_size, times["duration"], times.get("bitrate", DEFAULT_BITRATE)):
            continue
        flagged = []
        for idx, chunk in enumerate(times["chunks"]):
            flag, reason = needs_repair(chunk)
            if flag:
                flagged.append((idx, reason))
        if flagged:
            tasks.append({"book": book, "chapter": chapter, "flagged": flagged})
    return tasks


def repair_chapter(reader, audio_dir: Path, settings: dict, task: dict) -> dict:
    book, chapter = task["book"], task["chapter"]
    name = f"{book}/{chapter}"
    if (audio_dir / DRAFTS_FOLDER / book / f"{chapter}.jsonl").exists():
        return {"ok": True, "name": name, "skipped": "draft active", "repaired": 0, "kept": [], "doubtful": []}

    files = chapter_files(audio_dir, book, chapter)
    times = read_times(files.times)
    if times is None or not files.mp3.exists():
        return {"ok": False, "name": name, "error": "missing or broken files"}
    bitrate = times.get("bitrate", settings["bitrate"])
    if not size_fits(files.mp3.stat().st_size, times["duration"], bitrate):
        return {"ok": False, "name": name, "error": "original MP3 size mismatch"}

    sr = int(times.get("sample_rate", reader.sample_rate))
    if sr != reader.sample_rate:
        return {"ok": False, "name": name, "error": f"sample rate mismatch ({sr} != {reader.sample_rate})"}

    chunks: list[dict] = times["chunks"]
    old_hash = times.get("textHash") or text_hash(" ".join(c["text"] for c in chunks))
    pcm = decode_mp3(reader.ffmpeg, files.mp3, sr)
    if abs(len(pcm) / sr - float(times["duration"])) > 1.0:
        return {"ok": False, "name": name, "error": f"decoded duration {len(pcm) / sr:.2f}s != {times['duration']:.2f}s"}
    target_rms = speech_rms(pcm)

    replacements: dict[int, list[tuple[str, np.ndarray]]] = {}
    kept: list[str] = []
    doubtful: list[str] = []

    for idx, reason in task["flagged"]:
        chunk = chunks[idx]
        text = chunk["text"].strip()
        orig_dur = float(chunk["end"]) - float(chunk["start"])
        exp = generator.expected_seconds(text)
        old_off = max(
            generator.odd_length(text, orig_dur),
            (exp - orig_dur) if (len(text) >= 150 and (exp - orig_dur) >= 1.8) else 0.0,
        )
        sub_texts = (
            split_for_manual_repair(text, hard_max=settings["max_chars"])
            if reason == "manual"
            else split_long_block(text, max_chars=settings["max_chars"])
        )
        sub_results: list[tuple[str, np.ndarray]] = []
        sub_offs: list[float] = []
        for sub_text in sub_texts:
            sub_wav, sub_off = reader.say(sub_text)
            sub_wav = match_volume(sub_wav, target_rms)
            sub_results.append((sub_text, sub_wav))
            sub_offs.append(sub_off)
        new_off = sum(sub_offs)
        accept = (
            reason == "manual"
            or new_off == 0.0
            or new_off < old_off
            or orig_dur >= generator.FRAME_CAP_SECONDS
            or len(sub_texts) > 1
        )
        if not accept:
            kept.append(f"#{idx + 1} ({reason}, {orig_dur:.1f}s->new off={new_off:.2f}s): {text[:60]}")
            continue
        replacements[idx] = sub_results
        if new_off > 0:
            doubtful.append(f"#{idx + 1} ({reason}, off={new_off:.2f}s): {text[:60]}")

    if not replacements:
        return {"ok": True, "name": name, "repaired": 0, "kept": kept, "doubtful": doubtful, "old_dur": times["duration"], "new_dur": times["duration"]}

    # Splice clean PCM runs and replacement sub-chunks together
    audio_parts: list[np.ndarray] = []
    new_chunks: list[dict] = []
    spans: list[tuple[int, float, float, int]] = []
    cursor_samples = 0
    i = 0
    n = len(chunks)
    while i < n:
        if i not in replacements:
            run_start = i
            while i + 1 < n and (i + 1) not in replacements:
                i += 1
            run_end = i
            orig_s0 = 0 if run_start == 0 else round(float(chunks[run_start]["start"]) * sr)
            orig_s1 = len(pcm) if run_end == n - 1 else round(float(chunks[run_end + 1]["start"]) * sr)
            orig_s0 = min(len(pcm), max(0, orig_s0))
            orig_s1 = min(len(pcm), max(orig_s0, orig_s1))
            shift_s = (cursor_samples - orig_s0) / sr
            audio_parts.append(pcm[orig_s0:orig_s1])
            cursor_samples += orig_s1 - orig_s0
            for k in range(run_start, run_end + 1):
                new_chunks.append(
                    {
                        **chunks[k],
                        "start": round(float(chunks[k]["start"]) + shift_s, 3),
                        "end": round(float(chunks[k]["end"]) + shift_s, 3),
                    }
                )
            i += 1
        else:
            if i == 0 and float(chunks[0]["start"]) > 0:
                lead_n = min(len(pcm), max(0, round(float(chunks[0]["start"]) * sr)))
                if lead_n > 0:
                    audio_parts.append(pcm[:lead_n])
                    cursor_samples += lead_n
            orig_pause_s = (
                max(0.0, float(chunks[i + 1]["start"]) - float(chunks[i]["end"]))
                if i < n - 1
                else max(0.0, float(times["duration"]) - float(chunks[i]["end"]))
            )
            subs = replacements[i]
            first_sub_start = cursor_samples / sr
            last_sub_end = first_sub_start
            for sub_idx, (sub_text, sub_wav) in enumerate(subs):
                sub_start = cursor_samples / sr
                audio_parts.append(sub_wav)
                cursor_samples += len(sub_wav)
                sub_end = cursor_samples / sr
                last_sub_end = sub_end
                new_chunks.append(
                    {
                        "index": 0,
                        "start": round(sub_start, 3),
                        "end": round(sub_end, 3),
                        "text": sub_text,
                        "is_heading": bool(chunks[i].get("is_heading", False)),
                        "section": chunks[i].get("section", ""),
                    }
                )
                pause_s = (0.22 if sub_text.endswith(",") else 0.35) if sub_idx < len(subs) - 1 else orig_pause_s
                pause_n = round(pause_s * sr)
                if pause_n > 0:
                    audio_parts.append(np.zeros(pause_n, dtype=np.float32))
                    cursor_samples += pause_n
            spans.append((i + 1, round(first_sub_start, 2), round(last_sub_end, 2), len(subs)))
            i += 1

    for idx, cue in enumerate(new_chunks, start=1):
        cue["index"] = idx

    new_hash = text_hash(" ".join(c["text"] for c in new_chunks))
    if new_hash != old_hash:
        raise RuntimeError(f"textHash mismatch after splicing {name}: {new_hash} != {old_hash}")

    duration = cursor_samples / sr
    new_times = {**times, "duration": round(duration, 3), "textHash": old_hash, "chunks": new_chunks}

    fresh = chapter_files(audio_dir, book, f"{chapter}.repair.tmp")
    fd, tmp_f32_name = tempfile.mkstemp(prefix=f"{chapter}_repair_", suffix=".f32", dir=str(files.mp3.parent))
    os.close(fd)
    tmp_f32 = Path(tmp_f32_name)
    try:
        peak = 0.0
        with open(tmp_f32, "wb") as out:
            for part in audio_parts:
                if len(part):
                    p = float(np.max(np.abs(part)))
                    if p > peak:
                        peak = p
                    out.write(part.astype(np.float32, copy=False).tobytes())
        encode_mp3(reader.ffmpeg, tmp_f32, fresh.mp3, sr, bitrate, peak)
        size = fresh.mp3.stat().st_size
        if not size_fits(size, duration, bitrate):
            raise RuntimeError(f"repaired MP3 size mismatch: {size} bytes for {duration:.2f}s @ {bitrate}")
        fresh.srt.write_text(generator.build_srt_text(new_chunks), encoding="utf-8")
        fresh.times.write_text(json.dumps(new_times, ensure_ascii=False, indent=2), encoding="utf-8")
        generator.replace_file(fresh.mp3, files.mp3)
        generator.replace_file(fresh.srt, files.srt)
        generator.replace_file(fresh.times, files.times)
    finally:
        tmp_f32.unlink(missing_ok=True)
        for path in (fresh.mp3, fresh.srt, fresh.times):
            path.unlink(missing_ok=True)

    return {
        "ok": True,
        "name": name,
        "repaired": len(replacements),
        "kept": kept,
        "doubtful": doubtful,
        "spans": spans,
        "old_dur": float(times["duration"]),
        "new_dur": duration,
    }


_WORKER_READER = None
_WORKER_SETTINGS: dict | None = None
_WORKER_AUDIO_DIR: Path | None = None


def _init_worker(settings: dict) -> None:
    global _WORKER_READER, _WORKER_SETTINGS, _WORKER_AUDIO_DIR
    use_utf8_output()
    _WORKER_SETTINGS = settings
    _WORKER_AUDIO_DIR = Path(settings["audio_dir"])
    _WORKER_READER = generator.Reader(settings)


def _run_worker_task(task: dict) -> dict:
    try:
        return repair_chapter(_WORKER_READER, _WORKER_AUDIO_DIR, _WORKER_SETTINGS, task)
    except Exception as error:
        return {"ok": False, "name": f"{task['book']}/{task['chapter']}", "error": f"{type(error).__name__}: {error}"}


def main() -> int:
    use_utf8_output()
    parser = argparse.ArgumentParser(description="Surgically repair bad chunks in existing audiobook MP3s.")
    parser.add_argument("--dry-run", action="store_true", help="List affected books, chapters, and chunks without changing files")
    parser.add_argument("--published-only", action="store_true", help="Only inspect/repair books listed in library-audio.json")
    parser.add_argument("--books", default=None, help="Comma-separated book slugs (overrides --published-only)")
    parser.add_argument(
        "--chunks",
        default=None,
        help="Comma-separated book/chapter#index targets (1-based) to surgically repair (overrides --books/--published-only)",
    )
    parser.add_argument("--workers", type=int, default=2)
    parser.add_argument("--threads", type=int, default=2)
    parser.add_argument("--voice", default=generator.DEFAULT_VOICE)
    parser.add_argument("--precision", choices=("fp32", "int8"), default=generator.DEFAULT_PRECISION)
    parser.add_argument("--bitrate", default=DEFAULT_BITRATE)
    parser.add_argument("--max-chars", type=int, default=DEFAULT_MAX_CHARS)
    parser.add_argument("--output-dir", default=str(AUDIO_DIR))
    args = parser.parse_args()

    audio_dir = (REPO_ROOT / args.output_dir).resolve()
    if args.chunks:
        try:
            tasks = parse_chunk_targets(audio_dir, args.chunks)
        except ValueError as error:
            print(f"Error: {error}", file=sys.stderr)
            return 1
    else:
        books: set[str] | None = None
        if args.books:
            books = {slug.strip() for slug in args.books.split(",") if slug.strip()}
        elif args.published_only:
            list_file = Path(os.environ.get("AUDIOBOOK_LIST_FILE") or DEFAULT_LIST_FILE)
            books = set(json.loads(list_file.read_text(encoding="utf-8")).keys())
        tasks = find_tasks(audio_dir, books)

    if args.dry_run:
        by_book: dict[str, list[dict]] = {}
        for task in tasks:
            by_book.setdefault(task["book"], []).append(task)
        total_chunks = sum(len(t["flagged"]) for t in tasks)
        for book in sorted(by_book):
            btasks = by_book[book]
            nck = sum(len(t["flagged"]) for t in btasks)
            reasons: dict[str, int] = {}
            for t in btasks:
                for _, reason in t["flagged"]:
                    reasons[reason] = reasons.get(reason, 0) + 1
            detail = ", ".join(f"{k}={v}" for k, v in sorted(reasons.items()))
            print(f"  {book}: {len(btasks)} chapters, {nck} chunks ({detail})")
            for t in btasks:
                manual_idxs = [idx for idx, reason in t["flagged"] if reason == "manual"]
                if manual_idxs:
                    times = read_times(chapter_files(audio_dir, t["book"], t["chapter"]).times)
                    for idx in manual_idxs:
                        txt = times["chunks"][idx]["text"].strip()
                        parts = split_for_manual_repair(txt, hard_max=args.max_chars)
                        print(f"    {t['book']}/{t['chapter']}#{idx + 1} -> {len(parts)} sub-chunk(s):")
                        for part in parts:
                            print(f"      | ({len(part):2d}c) {part}")
        print(f"TOTAL: {len(by_book)} books, {len(tasks)} chapters, {total_chunks} chunks to inspect/repair")
        return 0

    if not tasks:
        print("No chunks need repair.")
        return 0

    if not find_ffmpeg():
        print("ffmpeg was not found.", file=sys.stderr)
        return 1

    settings = {
        "audio_dir": str(audio_dir),
        "voice": args.voice,
        "precision": args.precision,
        "threads": args.threads,
        "bitrate": args.bitrate,
        "max_chars": args.max_chars,
    }
    started = time.monotonic()
    total = len(tasks)
    total_repaired_chapters = 0
    total_repaired_chunks = 0
    total_kept = 0
    failed: list[str] = []

    def handle_result(done: int, res: dict) -> None:
        nonlocal total_repaired_chapters, total_repaired_chunks, total_kept
        if not res["ok"]:
            failed.append(f"{res['name']}: {res['error']}")
            print(f"[{done}/{total}] FAIL {res['name']}: {res['error']}", flush=True)
            return
        if res.get("skipped"):
            print(f"[{done}/{total}] SKIP {res['name']}: {res['skipped']}", flush=True)
            return
        if res["repaired"]:
            total_repaired_chapters += 1
            total_repaired_chunks += res["repaired"]
            span_text = ", ".join(f"#{i}->{s:.2f}-{e:.2f}s({n})" for i, s, e, n in res.get("spans", []))
            extra = f" [{span_text}]" if span_text else ""
            print(
                f"[{done}/{total}] REPAIRED {res['name']}: {res['repaired']} chunk(s) "
                f"({res['old_dur']:.1f}s -> {res['new_dur']:.1f}s){extra}",
                flush=True,
            )
        else:
            print(f"[{done}/{total}] UNCHANGED {res['name']}", flush=True)
        for line in res.get("kept", []):
            total_kept += 1
            print(f"  KEEP {res['name']} {line}", flush=True)
        for line in res.get("doubtful", []):
            print(f"  DOUBTFUL {res['name']} {line}", flush=True)

    if args.workers <= 1 or total == 1:
        reader = generator.Reader(settings)
        for idx, task in enumerate(tasks, start=1):
            try:
                res = repair_chapter(reader, audio_dir, settings, task)
            except Exception as error:
                res = {"ok": False, "name": f"{task['book']}/{task['chapter']}", "error": f"{type(error).__name__}: {error}"}
            handle_result(idx, res)
    else:
        n_workers = min(args.workers, total)
        print(f"Starting {n_workers} repair worker(s) for {total} chapter(s) ({sum(len(t['flagged']) for t in tasks)} chunk(s))…", flush=True)
        with multiprocessing.Pool(processes=n_workers, initializer=_init_worker, initargs=(settings,)) as pool:
            for idx, res in enumerate(pool.imap_unordered(_run_worker_task, tasks), start=1):
                handle_result(idx, res)

    elapsed = time.monotonic() - started
    print(
        f"\nDONE in {elapsed:.1f}s: {total_repaired_chapters} chapter(s), {total_repaired_chunks} chunk(s) repaired, "
        f"{total_kept} kept, {len(failed)} failed."
    )
    return 1 if failed else 0


if __name__ == "__main__":
    multiprocessing.freeze_support()
    raise SystemExit(main())

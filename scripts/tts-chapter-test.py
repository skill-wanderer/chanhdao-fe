#!/usr/bin/env python3
"""Generate a Vietnamese audiobook chapter test using local VieNeu-TTS (v3 Turbo, ONNX CPU)."""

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
from html.parser import HTMLParser
from pathlib import Path

import numpy as np

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8")

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_BOOK = "khai-thi-va-phat-nguyen-vang-sanh"
DEFAULT_CHAPTER = "bai-1-khai-thi"
DEFAULT_VOICE = "Thiền Tâm Đức"
DEFAULT_OUTPUT_DIR = "audio-test"
DEFAULT_BITRATE = "48k"

BLOCK_TAGS = {"h1", "h2", "h3", "h4", "h5", "h6", "p", "li", "blockquote", "aside"}
HEADING_TAGS = {"h1", "h2", "h3", "h4", "h5", "h6"}
SKIP_TAGS = {"script", "style", "svg", "noscript"}


def clean_spoken_text(raw: str) -> str:
    text = html.unescape(raw)
    # Replace ampersand used as conjunction between words
    text = re.sub(r"\s+&\s+", " và ", text)
    # Normalize unicode ellipsis and multiple dots
    text = text.replace("…", "...")
    text = re.sub(r",\s*\.\.\.\s*(?=[a-zà-ỹđ])", ", ", text)
    text = re.sub(r",\s*\.\.\.", ".", text)
    text = re.sub(r"\.\.\.", ".", text)
    # Clean stray punctuation combinations like ".." or ":."
    text = re.sub(r"\s+", " ", text).strip()
    text = re.sub(r"\s+([,.;:?!])", r"\1", text)
    text = re.sub(r"\.{2,}", ".", text)
    text = re.sub(r":\.", ":", text)
    # Remove outer quotes around a full sentence? Keep quotes natural, normalize curly ones
    text = text.replace("“", '"').replace("”", '"')
    # Ensure a natural trailing pause if the block does not end with terminal punctuation
    if text and text[-1] not in ".?!:":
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
        if cleaned and re.search(r"[\w]", cleaned):
            self.blocks.append((cleaned, is_heading))

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        tag = tag.lower()
        if tag in SKIP_TAGS:
            self._skip_depth += 1
            return
        if self._skip_depth:
            return
        if tag == "br":
            self._flush(self._heading_depth > 0)
            return
        if tag in {"ul", "ol"}:
            # Flush parent <li> text before descending into a nested list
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


def split_long_block(text: str, max_chars: int = 300) -> list[str]:
    """Split a block into sentence-bounded chunks no longer than max_chars when possible."""
    text = text.strip()
    if len(text) <= max_chars:
        return [text]

    # Split on sentence-ending punctuation followed by whitespace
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
            cur = sp
    if cur:
        out.append(cur)
    return out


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


def resolve_voice_choice(voices: list[tuple[str, str]], requested: str | None) -> str:
    available_ids = [vid for _, vid in voices]
    if requested:
        if requested in available_ids:
            return requested
        for desc, vid in voices:
            if requested.lower() == vid.lower() or requested.lower() in desc.lower():
                return vid
        raise ValueError(f"Voice '{requested}' not found. Available: {', '.join(available_ids)}")
    if DEFAULT_VOICE in available_ids:
        return DEFAULT_VOICE
    return available_ids[0]


def format_duration(seconds: float) -> str:
    total = int(round(seconds))
    mins, secs = divmod(total, 60)
    return f"{mins:02d}:{secs:02d}"


def format_srt_time(seconds: float) -> str:
    total_ms = max(0, int(round(seconds * 1000)))
    hours, rem = divmod(total_ms, 3_600_000)
    mins, rem = divmod(rem, 60_000)
    secs, ms = divmod(rem, 1000)
    return f"{hours:02d}:{mins:02d}:{secs:02d},{ms:03d}"


def write_srt(cues: list[dict], srt_path: Path) -> None:
    lines: list[str] = []
    for idx, cue in enumerate(cues, start=1):
        lines.append(str(idx))
        lines.append(f"{format_srt_time(cue['start'])} --> {format_srt_time(cue['end'])}")
        lines.append(cue["text"])
        lines.append("")
    srt_path.write_text("\n".join(lines), encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description="Synthesize one library chapter with VieNeu-TTS.")
    parser.add_argument("--book", default=DEFAULT_BOOK, help="Book slug in _library/books/")
    parser.add_argument("--chapter", default=DEFAULT_CHAPTER, help="Chapter slug")
    parser.add_argument("--voice", default=None, help=f"Preset voice name (default: {DEFAULT_VOICE})")
    parser.add_argument("--list-voices", action="store_true", help="List available preset voices and exit")
    parser.add_argument("--output-dir", default=DEFAULT_OUTPUT_DIR, help="Output directory")
    parser.add_argument("--bitrate", default=DEFAULT_BITRATE, help="MP3 bitrate (e.g. 48k, 64k)")
    parser.add_argument("--max-chars", type=int, default=300, help="Max characters per synthesis chunk")
    parser.add_argument("--keep-wav", action="store_true", help="Keep intermediate 48 kHz WAV file")
    parser.add_argument("--keep-txt", action="store_true", help="Keep cleaned spoken text debug file")
    args = parser.parse_args()

    from vieneu import Vieneu

    print("Initializing VieNeu-TTS (v3 Turbo, ONNX CPU)...")
    t_init = time.perf_counter()
    tts = Vieneu()
    sample_rate = int(getattr(tts, "sample_rate", 48000))
    voices = tts.list_preset_voices()
    print(f"Loaded in {time.perf_counter() - t_init:.1f}s | sample_rate={sample_rate} Hz | voices={len(voices)}")

    if args.list_voices:
        for desc, vid in voices:
            print(f"  - {vid}: {desc}")
        return 0

    voice_name = resolve_voice_choice(voices, args.voice)
    chapter_path = REPO_ROOT / ".output" / "public" / "_library" / "books" / args.book / f"{args.chapter}.json"
    if not chapter_path.exists():
        print(f"ERROR: Chapter JSON not found: {chapter_path}", file=sys.stderr)
        return 1

    chapter_data = json.loads(chapter_path.read_text(encoding="utf-8"))
    html_content = chapter_data.get("html", "")
    html_parser = ChapterHTMLParser()
    html_parser.feed(html_content)
    blocks = html_parser.get_blocks()

    # Build ordered chunks with post-chunk pause duration and section heading
    chunks: list[tuple[str, float, bool, str]] = []
    block_texts: list[str] = []
    current_section = ""
    for text, is_heading in blocks:
        block_texts.append(text)
        if is_heading:
            current_section = text
        subchunks = split_long_block(text, max_chars=args.max_chars)
        for idx, sub in enumerate(subchunks):
            is_last_in_block = idx == len(subchunks) - 1
            if is_last_in_block:
                pause_s = 0.65 if is_heading else 0.55
            else:
                pause_s = 0.35
            chunks.append((sub, pause_s, is_heading, current_section))

    # Trailing short silence
    if chunks:
        last_text, _, last_heading, last_section = chunks[-1]
        chunks[-1] = (last_text, 0.4, last_heading, last_section)

    out_dir = Path(args.output_dir)
    if not out_dir.is_absolute():
        out_dir = REPO_ROOT / out_dir
    out_dir.mkdir(parents=True, exist_ok=True)

    stem = f"{args.book}__{args.chapter}"
    txt_path = out_dir / f"{stem}.txt"
    wav_path = out_dir / f"{stem}.wav"
    mp3_path = out_dir / f"{stem}.mp3"
    ts_path = out_dir / f"{stem}.timestamps.json"
    srt_path = out_dir / f"{stem}.srt"

    spoken_text = "\n\n".join(block_texts) + "\n"
    if args.keep_txt:
        txt_path.write_text(spoken_text, encoding="utf-8")
    word_count = len(spoken_text.split())

    print(f"Book:    {chapter_data.get('bookTitle', args.book)}")
    print(f"Chapter: {chapter_data.get('title', args.chapter)}")
    print(f"Voice:   {voice_name}")
    print(f"Blocks:  {len(blocks)} | Chunks: {len(chunks)} | Words: {word_count}")
    print("-" * 60)

    audio_parts: list[np.ndarray] = []
    timestamps: list[dict] = []
    cursor_samples = 0
    t_start = time.perf_counter()

    for i, (chunk_text, pause_s, is_heading, section) in enumerate(chunks, start=1):
        c_t0 = time.perf_counter()
        audio = tts.infer(
            text=chunk_text,
            voice=voice_name,
            max_chars=args.max_chars,
            silence_p=0.15,
        )
        arr = np.asarray(audio, dtype=np.float32).reshape(-1)
        c_start = cursor_samples / sample_rate
        c_dur = len(arr) / sample_rate
        c_end = (cursor_samples + len(arr)) / sample_rate
        c_elapsed = time.perf_counter() - c_t0
        print(f"[{i:02d}/{len(chunks):02d}] {c_dur:5.1f}s audio in {c_elapsed:5.1f}s | {len(chunk_text):3d} chars | {chunk_text[:60]}")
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
            pause_samples = int(round(pause_s * sample_rate))
            audio_parts.append(np.zeros(pause_samples, dtype=np.float32))
            cursor_samples += pause_samples

    gen_elapsed = time.perf_counter() - t_start
    full_audio = np.concatenate(audio_parts) if audio_parts else np.zeros(0, dtype=np.float32)
    total_duration = len(full_audio) / sample_rate

    # Normalize gently if clipping
    peak = float(np.max(np.abs(full_audio))) if full_audio.size else 0.0
    if peak > 0.99:
        full_audio = full_audio * (0.95 / peak)

    ffmpeg_bin = find_ffmpeg()
    mp3_mb: float | None = None
    wav_mb: float | None = None

    if args.keep_wav or not ffmpeg_bin:
        tts.save(full_audio, wav_path)
        wav_mb = wav_path.stat().st_size / (1024 * 1024)
        encode_src = wav_path
        tmp_wav_path: Path | None = None
    else:
        fd, tmp_name = tempfile.mkstemp(prefix=f"{stem}_", suffix=".wav")
        os.close(fd)
        tmp_wav_path = Path(tmp_name)
        tts.save(full_audio, tmp_wav_path)
        encode_src = tmp_wav_path

    try:
        if ffmpeg_bin:
            cmd = [
                ffmpeg_bin,
                "-y",
                "-i",
                str(encode_src),
                "-ac",
                "1",
                "-b:a",
                args.bitrate,
                str(mp3_path),
            ]
            res = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
            if res.returncode != 0:
                print(f"ERROR: ffmpeg failed:\n{res.stderr}", file=sys.stderr)
                return res.returncode
            mp3_mb = mp3_path.stat().st_size / (1024 * 1024)
        else:
            print("WARNING: ffmpeg not found; kept WAV and skipped MP3 encoding.", file=sys.stderr)
    finally:
        if tmp_wav_path and tmp_wav_path.exists():
            tmp_wav_path.unlink()

    ts_payload = {
        "book": args.book,
        "chapter": args.chapter,
        "bookTitle": chapter_data.get("bookTitle", args.book),
        "title": chapter_data.get("title", args.chapter),
        "voice": voice_name,
        "sample_rate": sample_rate,
        "duration": round(total_duration, 3),
        "chunks": timestamps,
    }
    ts_path.write_text(json.dumps(ts_payload, ensure_ascii=False, indent=2), encoding="utf-8")
    write_srt(timestamps, srt_path)

    syl_per_min = (word_count / (total_duration / 60.0)) if total_duration > 0 else 0.0
    rtf = (gen_elapsed / total_duration) if total_duration > 0 else 0.0

    print("-" * 60)
    print(f"SUMMARY ({voice_name})")
    if args.keep_txt:
        print(f"  Text file:    {txt_path}")
    if wav_mb is not None:
        print(f"  WAV file:     {wav_path} ({wav_mb:.2f} MB)")
    if mp3_mb is not None:
        print(f"  MP3 file:     {mp3_path} ({mp3_mb:.2f} MB @ {args.bitrate} mono)")
    print(f"  Timestamps:   {ts_path}")
    print(f"  Subtitles:    {srt_path}")
    print(f"  Chunks:       {len(chunks)}")
    print(f"  Words:        {word_count} (chapter metadata: {chapter_data.get('words')})")
    print(f"  Audio length: {format_duration(total_duration)} ({total_duration:.1f}s)")
    print(f"  Pace:         {syl_per_min:.1f} syllables/min")
    print(f"  Gen time:     {format_duration(gen_elapsed)} ({gen_elapsed:.1f}s)")
    print(f"  RTF:          {rtf:.2f}x (lower is faster; <1.0 = faster than real-time)")

    if syl_per_min < 100 or syl_per_min > 240:
        print(
            f"WARNING: Pace ({syl_per_min:.1f} syl/min) is outside expected 100-240 range; inspect audio!",
            file=sys.stderr,
        )

    if hasattr(tts, "close"):
        tts.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

"""What the audiobook scripts share: which words of a chapter are read aloud,
where its files are, and whether its audio is finished and still matches the text.

Used by generate-audiobooks.py, which makes the audio, and publish-audiobooks.py,
which puts it online. See docs/audiobooks-workflow.md.
"""

from __future__ import annotations

import hashlib
import html
import json
import os
import re
import shutil
import subprocess
import sys
import time
from dataclasses import dataclass, field
from html.parser import HTMLParser
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = Path(os.environ.get("AUDIOBOOK_DIR") or REPO_ROOT / "audio")
DEFAULT_BITRATE = "48k"
DEFAULT_MAX_CHARS = 140

# What belongs to the batch itself starts with an underscore; every other folder is a book.
TEXT_FILE = "_text.json"
DRAFTS_FOLDER = "_partial"
LOCK_FILE = "_batch.lock"
STOP_FILE = "_stop"
PROGRESS_FILE = "_progress.json"

# ---- Which words are read aloud ----
# A change here changes what is read, so every chapter it touches is read again.

SKIP_TAGS = {"script", "style", "svg", "noscript", "sup"}
BLOCK_TAGS = {"h1", "h2", "h3", "h4", "h5", "h6", "p", "li", "blockquote", "aside", "tr", "td", "th"}
HEADING_TAGS = {"h1", "h2", "h3", "h4", "h5", "h6"}

CJK_RE = re.compile(r"[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\u3000-\u303f]+")
RETURN_GLYPHS_RE = re.compile(r"[↩↵↑]+")
EMPTY_PARENS_RE = re.compile(r"\(\s*[,.;:]*\s*\)|\[\s*[,.;:]*\s*\]")
LATIN_WORD_RE = re.compile(r"[A-Za-zÀ-ỹĐđ0-9]")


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


def spoken_text(chapter_html: str) -> str:
    """Every word of a chapter that is read aloud, on one line."""
    parser = ChapterHTMLParser()
    parser.feed(chapter_html)
    return " ".join(text for text, _ in parser.get_blocks())


def text_hash(spoken: str) -> str:
    """Stands for the words themselves, however they are cut into sentences."""
    return hashlib.sha256(" ".join(spoken.split()).encode("utf-8")).hexdigest()[:16]


# ---- The books ----


@dataclass(frozen=True)
class Chapter:
    book: str
    slug: str
    title: str
    words: int
    html: str = field(repr=False)


@dataclass(frozen=True)
class Book:
    slug: str
    title: str
    words: int
    chapters: list[Chapter] = field(repr=False)


def refresh_text(audio_dir: Path = AUDIO_DIR, must_be_current: bool = False, say=print) -> Path:
    """Brings the copy of the books' text up to date with this repository, and returns where it is.

    The scripts never read .output: a site build deletes it. If the copy cannot be
    updated, the last one is used, unless it `must_be_current`.
    """
    if os.environ.get("AUDIOBOOK_TEXT_FILE"):
        # The small library of tests/test_audiobooks.py.
        return Path(os.environ["AUDIOBOOK_TEXT_FILE"])
    target = audio_dir / TEXT_FILE
    node = shutil.which("node")
    problem = "Node.js was not found"
    if node:
        result = subprocess.run(
            [node, str(REPO_ROOT / "scripts" / "export-library-text.mjs"), str(target)],
            cwd=REPO_ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
        if result.returncode == 0:
            return target
        problem = result.stderr.strip()[-600:] or f"exit code {result.returncode}"
    if must_be_current or not target.exists():
        raise RuntimeError(f"The text of the books could not be read from this repository: {problem}")
    made = time.strftime("%Y-%m-%d %H:%M", time.localtime(target.stat().st_mtime))
    say(f"WARN the text of the books could not be updated, using the copy of {made}: {problem}")
    return target


def load_library(text_file: Path, only: set[str] | None = None) -> list[Book]:
    """The books in library order, with the text of every chapter. Nothing is read from disk after this."""
    data = json.loads(text_file.read_text(encoding="utf-8"))
    return [
        Book(
            book["slug"],
            book["title"],
            book["words"],
            [Chapter(book["slug"], item["slug"], item["title"], item["words"], item["html"]) for item in book["chapters"]],
        )
        for book in data["books"]
        if only is None or book["slug"] in only
    ]


# ---- The audio of a chapter ----

READY = "ready"
MISSING = "missing"
CHANGED = "changed"
DAMAGED = "damaged"


@dataclass(frozen=True)
class ChapterFiles:
    mp3: Path
    srt: Path
    times: Path


def chapter_files(audio_dir: Path, book: str, chapter: str) -> ChapterFiles:
    folder = audio_dir / book
    return ChapterFiles(folder / f"{chapter}.mp3", folder / f"{chapter}.srt", folder / f"{chapter}.timestamps.json")


def bytes_per_second(bitrate: str) -> float:
    """Size of one second of MP3 at a bitrate such as "48k"."""
    return float(bitrate.lower().removesuffix("k")) * 1000 / 8


def size_fits(size: int, duration: float, bitrate: str) -> bool:
    """Whether an MP3 is as long as it should be. A file that was cut off is too small."""
    return abs(size / bytes_per_second(bitrate) - duration) <= 1.5


def read_times(path: Path) -> dict | None:
    """A chapter's sentences and their times, or None when the file is broken."""
    try:
        times = json.loads(path.read_text(encoding="utf-8"))
        if times["duration"] > 0 and times["chunks"] and all("text" in chunk for chunk in times["chunks"]):
            return times
    except (OSError, ValueError, KeyError, TypeError):
        pass
    return None


def audio_state(audio_dir: Path, chapter: Chapter) -> tuple[str, dict | None]:
    """Whether a chapter has audio that is complete and says what the chapter says now."""
    files = chapter_files(audio_dir, chapter.book, chapter.slug)
    if not files.mp3.exists() or not files.times.exists():
        return MISSING, None
    times = read_times(files.times)
    if times is None or not size_fits(files.mp3.stat().st_size, times["duration"], times.get("bitrate", DEFAULT_BITRATE)):
        return DAMAGED, times
    said = times.get("textHash") or text_hash(" ".join(chunk["text"] for chunk in times["chunks"]))
    return (READY if said == text_hash(spoken_text(chapter.html)) else CHANGED), times


# ---- One batch at a time ----


class BatchLock:
    """Held by the batch while it runs. The system releases it however the batch ends, so it never has to be cleaned up."""

    # Far behind the text in the file, which others may still read.
    _AT = 1 << 30

    def __init__(self, audio_dir: Path = AUDIO_DIR) -> None:
        self.path = audio_dir / LOCK_FILE
        self._file: int | None = None

    def take(self) -> bool:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        file = os.open(self.path, os.O_RDWR | os.O_CREAT)
        try:
            os.lseek(file, self._AT, os.SEEK_SET)
            if os.name == "nt":
                import msvcrt

                msvcrt.locking(file, msvcrt.LK_NBLCK, 1)
            else:
                import fcntl

                fcntl.flock(file, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError:
            os.close(file)
            return False
        os.lseek(file, 0, os.SEEK_SET)
        os.write(file, f"{os.getpid()}\n".encode())
        self._file = file
        return True

    def release(self) -> None:
        if self._file is not None:
            os.close(self._file)
            self._file = None


def batch_is_running(audio_dir: Path = AUDIO_DIR) -> bool:
    lock = BatchLock(audio_dir)
    if not lock.take():
        return True
    lock.release()
    return False


def batches_without_lock(audio_dir: Path = AUDIO_DIR) -> list[int]:
    """Process ids of batches that were started before the batch had a lock. They always worked in audio/."""
    if os.name != "nt" or audio_dir.resolve() != (REPO_ROOT / "audio").resolve():
        return []
    query = (
        "Get-CimInstance Win32_Process -Filter \"Name='python.exe'\" | "
        "Where-Object { $_.CommandLine -match 'generate-audiobooks' -and $_.CommandLine -notmatch '--(start|stop|status|dry-run)' } | "
        "ForEach-Object { $_.ProcessId }"
    )
    try:
        result = subprocess.run(
            ["powershell", "-NoProfile", "-NonInteractive", "-Command", query],
            capture_output=True,
            text=True,
            timeout=60,
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
    except (OSError, subprocess.TimeoutExpired):
        return []
    # A script started from a virtual environment has a second process, its parent.
    mine = {os.getpid(), os.getppid()}
    return [int(line) for line in result.stdout.split() if line.isdigit() and int(line) not in mine]


def use_utf8_output() -> None:
    """Vietnamese does not fit in the code page of a Windows console."""
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8", errors="replace", line_buffering=True)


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

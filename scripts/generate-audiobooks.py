#!/usr/bin/env python3
"""Reads the library aloud: one MP3 per chapter, with the time of every sentence.

    .venv-tts\\Scripts\\python.exe scripts\\generate-audiobooks.py --start     run in the background
    .venv-tts\\Scripts\\python.exe scripts\\generate-audiobooks.py --status    what it is doing
    .venv-tts\\Scripts\\python.exe scripts\\generate-audiobooks.py --stop      stop it, keeping everything read so far

Without --start it runs in this window. Every start carries on where the last run
ended, so starting it again is always the answer: after a stop, a crash, a power
cut, or when books were added or corrected.

- Chapters that have audio which still matches their text are left alone.
- Each sentence is saved once it is read, so an interruption costs one sentence.
- A worker that crashes or hangs is replaced, and a chapter that fails is tried
  three times. The rest of the batch never waits for it.
- The text comes from this repository (audio/_text.json), not from a site build, so
  the site can be built meanwhile.
- Only one batch runs at a time.

Finished books go online with publish-audiobooks.py. See docs/audiobooks-workflow.md.
"""

from __future__ import annotations

import argparse
import importlib.util
import json
import multiprocessing
import os
import re
import shutil
import signal
import subprocess
import sys
import time
from collections import deque
from datetime import datetime, timezone
from multiprocessing.connection import wait
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from audiobook_text import (  # noqa: E402
    AUDIO_DIR,
    DEFAULT_BITRATE,
    DEFAULT_MAX_CHARS,
    DRAFTS_FOLDER,
    PROGRESS_FILE,
    READY,
    REPO_ROOT,
    STOP_FILE,
    BatchLock,
    Book,
    Chapter,
    audio_state,
    batch_is_running,
    batches_without_lock,
    bytes_per_second,
    chapter_files,
    extract_chunks,
    find_ffmpeg,
    load_library,
    refresh_text,
    size_fits,
    split_long_block,
    text_hash,
    use_utf8_output,
)

DEFAULT_VOICE = "Thiền Tâm Đức"
DEFAULT_PRECISION = "int8"
DEFAULT_WORKERS = 4
DEFAULT_THREADS = 2

# How often a chapter is tried before the batch goes on without it.
TRIES = 3
# A sentence takes seconds, a minute at most. A worker silent for this long hangs.
SILENT_FOR = float(os.environ.get("AUDIOBOOK_SILENT_SECONDS") or 20 * 60)
# Unfinished chapters can take this much space between them.
DISK_NEEDED = 10 * 1000**3
WORDS_PER_MINUTE = 165


# ---- One chapter, in a worker process ----


# VieNeu v3 Turbo caps each chunk at max_new_frames=300 (300 * 0.08s = 24.0s).
FRAME_CAP_SECONDS = 23.6


def _number_syllables(digits: str) -> float:
    n = len(digits)
    if n == 1:
        return 1.0
    if n == 2:
        return 2.0 if digits.endswith("0") else 2.5
    nz = digits.rstrip("0")
    if len(nz) <= 2 and n - len(nz) >= 2:
        return (1.0 if len(nz) == 1 else 2.5) + 1.0
    return n * 1.5


def expected_seconds(text: str) -> float:
    """Expected speaking duration for Thiền Tâm Đức (~0.29 s/syllable + punctuation pauses)."""
    clean = re.sub(r"(?<=\d)\.(?=\d{3}\b)", "", text)
    words = len(re.findall(r"[^\W\d_]+", clean))
    num_syl = sum(_number_syllables(m) for m in re.findall(r"\d+", clean))
    romans = len(re.findall(r"\b(?:II|III|IV|VI|VII|VIII|IX|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX)\b", clean))
    foreign_extra = sum(
        max(1.0, len(w) / 2.5 - 1.0)
        for w in re.findall(r"[A-Za-z]+", clean)
        if len(w) >= 7 or any(ch in w.lower() for ch in "fjwz")
    )
    punct = len(re.findall(r"[,.;:?!()–—]", clean[:-1]))
    eff_syl = words + num_syl + 1.5 * romans + foreign_extra
    return 0.289 * eff_syl + 0.131 * punct + 0.33


def odd_length(text: str, seconds: float) -> float:
    """How far a sentence is from a believable length, in seconds; 0 when it is fine.

    Catches repetition loops and 24 s frame-cap cutoffs (too long) as well as
    swallowed/skipped clauses (too short). Web addresses are spelled out, so
    they are let be.
    """
    if re.search(r"https?:|www\.|@", text):
        return 0.0
    if seconds >= FRAME_CAP_SECONDS:
        return seconds - (FRAME_CAP_SECONDS - 0.1)
    exp = expected_seconds(text)
    hi_margin = max(1.3, 0.09 * exp + 0.5)
    lo_margin = max(1.4, 0.10 * exp + 0.5)
    shortest = max(0.25, exp - lo_margin)
    longest = exp + hi_margin
    return max(0.0, shortest - seconds, seconds - longest)


class Draft:
    """The sentences of a chapter read so far, on disk, so that nothing is read twice."""

    def __init__(self, folder: Path, name: str, key: dict) -> None:
        folder.mkdir(parents=True, exist_ok=True)
        self.sound_path = folder / f"{name}.f32"
        self.notes_path = folder / f"{name}.jsonl"
        self.sentences = self._saved(key)
        # Whatever was cut off by a crash goes; what is left is whole.
        notes = "".join(json.dumps(line, ensure_ascii=False) + "\n" for line in [key, *self.sentences])
        self.notes_path.write_text(notes, encoding="utf-8", newline="\n")
        self._sound = open(self.sound_path, "ab")
        self._sound.truncate(4 * self.samples)
        self._notes = open(self.notes_path, "a", encoding="utf-8", newline="\n")

    def _saved(self, key: dict) -> list[dict]:
        lines = []
        try:
            with open(self.notes_path, encoding="utf-8") as file:
                for line in file:
                    if not line.endswith("\n"):
                        break
                    lines.append(json.loads(line))
        except (OSError, ValueError):
            pass
        # Another text, voice or way of cutting sentences: start again.
        if lines[:1] != [key] or not self.sound_path.exists():
            return []
        held = self.sound_path.stat().st_size // 4
        sentences, total = [], 0
        for line in lines[1:]:
            total += line["samples"] + line["pause"]
            if total > held:
                break
            sentences.append(line)
        return sentences

    @property
    def samples(self) -> int:
        return sum(line["samples"] + line["pause"] for line in self.sentences)

    def add(self, sound, pause: int, doubtful: bool) -> None:
        self._sound.write(sound.tobytes())
        self._sound.write(bytes(4 * pause))
        self._sound.flush()
        os.fsync(self._sound.fileno())
        line = {"samples": len(sound), "pause": pause, "peak": round(float(abs(sound).max()), 5), "doubtful": doubtful}
        self._notes.write(json.dumps(line) + "\n")
        self._notes.flush()
        os.fsync(self._notes.fileno())
        self.sentences.append(line)

    def close(self) -> None:
        self._sound.close()
        self._notes.close()

    def delete(self) -> None:
        self.close()
        for path in (self.sound_path, self.notes_path):
            path.unlink(missing_ok=True)


def replace_file(source: Path, target: Path) -> None:
    """Puts a finished file in place. Windows refuses while someone is playing the old one."""
    for left in range(30, -1, -1):
        try:
            os.replace(source, target)
            return
        except PermissionError:
            if not left:
                raise
            time.sleep(1)


def format_srt_time(seconds: float) -> str:
    total_ms = max(0, int(round(seconds * 1000)))
    hours, rem = divmod(total_ms, 3_600_000)
    mins, rem = divmod(rem, 60_000)
    secs, ms = divmod(rem, 1000)
    return f"{hours:02d}:{mins:02d}:{secs:02d},{ms:03d}"


def build_srt_text(cues: list[dict]) -> str:
    lines: list[str] = []
    for index, cue in enumerate(cues, start=1):
        lines += [str(index), f"{format_srt_time(cue['start'])} --> {format_srt_time(cue['end'])}", cue["text"], ""]
    return "\n".join(lines)


class Reader:
    """The voice, loaded once per worker."""

    def __init__(self, settings: dict) -> None:
        self.settings = settings
        self.audio_dir = Path(settings["audio_dir"])
        self.ffmpeg = find_ffmpeg()
        if not self.ffmpeg:
            raise RuntimeError("ffmpeg was not found")
        os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
        # tests/test_audiobooks.py puts a quick stand-in here.
        stand_in = os.environ.get("AUDIOBOOK_VOICE")
        if stand_in:
            spec = importlib.util.spec_from_file_location("audiobook_voice", stand_in)
            module = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(module)
            Vieneu = module.Vieneu
        else:
            from vieneu import Vieneu
        self.voice = Vieneu(mode="v3turbo", precision=settings["precision"], threads=settings["threads"])
        self.sample_rate = int(getattr(self.voice, "sample_rate", 48000))

    def _infer_once(self, text: str, max_chars: int):
        import numpy as np

        sound = self.voice.infer(
            text=text,
            voice=self.settings["voice"],
            max_chars=max_chars,
            silence_p=0.15,
        )
        sound = np.asarray(sound, dtype=np.float32).reshape(-1)
        if not len(sound) or not np.isfinite(sound).all() or abs(sound).max() < 0.005:
            return None
        return sound

    def _say_direct(self, text: str, max_chars: int, tries: int):
        best, best_off = None, float("inf")
        for _ in range(tries):
            sound = self._infer_once(text, max_chars)
            if sound is None:
                continue
            off = odd_length(text, len(sound) / self.sample_rate)
            if off < best_off:
                best, best_off = sound, off
            if not off:
                break
        return best, best_off

    def say(self, text: str):
        """One sentence. Retries when its length cannot be right, splitting long text on fallback."""
        import numpy as np

        max_chars = self.settings["max_chars"]
        best, best_off = self._say_direct(text, max_chars, tries=2)
        if best is not None and not best_off:
            return best, 0.0

        # Long/repetitive chunks often keep looping on the same prompt; split smaller on fallback.
        parts = split_long_block(text, max(45, len(text) // 2 + 10)) if len(text) >= 60 else [text]
        if len(parts) > 1:
            joined: list = []
            part_offs: list[float] = []
            pause = np.zeros(round(0.25 * self.sample_rate), dtype=np.float32)
            for idx, part in enumerate(parts):
                p_sound, p_off = self._say_direct(part, max_chars, tries=2)
                if p_sound is None:
                    joined = []
                    break
                if idx:
                    joined.append(pause)
                joined.append(p_sound)
                part_offs.append(p_off)
            if joined:
                combined_off = sum(part_offs)
                if combined_off < best_off:
                    return np.concatenate(joined), combined_off
        else:
            extra, extra_off = self._say_direct(text, max_chars, tries=1)
            if extra is not None and extra_off < best_off:
                best, best_off = extra, extra_off

        if best is None:
            raise RuntimeError(f"the voice made no sound for {text[:60]!r}")
        return best, best_off

    def read(self, task: dict, tell) -> dict:
        """Reads a chapter and writes its files. `tell` reports each sentence."""
        settings = self.settings
        chapter: Chapter = task["chapter"]
        chunks = extract_chunks(chapter.html, max_chars=settings["max_chars"])
        if not chunks:
            return {"ok": False, "error": "the chapter has no words to read"}
        files = chapter_files(self.audio_dir, chapter.book, chapter.slug)
        files.mp3.parent.mkdir(parents=True, exist_ok=True)
        words = " ".join(chunk[0] for chunk in chunks)
        key = {
            "textHash": text_hash(words),
            "sentences": len(chunks),
            "voice": settings["voice"],
            "precision": settings["precision"],
            "max_chars": settings["max_chars"],
            "sample_rate": self.sample_rate,
        }
        draft = Draft(self.audio_dir / DRAFTS_FOLDER / chapter.book, chapter.slug, key)
        try:
            for index, (text, pause, _, _) in enumerate(chunks):
                if index < len(draft.sentences):
                    continue
                if (self.audio_dir / STOP_FILE).exists():
                    return {"ok": False, "stopped": True}
                started = time.perf_counter()
                sound, off = self.say(text)
                draft.add(sound, round(pause * self.sample_rate), doubtful=off > 0)
                tell(index + 1, len(chunks), len(sound) / self.sample_rate, time.perf_counter() - started)
        finally:
            draft.close()

        cues, at = [], 0
        for index, ((text, _, is_heading, section), line) in enumerate(zip(chunks, draft.sentences, strict=True), start=1):
            cues.append(
                {
                    "index": index,
                    "start": round(at / self.sample_rate, 3),
                    "end": round((at + line["samples"]) / self.sample_rate, 3),
                    "text": text,
                    "is_heading": is_heading,
                    "section": section,
                }
            )
            at += line["samples"] + line["pause"]
        duration = at / self.sample_rate
        times = {
            "book": chapter.book,
            "chapter": chapter.slug,
            "bookTitle": task["book_title"],
            "title": chapter.title,
            "voice": settings["voice"],
            "sample_rate": self.sample_rate,
            "bitrate": settings["bitrate"],
            "textHash": key["textHash"],
            "duration": round(duration, 3),
            "words": len(words.split()),
            "chunks": cues,
        }

        fresh = chapter_files(self.audio_dir, chapter.book, f"{chapter.slug}.tmp")
        try:
            self.write_mp3(draft, fresh.mp3)
            size = fresh.mp3.stat().st_size
            if not size_fits(size, duration, settings["bitrate"]):
                raise RuntimeError(f"the MP3 is {size / bytes_per_second(settings['bitrate']):.1f} s long instead of {duration:.1f} s")
            fresh.srt.write_text(build_srt_text(cues), encoding="utf-8")
            fresh.times.write_text(json.dumps(times, ensure_ascii=False, indent=2), encoding="utf-8")
            # The times go last: a chapter counts as finished once they match the MP3.
            replace_file(fresh.mp3, files.mp3)
            replace_file(fresh.srt, files.srt)
            replace_file(fresh.times, files.times)
        finally:
            for path in (fresh.mp3, fresh.srt, fresh.times):
                path.unlink(missing_ok=True)
        doubtful = [chunk[0][:80] for chunk, line in zip(chunks, draft.sentences) if line["doubtful"]]
        draft.delete()
        return {"ok": True, "duration": duration, "bytes": size, "words": times["words"], "doubtful": doubtful}

    def write_mp3(self, draft: Draft, target: Path) -> None:
        peak = max(line["peak"] for line in draft.sentences)
        command = [self.ffmpeg, "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(self.sample_rate), "-ac", "1", "-i", str(draft.sound_path)]
        if peak > 0.99:
            command += ["-af", f"volume={0.95 / peak:.6f}"]
        command += ["-ac", "1", "-b:a", self.settings["bitrate"], str(target)]
        result = subprocess.run(command, capture_output=True, text=True, encoding="utf-8", errors="replace")
        if result.returncode != 0:
            raise RuntimeError(f"ffmpeg failed ({result.returncode}): {result.stderr.strip()[-300:]}")


def work(pipe, settings: dict) -> None:
    """A worker process: loads the voice, then reads the chapters it is given."""
    # Ctrl+C is for the batch to handle.
    signal.signal(signal.SIGINT, signal.SIG_IGN)
    use_utf8_output()
    if os.name == "nt":
        try:
            import ctypes
            from ctypes import wintypes

            IDLE_PRIORITY_CLASS = 0x00000040
            kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
            kernel32.GetCurrentProcess.restype = wintypes.HANDLE
            kernel32.SetPriorityClass.argtypes = [wintypes.HANDLE, wintypes.DWORD]
            kernel32.SetPriorityClass.restype = wintypes.BOOL
            kernel32.SetPriorityClass(kernel32.GetCurrentProcess(), IDLE_PRIORITY_CLASS)
        except Exception:
            pass
    try:
        reader = Reader(settings)
    except Exception as error:
        pipe.send(("cannot start", f"{type(error).__name__}: {error}"))
        return
    pipe.send(("ready",))
    while True:
        try:
            task = pipe.recv()
        except EOFError:
            return
        if task is None:
            return
        try:
            result = reader.read(task, lambda *news: pipe.send(("sentence", *news)))
        except Exception as error:
            result = {"ok": False, "error": f"{type(error).__name__}: {error}"}
        # If the batch itself is gone this fails, and ends the worker too.
        pipe.send(("done", result))


# ---- The batch ----


class Worker:
    """One worker process and the chapter it is reading."""

    def __init__(self, settings: dict) -> None:
        self.settings = settings
        self.task: dict | None = None
        self.start()

    def start(self) -> None:
        self.pipe, theirs = multiprocessing.Pipe()
        self.process = multiprocessing.Process(target=work, args=(theirs, self.settings), daemon=True)
        self.process.start()
        theirs.close()
        self.ready = False
        self.heard = time.monotonic()

    def give(self, task: dict) -> None:
        self.task = task
        self.at = self.of = 0
        self.heard = time.monotonic()
        self.pipe.send(task)

    def end(self) -> None:
        self.process.kill()
        self.process.join(10)
        self.pipe.close()

    def messages(self) -> list[tuple]:
        """What it said since the last time; ends with ("gone",) when the process has died."""
        found = []
        try:
            while self.pipe.poll():
                found.append(self.pipe.recv())
            gone = not self.process.is_alive() and not self.pipe.poll()
        except (EOFError, OSError):
            gone = True
        if found:
            self.heard = time.monotonic()
        return [*found, ("gone",)] if gone else found


class Logger:
    def __init__(self, path: Path | None) -> None:
        self._file = path.open("a", encoding="utf-8", buffering=1) if path else None

    def write(self, message: str) -> None:
        line = f"[{datetime.now():%Y-%m-%d %H:%M:%S}] {message}"
        print(line, flush=True)
        if self._file:
            self._file.write(line + "\n")


def format_mmss(seconds: float) -> str:
    minutes, rest = divmod(max(0, round(seconds)), 60)
    return f"{minutes:02d}:{rest:02d}"


def sort_books(books: list[Book], order: str, first: list[str] | None = None) -> list[Book]:
    if order == "shortest":
        ordered = sorted(books, key=lambda book: (book.words, book.slug))
    elif order == "slug":
        ordered = sorted(books, key=lambda book: book.slug)
    else:
        ordered = list(books)
    if not first:
        return ordered
    rank = {slug: idx for idx, slug in enumerate(first)}
    front = sorted([book for book in ordered if book.slug in rank], key=lambda book: rank[book.slug])
    rest = [book for book in ordered if book.slug not in rank]
    return front + rest


class Batch:
    def __init__(self, args: argparse.Namespace, audio_dir: Path, logger: Logger) -> None:
        self.args = args
        self.audio_dir = audio_dir
        self.logger = logger
        self.stop_file = audio_dir / STOP_FILE
        self.settings = {
            "audio_dir": str(audio_dir),
            "voice": args.voice,
            "precision": args.precision,
            "threads": args.threads,
            "bitrate": args.bitrate,
            "max_chars": args.max_chars,
        }
        self.failed: dict[str, str] = {}
        self.began = time.monotonic()
        self.session = {"chapters": 0, "sound": 0.0, "work": 0.0}
        self.progress_at = 0.0
        self.workers: list[Worker] = []

    # ---- What there is to do ----

    def look(self) -> list[dict]:
        """Reads the books, counts what is finished, and returns the chapters still to do."""
        self.logger.write("Looking at the books and the audio there is…")
        only = {slug.strip() for slug in self.args.books.split(",") if slug.strip()} if self.args.books else None
        raw_first = getattr(self.args, "first", None)
        first = [slug.strip() for slug in raw_first.split(",") if slug.strip()] if raw_first else None
        books = sort_books(load_library(refresh_text(self.audio_dir, say=self.logger.write), only), self.args.order, first)
        unknown = sorted((only or set()) - {book.slug for book in books})
        if unknown:
            raise SystemExit(f"There is no such book in the library: {', '.join(unknown)}")
        if first and not only:
            unknown_first = sorted(set(first) - {book.slug for book in books})
            if unknown_first:
                raise SystemExit(f"There is no such book in the library: {', '.join(unknown_first)}")

        self.books = books
        self.left = {}
        self.total = sum(len(book.chapters) for book in books)
        self.finished = 0
        self.sound = 0.0
        self.bytes = 0
        tasks = []
        self.forget_audio(books)
        for book in books:
            waiting = []
            for chapter in book.chapters:
                state, times = audio_state(self.audio_dir, chapter)
                if state == READY:
                    self.finished += 1
                    self.sound += times["duration"]
                    self.bytes += chapter_files(self.audio_dir, book.slug, chapter.slug).mp3.stat().st_size
                else:
                    waiting.append(self.task_for(book, chapter, state))
            self.left[book.slug] = len(waiting)
            tasks += [task for task in waiting if task["name"] not in self.failed]
        self.words_left = sum(task["chapter"].words for task in tasks)
        return tasks[: self.args.limit_chapters] if self.args.limit_chapters > 0 else tasks

    def forget_audio(self, books: list[Book]) -> None:
        """Makes the chapters named by --redo unfinished. Their old audio stays until the new one is there."""
        if not self.args.redo:
            return
        wanted = {name.strip() for name in self.args.redo.split(",") if name.strip()}
        self.args.redo = None
        known = {f"{book.slug}/{chapter.slug}" for book in books for chapter in book.chapters}
        if wanted - known:
            raise SystemExit(f"There is no such chapter: {', '.join(sorted(wanted - known))}")
        if self.args.dry_run:
            return
        for name in sorted(wanted):
            chapter_files(self.audio_dir, *name.split("/")).times.unlink(missing_ok=True)
            self.logger.write(f"AGAIN {name}: asked for with --redo")

    def task_for(self, book: Book, chapter: Chapter, state: str) -> dict:
        return {
            "name": f"{book.slug}/{chapter.slug}",
            "chapter": chapter,
            "book_title": book.title,
            "state": state,
            "tries": 0,
        }

    # ---- Doing it ----

    def run(self) -> int:
        tasks = self.look()
        done_books = sum(1 for left in self.left.values() if not left)
        self.logger.write(
            f"START {self.finished}/{self.total} chapters and {done_books}/{len(self.books)} books finished, "
            f"{len(tasks)} chapters ({self.words_left:,} words) to do; voice '{self.args.voice}', "
            f"{self.args.workers} workers of {self.args.threads} threads"
        )
        for task in tasks:
            if task["state"] != "missing":
                self.logger.write(f"AGAIN {task['name']}: its audio is {task['state']}")
        stopped = False
        while tasks and not stopped:
            stopped = self.work_through(tasks)
            # Books may have been added or corrected during the days this took.
            tasks = [] if stopped or self.args.limit_chapters > 0 else self.look()
        self.save_progress(running=False)
        self.logger.write(
            f"{'STOPPED' if stopped else 'FINISHED'} {self.session['chapters']} chapters read, {len(self.failed)} failed; "
            f"{self.finished}/{self.total} chapters finished ({self.sound / 3600:.1f} h, {self.bytes / 1e6:.0f} MB)"
        )
        for name, error in self.failed.items():
            self.logger.write(f"FAILED {name}: {error}")
        return 1 if self.failed else 0

    def work_through(self, tasks: list[dict]) -> bool:
        """Reads the chapters. Returns whether it was stopped before the end."""
        queue = deque(tasks)
        self.workers = [Worker(self.settings) for _ in range(max(1, min(self.args.workers, len(tasks))))]
        failed_starts = 0
        ticked = time.monotonic()
        try:
            while True:
                stopping = self.should_stop()
                for worker in self.workers:
                    if worker.ready and not worker.task and queue and not stopping:
                        worker.give(queue.popleft())
                if not any(worker.task for worker in self.workers) and (stopping or not queue):
                    return stopping

                wait([worker.pipe for worker in self.workers], timeout=2)
                now = time.monotonic()
                if now - ticked > 120:
                    # The computer was asleep, not the workers.
                    for worker in self.workers:
                        worker.heard = now
                ticked = now

                for worker in self.workers:
                    for message in worker.messages():
                        if message[0] == "ready":
                            worker.ready = True
                            failed_starts = 0
                        elif message[0] == "sentence":
                            _, worker.at, worker.of, sound, seconds = message
                            self.session["sound"] += sound
                            self.session["work"] += seconds
                        elif message[0] == "done":
                            task, worker.task = worker.task, None
                            self.chapter_done(task, message[1], queue)
                        elif message[0] == "cannot start":
                            self.logger.write(f"WARN a worker could not start: {message[1]}")
                        elif message[0] == "gone":
                            self.worker_gone(worker, "its worker crashed", queue)
                            failed_starts += 0 if worker.ready else 1
                            if failed_starts > 2 * len(self.workers):
                                raise SystemExit("The voice cannot be loaded, so nothing can be read. See the warnings above.")
                            worker.start()
                    if (worker.task or not worker.ready) and now - worker.heard > SILENT_FOR:
                        self.worker_gone(worker, f"nothing happened for {SILENT_FOR // 60} minutes", queue)
                        worker.start()
                if now - self.progress_at > 15:
                    self.save_progress(running=True)
        finally:
            for worker in self.workers:
                worker.end()
            self.workers = []

    def should_stop(self) -> bool:
        if self.stop_file.exists():
            return True
        if shutil.disk_usage(self.audio_dir).free < DISK_NEEDED:
            self.logger.write(f"STOPPING the disk of {self.audio_dir} is almost full. Make room, then start again.")
            self.stop_file.touch()
            return True
        return False

    def worker_gone(self, worker: Worker, why: str, queue: deque) -> None:
        worker.end()
        task, worker.task = worker.task, None
        if task:
            self.chapter_done(task, {"ok": False, "error": why, "again": "now"}, queue)

    def chapter_done(self, task: dict, result: dict, queue: deque) -> None:
        name, chapter = task["name"], task["chapter"]
        if result.get("stopped"):
            return
        if result["ok"]:
            # What the next start, and publishing, will look at.
            state, _ = audio_state(self.audio_dir, chapter)
            if state != READY:
                result = {"ok": False, "error": f"its audio was made, but is {state}"}
        if not result["ok"]:
            task["tries"] += 1
            if task["tries"] < TRIES:
                self.logger.write(f"RETRY {name}: {result['error']}")
                # What was read before a crash is kept, so that chapter goes on at once.
                queue.appendleft(task) if result.get("again") else queue.append(task)
            else:
                self.failed[name] = result["error"]
                self.logger.write(f"FAIL {name}: {result['error']}. Going on without it; the next start tries it again.")
            return

        self.session["chapters"] += 1
        self.finished += 1
        self.sound += result["duration"]
        self.bytes += result["bytes"]
        self.words_left -= chapter.words
        self.left[chapter.book] -= 1
        self.logger.write(
            f"DONE [{self.finished}/{self.total}] {name} | {format_mmss(result['duration'])}, "
            f"{result['words'] / result['duration'] * 60:.0f} words/min, {result['bytes'] / 1e6:.1f} MB"
        )
        for text in result["doubtful"]:
            self.logger.write(f"LISTEN {name}: this may not sound right: {text}")
        if not self.left[chapter.book]:
            self.logger.write(f"BOOK_COMPLETE {chapter.book}: ready to publish")
        self.save_progress(running=True)

    # ---- Saying how it goes ----

    def save_progress(self, running: bool) -> None:
        self.progress_at = time.monotonic()
        elapsed = self.progress_at - self.began
        speed = self.session["sound"] / elapsed if elapsed else 0.0
        hours_left = self.words_left / WORDS_PER_MINUTE / 60 / speed if speed else None
        progress = {
            "running": running,
            "updated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "voice": self.args.voice,
            "completed_books": sum(1 for left in self.left.values() if not left),
            "total_books": len(self.books),
            "completed_chapters": self.finished,
            "total_chapters": self.total,
            "completed_audio_hours": round(self.sound / 3600, 2),
            "total_mp3_mb": round(self.bytes / 1e6, 1),
            "session_completed": self.session["chapters"],
            "session_failed": self.failed,
            "session_hours": round(elapsed / 3600, 2),
            # Hours of audio per hour, all workers together.
            "speed": round(speed, 2),
            "est_remaining_hours": round(hours_left, 1) if hours_left is not None else None,
            "now": [
                {"chapter": worker.task["name"], "sentence": worker.at, "of": worker.of}
                for worker in self.workers
                if worker.task
            ],
        }
        fresh = self.audio_dir / f"{PROGRESS_FILE}.tmp"
        try:
            fresh.write_text(json.dumps(progress, ensure_ascii=False, indent=2), encoding="utf-8")
            os.replace(fresh, self.audio_dir / PROGRESS_FILE)
        except OSError:
            # Someone is reading it. The next one is seconds away.
            pass


# ---- Commands ----


def say_status(audio_dir: Path) -> int:
    old = batches_without_lock(audio_dir)
    running = batch_is_running(audio_dir)
    if running:
        print("The batch is running.")
    elif old:
        print(f"A batch started by an older version of this script is running (process {', '.join(map(str, old))}).")
    else:
        print("The batch is not running.")
    try:
        progress = json.loads((audio_dir / PROGRESS_FILE).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return 0
    when = datetime.fromisoformat(progress["updated_at"]).astimezone()
    print(
        f"As of {when:%Y-%m-%d %H:%M}: {progress['completed_chapters']}/{progress['total_chapters']} chapters, "
        f"{progress['completed_books']}/{progress['total_books']} books, {progress['completed_audio_hours']} hours of audio."
    )
    if (running or old) and progress.get("est_remaining_hours"):
        print(f"About {progress['est_remaining_hours'] / 24:.1f} days left at this speed.")
    if running:
        for item in progress.get("now", []):
            print(f"  reading {item['chapter']} (sentence {item['sentence']} of {item['of']})")
    failed = progress.get("session_failed")
    if isinstance(failed, dict):
        for name, error in failed.items():
            print(f"  FAILED {name}: {error}")
    return 0


def stop(audio_dir: Path) -> int:
    if not batch_is_running(audio_dir):
        old = batches_without_lock(audio_dir)
        if old:
            print(f"This batch was started by an older version, which cannot be stopped this way (process {', '.join(map(str, old))}).")
            print("Ending it loses the chapters it is in the middle of, and nothing else.")
            return 1
        print("The batch is not running.")
        return 0
    (audio_dir / STOP_FILE).touch()
    print("Stopping after the sentences being read now…")
    for _ in range(300):
        time.sleep(1)
        if not batch_is_running(audio_dir):
            print("Stopped. Everything read so far is kept.")
            return 0
    print("It has not stopped yet. Look at audio/_batch.log.")
    return 1


def start_in_background(audio_dir: Path) -> int:
    """Starts this script again as a process of its own, which outlives the window or program that started it."""
    command = [sys.executable, "-u", str(Path(__file__).resolve()), *[arg for arg in sys.argv[1:] if arg != "--start"]]
    with open(audio_dir / "_batch.out.log", "ab") as output:
        options = {"stdin": subprocess.DEVNULL, "stdout": output, "stderr": output, "cwd": REPO_ROOT}
        if os.name == "nt":
            apart = subprocess.CREATE_NO_WINDOW | subprocess.CREATE_NEW_PROCESS_GROUP
            try:
                subprocess.Popen(command, creationflags=apart | subprocess.CREATE_BREAKAWAY_FROM_JOB, **options)
            except PermissionError:
                subprocess.Popen(command, creationflags=apart, **options)
        else:
            subprocess.Popen(command, start_new_session=True, **options)
    for _ in range(60):
        time.sleep(0.5)
        if batch_is_running(audio_dir):
            print("Started in the background. See how it goes with --status, and stop it with --stop.")
            return 0
    print("It did not start. Look at the end of audio/_batch.out.log.")
    return 1


def main() -> int:
    use_utf8_output()
    parser = argparse.ArgumentParser(description="Reads the books of the library aloud, into audio/.")
    command = parser.add_mutually_exclusive_group()
    command.add_argument("--start", action="store_true", help="Run in the background")
    command.add_argument("--stop", action="store_true", help="Stop the batch, keeping everything read so far")
    command.add_argument("--status", action="store_true", help="Say what the batch is doing")
    command.add_argument("--dry-run", action="store_true", help="List the chapters that would be read")
    parser.add_argument("--books", default=None, help="Only these books: slugs with commas between them")
    parser.add_argument("--first", default=None, help="Read these books first, in this order: slugs with commas between them")
    parser.add_argument("--redo", default=None, help="Read these chapters again: book/chapter, with commas between them")
    parser.add_argument("--order", choices=("shortest", "library", "slug"), default="shortest")
    parser.add_argument("--limit-chapters", type=int, default=0, help="Stop after this many chapters (0 = all)")
    parser.add_argument("--voice", default=DEFAULT_VOICE)
    parser.add_argument("--precision", choices=("fp32", "int8"), default=DEFAULT_PRECISION)
    parser.add_argument("--bitrate", default=DEFAULT_BITRATE)
    parser.add_argument("--workers", type=int, default=DEFAULT_WORKERS)
    parser.add_argument("--threads", type=int, default=DEFAULT_THREADS)
    parser.add_argument("--max-chars", type=int, default=DEFAULT_MAX_CHARS)
    parser.add_argument("--output-dir", default=str(AUDIO_DIR))
    parser.add_argument("--log-file", default=None, help="Default: _batch.log in the audio folder")
    args = parser.parse_args()

    audio_dir = (REPO_ROOT / args.output_dir).resolve()
    audio_dir.mkdir(parents=True, exist_ok=True)
    if args.status:
        return say_status(audio_dir)
    if args.stop:
        return stop(audio_dir)

    if args.dry_run:
        batch = Batch(args, audio_dir, Logger(None))
        tasks = batch.look()
        for task in tasks[:40]:
            print(f"  {task['name']} ({task['chapter'].words} words, {task['state']})")
        if len(tasks) > 40:
            print(f"  … and {len(tasks) - 40} more")
        print(f"{len(tasks)} chapters to read, {batch.finished}/{batch.total} finished")
        return 0

    if not find_ffmpeg():
        print("ffmpeg was not found. Install it with: winget install Gyan.FFmpeg")
        return 1
    if not os.environ.get("AUDIOBOOK_VOICE") and importlib.util.find_spec("vieneu") is None:
        print("The voice is not installed for this Python. Use: .venv-tts\\Scripts\\python.exe scripts\\generate-audiobooks.py")
        return 1
    lock = BatchLock(audio_dir)
    # --start and --status look at the lock too, for a moment.
    if batches_without_lock(audio_dir) or not any(lock.take() or time.sleep(0.2) for _ in range(10)):
        print("A batch is running already. See how it goes with --status, and stop it with --stop.")
        return 1
    if args.start:
        lock.release()
        return start_in_background(audio_dir)
    (audio_dir / STOP_FILE).unlink(missing_ok=True)
    logger = Logger(REPO_ROOT / args.log_file if args.log_file else audio_dir / "_batch.log")
    try:
        return Batch(args, audio_dir, logger).run()
    except KeyboardInterrupt:
        logger.write("STOPPED with Ctrl+C. Everything read so far is kept.")
        return 130
    except SystemExit as error:
        logger.write(f"ERROR {error}")
        return 1
    except BaseException as error:
        logger.write(f"ERROR {type(error).__name__}: {error}")
        raise
    finally:
        (audio_dir / STOP_FILE).unlink(missing_ok=True)
        lock.release()


if __name__ == "__main__":
    multiprocessing.freeze_support()
    raise SystemExit(main())

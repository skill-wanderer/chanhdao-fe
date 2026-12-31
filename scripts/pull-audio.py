#!/usr/bin/env python3
"""Brings the books the NUC has read back to this computer, to check, repair and publish them.

    .venv-tts\\Scripts\\python.exe scripts\\pull-audio.py             copy the finished books here
    .venv-tts\\Scripts\\python.exe scripts\\pull-audio.py --dry-run   say what would be copied, and copy nothing
    .venv-tts\\Scripts\\python.exe scripts\\pull-audio.py --status    what the batch on the NUC is doing

The NUC reads the books aloud (generate-audiobooks.py); this computer checks,
repairs and publishes them. Audio is copied one way only, from the NUC to here:

- Only whole books come back: every chapter has audio that matches its text,
  here or on the NUC.
- A chapter whose audio here matches its text is never overwritten, so repairs
  made here stay.

Before copying, the NUC's copy of the project is updated from GitHub, so that it
also reads new books. The NUC is reached as "ssh nuc", with a key (~/.ssh/config).
See docs/audiobooks-workflow.md.
"""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
import tarfile
import tempfile
import threading
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from audiobook_text import (  # noqa: E402
    AUDIO_DIR,
    DRAFTS_FOLDER,
    READY,
    Chapter,
    audio_state,
    chapter_files,
    load_library,
    refresh_text,
    spoken_text,
    text_hash,
    use_utf8_output,
)

HOST = os.environ.get("AUDIOBOOK_NUC") or "nuc"
REPO_THERE = "Github/chanhdao-fe"  # under the home folder on the NUC
SSH = ["ssh", "-o", "BatchMode=yes", "-o", "ConnectTimeout=15", HOST]

# Runs on the NUC: which chapters have complete audio there, and of what text.
LIST_THERE = """
import json, sys
sys.path.insert(0, "scripts")
from audiobook_text import AUDIO_DIR, DEFAULT_BITRATE, read_times, size_fits, text_hash
found = {}
for path in AUDIO_DIR.glob("*/*.timestamps.json"):
    book, chapter = path.parent.name, path.name[: -len(".timestamps.json")]
    mp3, srt = path.with_name(chapter + ".mp3"), path.with_name(chapter + ".srt")
    times = read_times(path)
    if book.startswith("_") or chapter.endswith(".tmp") or times is None or not mp3.exists() or not srt.exists():
        continue
    if not size_fits(mp3.stat().st_size, times["duration"], times.get("bitrate", DEFAULT_BITRATE)):
        continue
    found[book + "/" + chapter] = times.get("textHash") or text_hash(" ".join(c["text"] for c in times["chunks"]))
print(json.dumps(found))
"""


def there(command: str, send: str | None = None, must: bool = True) -> str | None:
    """Runs a command on the NUC and returns what it printed."""
    result = subprocess.run([*SSH, command], input=send, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if result.returncode == 0:
        return result.stdout
    problem = f"ssh {HOST} failed ({result.returncode}): {result.stderr.strip()[-500:]}"
    if must:
        raise SystemExit(f"PROBLEM: {problem}")
    print(f"WARN {problem}")
    return None


def update_project_there() -> None:
    """New and corrected books reach the NUC through GitHub."""
    new = there(
        f"cd {REPO_THERE} && before=$(git rev-parse HEAD) && git pull -q --ff-only origin main "
        "&& { git diff --quiet $before HEAD -- package-lock.json || npm ci --no-audit --no-fund >/dev/null; } "
        "&& git rev-list --count $before..HEAD",
        must=False,
    )
    if new and new.split() and new.split()[-1] != "0":
        print(f"The NUC got {new.split()[-1]} new commit(s). Its batch reads new books after its next start.")


def put_in_place(staging: Path, chapter: Chapter) -> None:
    """Moves one chapter into audio/ once it is known to be whole. The times go last: they make it count."""
    state, _ = audio_state(staging, chapter)
    if state != READY:
        raise SystemExit(f"PROBLEM: {chapter.book}/{chapter.slug} arrived {state}. Run the same command again.")
    new, here = chapter_files(staging, chapter.book, chapter.slug), chapter_files(AUDIO_DIR, chapter.book, chapter.slug)
    here.mp3.parent.mkdir(parents=True, exist_ok=True)
    os.replace(new.mp3, here.mp3)
    os.replace(new.srt, here.srt)
    os.replace(new.times, here.times)
    # A half-read draft left here is out of date now, and would keep the repair script away.
    for suffix in ("f32", "jsonl"):
        (AUDIO_DIR / DRAFTS_FOLDER / chapter.book / f"{chapter.slug}.{suffix}").unlink(missing_ok=True)


def copy_here(chapters: list[Chapter]) -> None:
    names = [f"{c.book}/{c.slug}.{kind}" for c in chapters for kind in ("mp3", "srt", "timestamps.json")]
    last_file_of = {f"{c.book}/{c.slug}.timestamps.json": c for c in chapters}
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="_pull-", dir=AUDIO_DIR) as folder:
        sender = subprocess.Popen(
            [*SSH, f"tar -C {REPO_THERE}/audio -cf - --null -T -"], stdin=subprocess.PIPE, stdout=subprocess.PIPE
        )

        def send_names() -> None:
            sender.stdin.write("".join(name + "\0" for name in names).encode("utf-8"))
            sender.stdin.close()

        threading.Thread(target=send_names, daemon=True).start()
        done = 0
        try:
            with tarfile.open(fileobj=sender.stdout, mode="r|") as stream:
                for member in stream:
                    stream.extract(member, folder, filter="data")
                    if member.name in last_file_of:
                        put_in_place(Path(folder), last_file_of[member.name])
                        done += 1
                        if done % 25 == 0 or done == len(chapters):
                            print(f"  {done}/{len(chapters)} chapters")
        except tarfile.ReadError:
            pass
        finally:
            sender.stdout.close()
            sender.wait()
    if done < len(chapters):
        raise SystemExit(f"PROBLEM: the copy stopped after {done} of {len(chapters)} chapters. Run the same command again.")


def main() -> int:
    use_utf8_output()
    parser = argparse.ArgumentParser(description="Copies the books the NUC has read back to this computer.")
    parser.add_argument("--books", default=None, help="Only these books: slugs with commas between them")
    parser.add_argument("--dry-run", action="store_true", help="Say what would be copied, and copy nothing")
    parser.add_argument("--status", action="store_true", help="Say what the batch on the NUC is doing")
    args = parser.parse_args()

    if args.status:
        print(there(f"cd {REPO_THERE} && .venv-tts/bin/python scripts/generate-audiobooks.py --status"), end="")
        return 0
    if not args.dry_run:
        update_project_there()

    audio_there = json.loads(there(f"cd {REPO_THERE} && .venv-tts/bin/python -", send=LIST_THERE))
    only = {slug.strip() for slug in args.books.split(",") if slug.strip()} if args.books else None
    books = load_library(refresh_text(must_be_current=True), only)
    if only and only - {book.slug for book in books}:
        raise SystemExit(f"There is no such book in the library: {', '.join(sorted(only - {book.slug for book in books}))}")

    ready, partly = [], 0
    for book in books:
        need, whole = [], True
        for chapter in book.chapters:
            if audio_state(AUDIO_DIR, chapter)[0] == READY:
                continue
            if audio_there.get(f"{book.slug}/{chapter.slug}") == text_hash(spoken_text(chapter.html)):
                need.append(chapter)
            else:
                whole = False
        if need and whole:
            ready.append((book.slug, need))
        elif need:
            partly += 1

    chapters = [chapter for _, need in ready for chapter in need]
    if ready:
        print(f"{'Would copy' if args.dry_run else 'Copying'} {len(chapters)} chapters that finish {len(ready)} book(s):")
        for slug, need in ready:
            print(f"  {slug}  ({len(need)} chapters)")
    else:
        print("Nothing new: the NUC has no finished book that this computer lacks.")
    if partly:
        print(f"{partly} more book(s) are partly read on the NUC. They come once all their chapters are done.")
    if args.dry_run:
        return 0
    if chapters:
        copy_here(chapters)

    log = there(f"cat {REPO_THERE}/audio/_batch.log 2>/dev/null || true", must=False)
    if log is not None:
        (AUDIO_DIR / "_batch.nuc.log").write_text(log, encoding="utf-8")
        doubts = [line for line in log.splitlines() if any(f"LISTEN {slug}/" in line for slug, _ in ready)]
        if doubts:
            print("Listen to these, the batch had doubts:")
            for line in doubts:
                print(f"  {line}")
    if ready:
        print("Next: scripts/publish-audiobooks.py status")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

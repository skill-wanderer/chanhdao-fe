#!/usr/bin/env python3
"""Puts finished audiobooks online, where chanhdao.vn plays them from.

    python scripts/publish-audiobooks.py status              which books are finished, and which are published
    python scripts/publish-audiobooks.py publish <book>...   upload finished books and list them for the site
    python scripts/publish-audiobooks.py check [<book>...]   can everything on the list be played?
    python scripts/publish-audiobooks.py check --site        does chanhdao.vn offer it too? (after a deploy)
    python scripts/publish-audiobooks.py unpublish <book>... take books off the list
    python scripts/publish-audiobooks.py setup               create the storage (done once)

The audio is kept in a Cloudflare R2 bucket and served at https://audio.chanhdao.vn.
The site knows what there is from app/data/library-audio.json. `publish` updates that
list, and readers see the change once it is committed and the site is deployed.

Every command can be run again at any time: whatever is done already is skipped. A
book is only listed after all of its files were read back from the public address.

The key to the storage is in .env.audio, which git ignores. See docs/audiobooks-workflow.md.
"""

from __future__ import annotations

import argparse
import hashlib
import hmac
import http.client
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from base64 import b64encode
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from audiobook_text import (  # noqa: E402
    AUDIO_DIR,
    DEFAULT_BITRATE,
    MISSING,
    READY,
    REPO_ROOT,
    Book,
    Chapter,
    audio_state,
    batch_is_running,
    batches_without_lock,
    bytes_per_second,
    chapter_files,
    load_library,
    refresh_text,
    use_utf8_output,
)

BUCKET = "chanhdao-audio"
ZONE = "chanhdao.vn"
PUBLIC_HOST = "audio.chanhdao.vn"

# tests/test_audiobooks.py points these at a server of its own.
API_URL = os.environ.get("AUDIOBOOK_API_URL") or "https://api.cloudflare.com/client/v4"
STORAGE_URL = os.environ.get("AUDIOBOOK_STORAGE_URL")
PUBLIC_URL = os.environ.get("AUDIOBOOK_PUBLIC_URL") or f"https://{PUBLIC_HOST}"
SITE_URL = os.environ.get("AUDIOBOOK_SITE_URL") or "https://chanhdao.vn"
ENV_FILE = Path(os.environ.get("AUDIOBOOK_ENV_FILE") or REPO_ROOT / ".env.audio")
LIST_FILE = Path(os.environ.get("AUDIOBOOK_LIST_FILE") or REPO_ROOT / "app" / "data" / "library-audio.json")
# Seconds before the second try; each further one waits twice as long.
FIRST_WAIT = float(os.environ.get("AUDIOBOOK_FIRST_WAIT") or 2)

# Files never change under one address, so everyone may keep them for a year.
CACHE_CONTROL = "public, max-age=31536000, immutable"
CONTENT_TYPES = {"mp3": "audio/mpeg", "json": "application/json; charset=utf-8", "txt": "text/plain; charset=utf-8"}


class Problem(Exception):
    """Something the person running this has to know. Shown without a traceback."""


# ---- Asking a server ----


@dataclass(frozen=True)
class Answer:
    status: int
    headers: dict[str, str]
    body: bytes

    def json(self):
        return json.loads(self.body or b"null")


WORTH_ANOTHER_TRY = {408, 425, 429, 500, 502, 503, 504, 520, 521, 522, 523, 524}


def ask(what: str, make_request, tries: int = 6) -> Answer:
    """Sends a request, again when the connection or the server fails. `make_request` makes a new one each time."""
    problem = ""
    for attempt in range(tries):
        if attempt:
            time.sleep(min(30, FIRST_WAIT * 2 ** (attempt - 1)))
        try:
            with urllib.request.urlopen(make_request(), timeout=120) as response:
                return Answer(response.status, {name.lower(): value for name, value in response.headers.items()}, response.read())
        except urllib.error.HTTPError as error:
            answer = Answer(error.code, {name.lower(): value for name, value in error.headers.items()}, error.read())
            if answer.status not in WORTH_ANOTHER_TRY:
                return answer
            problem = f"the server answered {answer.status}"
        except (urllib.error.URLError, http.client.HTTPException, OSError) as error:
            problem = str(getattr(error, "reason", error)) or type(error).__name__
    raise Problem(f"{what}: {problem}, {tries} times. Check the internet connection, then run the same command again: it carries on where it was.")


def request(method: str, url: str, headers: dict[str, str] | None = None, body: bytes | None = None) -> urllib.request.Request:
    return urllib.request.Request(url, data=body, method=method, headers={"User-Agent": "chanhdao-audiobooks/1", **(headers or {})})


# ---- The Cloudflare account ----


def read_env() -> dict[str, str]:
    try:
        lines = ENV_FILE.read_text(encoding="utf-8").splitlines()
    except FileNotFoundError:
        raise Problem(f"{ENV_FILE} is missing. It holds CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN; ask the owner of the site for it.") from None
    values = {}
    for line in lines:
        name, found, value = line.partition("=")
        if found and not name.lstrip().startswith("#"):
            values[name.strip()] = value.strip().strip("'\"")
    for name in ("CLOUDFLARE_ACCOUNT_ID", "CLOUDFLARE_API_TOKEN"):
        if not values.get(name):
            raise Problem(f"{name} is missing in {ENV_FILE.name}. Ask the owner of the site for it.")
    return values


class Cloudflare:
    def __init__(self, env: dict[str, str]) -> None:
        self.account = env["CLOUDFLARE_ACCOUNT_ID"]
        self._token = env["CLOUDFLARE_API_TOKEN"]

    def call(self, method: str, path: str, body: dict | None = None, missing_ok: bool = False):
        headers = {"Authorization": f"Bearer {self._token}", "Content-Type": "application/json"}
        data = json.dumps(body).encode() if body is not None else None
        answer = ask(f"Cloudflare, {method} {path}", lambda: request(method, API_URL + path, headers, data))
        if missing_ok and answer.status == 404:
            return None
        try:
            content = answer.json()
        except ValueError:
            content = {}
        if answer.status >= 400 or not content.get("success"):
            errors = "; ".join(f"{error.get('message')} ({error.get('code')})" for error in content.get("errors") or []) or f"status {answer.status}"
            raise Problem(f"Cloudflare refused {method} {path}: {errors}")
        return content.get("result")

    def token_id(self) -> str:
        """The token's id. Also shows that the token works."""
        for path in ("/user/tokens/verify", f"/accounts/{self.account}/tokens/verify"):
            try:
                return self.call("GET", path)["id"]
            except Problem as error:
                problem = error
        raise problem


# ---- The storage ----


def sign(method: str, url: str, headers: dict[str, str], body: bytes, key_id: str, secret: str, when: datetime, region: str) -> dict[str, str]:
    """Adds the signature that S3 storage asks for (AWS Signature Version 4)."""
    parts = urllib.parse.urlsplit(url)
    stamp, day = when.strftime("%Y%m%dT%H%M%SZ"), when.strftime("%Y%m%d")
    body_hash = hashlib.sha256(body).hexdigest()
    headers = {**headers, "Host": parts.netloc, "x-amz-content-sha256": body_hash, "x-amz-date": stamp}

    ordered = sorted((name.lower(), " ".join(value.split())) for name, value in headers.items())
    names = ";".join(name for name, _ in ordered)
    query = "&".join(sorted(f"{urllib.parse.quote(name, safe='-_.~')}={urllib.parse.quote(value, safe='-_.~')}" for name, value in urllib.parse.parse_qsl(parts.query, keep_blank_values=True)))
    path = urllib.parse.quote(urllib.parse.unquote(parts.path) or "/", safe="/-_.~")
    canonical = "\n".join([method, path, query, *(f"{name}:{value}" for name, value in ordered), "", names, body_hash])

    scope = f"{day}/{region}/s3/aws4_request"
    text = "\n".join(["AWS4-HMAC-SHA256", stamp, scope, hashlib.sha256(canonical.encode()).hexdigest()])
    key = f"AWS4{secret}".encode()
    for part in (day, region, "s3", "aws4_request"):
        key = hmac.new(key, part.encode(), hashlib.sha256).digest()
    signature = hmac.new(key, text.encode(), hashlib.sha256).hexdigest()
    return {**headers, "Authorization": f"AWS4-HMAC-SHA256 Credential={key_id}/{scope}, SignedHeaders={names}, Signature={signature}"}


class Storage:
    """The bucket. Uses the S3 interface of R2, for which a token limited to this one bucket is enough."""

    def __init__(self, env: dict[str, str]) -> None:
        self._url = STORAGE_URL or f"https://{env['CLOUDFLARE_ACCOUNT_ID']}.r2.cloudflarestorage.com"
        # R2 takes an API token as an S3 key: its id, and its SHA-256 as the secret.
        self._key_id = env.get("R2_ACCESS_KEY_ID") or Cloudflare(env).token_id()
        self._secret = env.get("R2_SECRET_ACCESS_KEY") or hashlib.sha256(env["CLOUDFLARE_API_TOKEN"].encode()).hexdigest()

    def _ask(self, method: str, key: str, headers: dict[str, str] | None = None, body: bytes = b"") -> Answer:
        url = f"{self._url}/{BUCKET}/{key}"

        def make():
            signed = sign(method, url, headers or {}, body, self._key_id, self._secret, datetime.now(timezone.utc), "auto")
            return request(method, url, signed, body if method == "PUT" else None)

        answer = ask(f"The storage, {method} {key}", make)
        if answer.status in (401, 403):
            code = re.search(rb"<Code>(\w+)</Code>", answer.body)
            reason = code.group(1).decode() if code else f"status {answer.status}"
            hint = {
                "RequestTimeTooSkewed": "The clock of this computer is wrong: set it, then run this again.",
            }.get(reason, "The token in .env.audio may have expired, or may not be allowed to read and write this bucket. Ask the owner of the site.")
            raise Problem(f"The storage refused {method} {key} ({reason}). {hint}")
        return answer

    def has(self, key: str, body: bytes) -> bool:
        """Whether exactly this file is there."""
        answer = self._ask("HEAD", key)
        if answer.status == 404:
            return False
        if answer.status != 200:
            raise Problem(f"The storage answered {answer.status} when asked for {key}.")
        return answer.headers.get("etag", "").strip('"') == hashlib.md5(body).hexdigest()

    def put(self, key: str, body: bytes) -> None:
        md5 = hashlib.md5(body)
        headers = {
            "Content-Type": CONTENT_TYPES[key.rsplit(".", 1)[-1]],
            "Cache-Control": CACHE_CONTROL,
            # The storage refuses the file when it did not arrive as it was sent.
            "Content-MD5": b64encode(md5.digest()).decode(),
        }
        answer = self._ask("PUT", key, headers, body)
        if answer.status != 200 or answer.headers.get("etag", "").strip('"') != md5.hexdigest():
            raise Problem(f"The storage did not take {key}: status {answer.status}, {answer.body[:200].decode('utf-8', 'replace')}")

    def delete(self, key: str) -> None:
        self._ask("DELETE", key)


# ---- What goes online ----


@dataclass(frozen=True)
class Upload:
    """The two files of a chapter: the audio, and its sentences with their times."""

    chapter: Chapter
    mp3: Path
    size: int
    times: bytes
    entry: dict

    @property
    def base(self) -> str:
        return f"{self.chapter.book}/{self.chapter.slug}.{self.entry['file']}"


def times_json(times: dict) -> bytes:
    """The sentences as the player reads them (app/utils/narration.ts): start and end in seconds, and the words."""
    cues = [[round(chunk["start"], 2), round(chunk["end"], 2), chunk["text"]] for chunk in times["chunks"]]
    return json.dumps({"duration": round(times["duration"], 2), "cues": cues}, ensure_ascii=False, separators=(",", ":")).encode()


class Versions:
    """The version of each chapter's audio, which is part of its address. Remembered, because reading every MP3 takes long."""

    def __init__(self, audio_dir: Path) -> None:
        self._path = audio_dir / "_versions.json"
        try:
            self._known = json.loads(self._path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            self._known = {}

    def of(self, name: str, mp3: Path, times: bytes) -> str:
        stat = mp3.stat()
        state = [stat.st_size, stat.st_mtime_ns, hashlib.sha256(times).hexdigest()[:16]]
        known = self._known.get(name)
        if known and known[:3] == state:
            return known[3]
        with open(mp3, "rb") as file:
            version = hashlib.sha256(hashlib.file_digest(file, "sha256").digest() + times).hexdigest()[:8]
        self._known[name] = [*state, version]
        return version

    def save(self) -> None:
        fresh = self._path.with_suffix(".tmp")
        fresh.write_text(json.dumps(self._known, separators=(",", ":")), encoding="utf-8")
        os.replace(fresh, self._path)


def upload_of(chapter: Chapter, times: dict, versions: Versions) -> Upload:
    mp3 = chapter_files(AUDIO_DIR, chapter.book, chapter.slug).mp3
    body = times_json(times)
    entry = {"file": versions.of(f"{chapter.book}/{chapter.slug}", mp3, body), "seconds": round(times["duration"])}
    return Upload(chapter, mp3, mp3.stat().st_size, body, entry)


# ---- The list the site reads ----


def read_list() -> dict[str, dict[str, dict]]:
    try:
        return json.loads(LIST_FILE.read_text(encoding="utf-8"))
    except FileNotFoundError:
        return {}
    except ValueError as error:
        raise Problem(f"{LIST_FILE} is broken ({error}). Restore it with: git checkout -- app/data/library-audio.json") from None


def write_list(books: dict[str, dict[str, dict]]) -> None:
    """One chapter per line, so that git shows what changed."""
    blocks = []
    for book, chapters in sorted(books.items()):
        lines = [f"    {json.dumps(chapter)}: {json.dumps(entry)}" for chapter, entry in chapters.items()]
        blocks.append(f"  {json.dumps(book)}: {{\n" + ",\n".join(lines) + "\n  }")
    text = "{\n" + ",\n".join(blocks) + "\n}\n" if blocks else "{}\n"
    fresh = LIST_FILE.with_suffix(".tmp")
    fresh.write_text(text, encoding="utf-8", newline="\n")
    os.replace(fresh, LIST_FILE)


# ---- Reading it back the way a reader's browser does ----


def trouble(book: str, chapter: str, entry: dict, upload: Upload | None = None) -> str | None:
    """What is wrong with a chapter at the public address, or None when it can be played."""
    base = f"{PUBLIC_URL}/{book}/{chapter}.{entry['file']}"
    browser = {"Origin": SITE_URL}

    answer = ask(f"{base}.json", lambda: request("GET", f"{base}.json", browser))
    if answer.status != 200:
        return f"{base}.json answers {answer.status}"
    if answer.headers.get("access-control-allow-origin") not in ("*", SITE_URL):
        return f"{base}.json may not be read by the site (CORS). Run setup again."
    try:
        times = answer.json()
        if upload and answer.body != upload.times or abs(times["duration"] - entry["seconds"]) > 1 or not times["cues"]:
            return f"{base}.json is not what was uploaded"
    except (ValueError, KeyError, TypeError):
        return f"{base}.json is broken"

    # A part of the file, as players ask for it when someone moves to another place.
    answer = ask(f"{base}.mp3", lambda: request("GET", f"{base}.mp3", {**browser, "Range": "bytes=0-2047"}))
    size = int(answer.headers.get("content-range", "").rpartition("/")[2] or 0)
    if answer.status != 206:
        return f"{base}.mp3 answers {answer.status} instead of 206"
    if not answer.headers.get("content-type", "").startswith("audio/"):
        return f"{base}.mp3 is served as {answer.headers.get('content-type')}"
    if upload:
        with open(upload.mp3, "rb") as file:
            if size != upload.size or answer.body != file.read(2048):
                return f"{base}.mp3 is not what was uploaded"
    elif abs(size / bytes_per_second(DEFAULT_BITRATE) - entry["seconds"]) > 3:
        return f"{base}.mp3 is {size} bytes, which is not {entry['seconds']} seconds"
    return None


def in_parallel(work, items: list) -> list:
    """Runs four at a time and keeps the order. The first problem stops the rest."""
    with ThreadPoolExecutor(4) as pool:
        futures = [pool.submit(work, item) for item in items]
        try:
            return [future.result() for future in futures]
        except BaseException:
            pool.shutdown(cancel_futures=True)
            raise


def as_time(seconds: float) -> str:
    minutes = round(seconds / 60)
    return f"{minutes // 60} h {minutes % 60:02d} min" if minutes >= 60 else f"{minutes} min"


# ---- Commands ----


def publish(slugs: list[str]) -> None:
    books = {book.slug: book for book in load_library(refresh_text(must_be_current=True), set(slugs))}
    unknown = [slug for slug in slugs if slug not in books]
    if unknown:
        raise Problem(f"There is no such book in the library: {', '.join(unknown)}. See the names with: status")

    # First look at everything: nothing is uploaded for a book that is not finished.
    versions = Versions(AUDIO_DIR)
    ready: dict[str, list[Upload]] = {}
    for slug in dict.fromkeys(slugs):
        states = [(chapter, *audio_state(AUDIO_DIR, chapter)) for chapter in books[slug].chapters]
        undone = [f"{chapter.slug} ({state})" for chapter, state, _ in states if state != READY]
        if undone:
            raise Problem(
                f"{slug} is not finished: {len(undone)} of its {len(states)} chapters have no audio that matches their text: "
                f"{', '.join(undone[:6])}{' …' if len(undone) > 6 else ''}.\n"
                "The batch reads them; start it if it is not running (generate-audiobooks.py --start). Nothing was uploaded."
            )
        ready[slug] = [upload_of(chapter, times, versions) for chapter, _, times in states]
    versions.save()

    storage = Storage(read_env())
    for slug, uploads in ready.items():
        total = len(uploads)
        print(f"{slug}: {total} chapters, {as_time(sum(item.entry['seconds'] for item in uploads))}, {sum(item.size for item in uploads) / 1e6:.0f} MB")

        def send(numbered: tuple[int, Upload]) -> None:
            number, item = numbered
            sound = item.mp3.read_bytes()
            news = "was there already"
            for key, body in ((f"{item.base}.mp3", sound), (f"{item.base}.json", item.times)):
                if not storage.has(key, body):
                    storage.put(key, body)
                    news = f"uploaded, {len(sound) / 1e6:.1f} MB"
            print(f"  [{number}/{total}] {item.chapter.slug}: {news}", flush=True)

        in_parallel(send, list(enumerate(uploads, start=1)))
        print(f"  Reading everything back from {PUBLIC_URL} …", flush=True)
        problems = [problem for problem in in_parallel(lambda item: trouble(item.chapter.book, item.chapter.slug, item.entry, item), uploads) if problem]
        if problems:
            raise Problem(f"{slug} was uploaded but cannot be played yet, so it is not on the list:\n  " + "\n  ".join(problems[:10]))

        # Read again just before writing, in case another book was listed meanwhile.
        books_online = read_list()
        chapters = {item.chapter.slug: item.entry for item in uploads}
        if books_online.get(slug) == chapters:
            print(f"  {slug} was on the list already. Nothing to commit.")
        else:
            write_list({**books_online, slug: chapters})
            print(f"  {slug} is on the list now: {LIST_FILE.name}")
    print("\nDone. Readers see new books after app/data/library-audio.json is committed and the site is deployed.")


def unpublish(slugs: list[str]) -> None:
    books = read_list()
    unknown = [slug for slug in slugs if slug not in books]
    if unknown:
        raise Problem(f"Not on the list: {', '.join(unknown)}")
    write_list({slug: chapters for slug, chapters in books.items() if slug not in slugs})
    print("Taken off the list. Readers see that after app/data/library-audio.json is committed and the site is deployed.")
    print("The files stay in the storage, so publishing again is quick.")


def check(slugs: list[str], site: bool) -> None:
    books = read_list()
    unknown = [slug for slug in slugs if slug not in books]
    if unknown:
        raise Problem(f"Not on the list: {', '.join(unknown)}")
    if not books:
        raise Problem("No book is on the list yet.")
    problems = []
    for slug in slugs or books:
        chapters = books[slug]
        found = [problem for problem in in_parallel(lambda item: trouble(slug, *item), list(chapters.items())) if problem]
        if site:
            url = f"{SITE_URL}/_library/books/{slug}.json"
            answer = ask(url, lambda: request("GET", url))
            if answer.status != 200:
                found.append(f"{url} answers {answer.status}")
            else:
                offered = {item["slug"]: item.get("narration") for item in answer.json()["chapters"]}
                late = [chapter for chapter, entry in chapters.items() if offered.get(chapter) != entry]
                if late:
                    found.append(f"{SITE_URL} does not offer the audio of {len(late)} chapters yet, such as {late[0]}. Is the list committed and deployed?")
        print(f"{'OK     ' if not found else 'PROBLEM'} {slug}: {len(chapters)} chapters")
        problems += found
    if problems:
        raise Problem("\n".join(problems[:20]))
    print("Everything on the list can be played." + (f" {SITE_URL} offers it." if site else ""))


def status() -> None:
    running = batch_is_running() or bool(batches_without_lock())
    print(f"The batch that reads the books aloud is {'running' if running else 'NOT running (generate-audiobooks.py --start)'}.\n")
    online = read_list()
    versions = Versions(AUDIO_DIR)
    groups: dict[str, list[str]] = {"published": [], "again": [], "ready": [], "partly": []}
    waiting = 0
    for book in load_library(refresh_text()):
        if book.slug not in online and not (AUDIO_DIR / book.slug).exists():
            waiting += 1
            continue
        states = [(chapter, *audio_state(AUDIO_DIR, chapter)) for chapter in book.chapters]
        done = sum(1 for _, state, _ in states if state == READY)
        length = as_time(sum(times["duration"] for _, state, times in states if state == READY))
        if done == len(states):
            entries = {chapter.slug: upload_of(chapter, times, versions).entry for chapter, _, times in states}
            group = "published" if online.get(book.slug) == entries else "again" if book.slug in online else "ready"
            groups[group].append(f"{book.slug} ({done} chapters, {length}) {book.title}")
        elif book.slug in online and all(state == MISSING for _, state, _ in states):
            # Published from another computer.
            groups["published"].append(f"{book.slug} ({len(states)} chapters) {book.title}")
        else:
            again = sum(1 for _, state, _ in states if state not in (READY, MISSING))
            note = f", {again} to read again" if again else ""
            note += ", an earlier version is published" if book.slug in online else ""
            groups["partly"].append(f"{book.slug} ({done} of {len(states)} chapters{note}) {book.title}")
    versions.save()
    for group, title in (
        ("published", "Published"),
        ("again", "Published, but its audio changed since: publish again"),
        ("ready", "Finished, ready to publish"),
        ("partly", "Being read"),
    ):
        if groups[group]:
            print(f"{title}: {len(groups[group])}")
            print("".join(f"  {line}\n" for line in groups[group]))
    print(f"Not started: {waiting}")


def setup() -> None:
    env = read_env()
    cloudflare = Cloudflare(env)
    cloudflare.token_id()
    print("The token works.")

    buckets = f"/accounts/{cloudflare.account}/r2/buckets"
    if cloudflare.call("GET", f"{buckets}/{BUCKET}", missing_ok=True):
        print(f"The bucket {BUCKET} is there already.")
    else:
        cloudflare.call("POST", buckets, {"name": BUCKET, "locationHint": "apac"})
        print(f"Created the bucket {BUCKET}.")

    # The files are public, so any site may read them. One answer for all also means that
    # a copy kept by a browser or by Cloudflare never carries the name of the wrong site.
    rule = {"allowed": {"origins": ["*"], "methods": ["GET", "HEAD"], "headers": ["range"]}, "exposeHeaders": ["Content-Length", "Content-Range"], "maxAgeSeconds": 86400}
    cloudflare.call("PUT", f"{buckets}/{BUCKET}/cors", {"rules": [rule]})
    print("Browsers may read it (CORS).")

    domain = f"{buckets}/{BUCKET}/domains/custom"
    current = cloudflare.call("GET", f"{domain}/{PUBLIC_HOST}", missing_ok=True)
    if current:
        print(f"{PUBLIC_HOST} is connected already.")
    else:
        zones = cloudflare.call("GET", f"/zones?name={ZONE}")
        if not zones:
            raise Problem(f"{ZONE} is not in this Cloudflare account, so {PUBLIC_HOST} cannot be connected.")
        cloudflare.call("POST", domain, {"domain": PUBLIC_HOST, "zoneId": zones[0]["id"], "enabled": True, "minTLS": "1.2"})
        print(f"Connected {PUBLIC_HOST}.")
    for _ in range(80):
        current = cloudflare.call("GET", f"{domain}/{PUBLIC_HOST}", missing_ok=True) or {}
        states = current.get("status") or {}
        if states.get("ownership") == "active" and states.get("ssl") == "active":
            break
        print(f"  waiting for its certificate ({states.get('ssl', 'pending')}) …", flush=True)
        time.sleep(FIRST_WAIT * 5)
    else:
        raise Problem(f"The certificate of {PUBLIC_HOST} is not ready yet. Run setup again in a few minutes.")
    if not current.get("enabled"):
        raise Problem(f"{PUBLIC_HOST} is switched off in the Cloudflare dashboard: R2, {BUCKET}, Settings, Custom Domains.")

    storage = Storage(env)
    key, body = f"_setup/{int(time.time())}.txt", b"chanhdao.vn audio"
    storage.put(key, body)
    try:
        for attempt in range(10):
            answer = ask(PUBLIC_URL, lambda: request("GET", f"{PUBLIC_URL}/{key}", {"Origin": SITE_URL}))
            if answer.status == 200 and answer.body == body and answer.headers.get("access-control-allow-origin") == "*":
                print(f"A test file was uploaded and read back from {PUBLIC_URL}. Everything is ready.")
                return
            time.sleep(FIRST_WAIT * 3)
        raise Problem(f"A test file cannot be read back from {PUBLIC_URL}: status {answer.status}, headers {answer.headers}")
    finally:
        storage.delete(key)


def main() -> int:
    use_utf8_output()
    parser = argparse.ArgumentParser(description="Puts finished audiobooks online.")
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("status", help="Which books are finished, and which are published")
    commands.add_parser("setup", help="Create the storage (done once)")
    for name, explain in (("publish", "Upload finished books and list them for the site"), ("unpublish", "Take books off the list")):
        commands.add_parser(name, help=explain).add_argument("books", nargs="+", metavar="book")
    checking = commands.add_parser("check", help="Can everything on the list be played?")
    checking.add_argument("books", nargs="*", metavar="book")
    checking.add_argument("--site", action="store_true", help="Also check that the live site offers it")
    args = parser.parse_args()
    try:
        if args.command == "publish":
            publish(args.books)
        elif args.command == "unpublish":
            unpublish(args.books)
        elif args.command == "check":
            check(args.books, args.site)
        elif args.command == "status":
            status()
        else:
            setup()
    except (Problem, RuntimeError) as error:
        print(f"\nPROBLEM: {error}", file=sys.stderr)
        return 1
    except KeyboardInterrupt:
        print("\nStopped. Run the same command again to carry on.", file=sys.stderr)
        return 130
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

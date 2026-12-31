"""Tests of the audiobook scripts. Needs numpy and ffmpeg, but neither the voice nor the internet:

    python tests/test_audiobooks.py            everything
    python tests/test_audiobooks.py Reading    only the batch (or Publishing, or Words)
"""

from __future__ import annotations

import hashlib
import importlib.util
import json
import os
import subprocess
import sys
import tempfile
import threading
import time
import unittest
from base64 import b64encode
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS = ROOT / "scripts"
sys.path.insert(0, str(SCRIPTS))

import audiobook_text as text  # noqa: E402


def load_script(name: str):
    spec = importlib.util.spec_from_file_location(name.replace("-", "_"), SCRIPTS / f"{name}.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


publisher = load_script("publish-audiobooks")
generator = load_script("generate-audiobooks")


def library(chapters: dict[str, str]) -> str:
    """A small library as scripts/export-library-text.mjs writes it: {"book/chapter": html}."""
    books: dict[str, dict] = {}
    for name, html in chapters.items():
        book, chapter = name.split("/")
        entry = books.setdefault(book, {"slug": book, "title": f"Sách {book}", "words": 0, "chapters": []})
        words = len(html.split())
        entry["words"] += words
        entry["chapters"].append({"slug": chapter, "title": f"Chương {chapter}", "words": words, "html": html})
    return json.dumps({"source": "test", "books": list(books.values())}, ensure_ascii=False)


class Folder(unittest.TestCase):
    """A test with an audio folder of its own."""

    def setUp(self) -> None:
        holder = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        self.addCleanup(holder.cleanup)
        self.folder = Path(holder.name)
        self.audio = self.folder / "audio"
        self.audio.mkdir()
        self.text_file = self.folder / "text.json"
        self.env = {
            **os.environ,
            "PYTHONIOENCODING": "utf-8",
            "AUDIOBOOK_DIR": str(self.audio),
            "AUDIOBOOK_TEXT_FILE": str(self.text_file),
            "AUDIOBOOK_VOICE": str(ROOT / "tests" / "audiobook_fake_voice.py"),
            "AUDIOBOOK_SILENT_SECONDS": "4",
            "FAKE_VOICE_FOLDER": str(self.folder),
        }

    def write_library(self, chapters: dict[str, str]) -> None:
        self.text_file.write_text(library(chapters), encoding="utf-8")

    def run_script(self, name: str, *args: str, expect: int = 0) -> str:
        result = subprocess.run(
            [sys.executable, str(SCRIPTS / name), *args], env=self.env, capture_output=True, text=True, encoding="utf-8", timeout=100
        )
        output = result.stdout + result.stderr
        self.assertEqual(result.returncode, expect, output)
        return output

    def batch(self, *args: str, expect: int = 0) -> str:
        return self.run_script("generate-audiobooks.py", "--workers", "2", *args, expect=expect)

    def said(self) -> list[str]:
        path = self.folder / "said.txt"
        return path.read_text(encoding="utf-8").splitlines() if path.exists() else []

    def states(self) -> dict[str, str]:
        return {
            f"{chapter.book}/{chapter.slug}": text.audio_state(self.audio, chapter)[0]
            for book in text.load_library(self.text_file)
            for chapter in book.chapters
        }


class Words(unittest.TestCase):
    def test_what_is_read_aloud(self) -> None:
        html = "<h2>Bài 1</h2><p>HT. Tuyên Hóa giảng<sup><a>1</a></sup> kinh 佛 &amp; luật.</p><p>佛</p><ul><li>Một</li><li>Hai</li></ul>"
        self.assertEqual(text.spoken_text(html), "Bài 1. Hòa thượng Tuyên Hóa giảng kinh và luật. Một. Hai.")

    def test_the_hash_does_not_depend_on_how_sentences_are_cut(self) -> None:
        html = f"<p>{'Niệm Phật, một lòng không loạn, thì được vãng sanh. ' * 30}</p><p>{'chữ ' * 200}</p>"
        whole = text.text_hash(text.spoken_text(html))
        for longest in (60, 120, 280):
            chunks = [chunk[0] for chunk in text.extract_chunks(html, longest)]
            self.assertLessEqual(max(map(len, chunks)), longest)
            self.assertEqual(text.text_hash(" ".join(chunks)), whole)

    def test_lengths_that_cannot_be_right(self) -> None:
        sentence = "Nam mô A Di Đà Phật, xin nguyện vãng sanh Cực Lạc"
        self.assertEqual(generator.odd_length(sentence, 4), 0)
        self.assertGreater(generator.odd_length(sentence, 0.5), 0)
        self.assertGreater(generator.odd_length(sentence, 30), 0)
        self.assertEqual(generator.odd_length("Website: https://www.example.com.", 8), 0)
        self.assertGreater(generator.odd_length(" ".join(["chữ"] * 50), 24.0), 0)
        self.assertGreater(generator.odd_length(" ".join(["chữ"] * 35), 13.5), 0)
        self.assertGreater(generator.odd_length(" ".join(["chữ"] * 40), 9.0), 0)
        self.assertEqual(generator.odd_length("Có 1000 năm chánh pháp và 10.000 năm mạt pháp.", 4.0), 0)

    def test_signature_examples_from_amazon(self) -> None:
        when = datetime(2013, 5, 24, tzinfo=timezone.utc)
        key, secret, site = "AKIAIOSFODNN7EXAMPLE", "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY", "https://examplebucket.s3.amazonaws.com"
        for method, path, headers, body, signature in (
            ("GET", "/test.txt", {"Range": "bytes=0-9"}, b"", "f0e8bdb87c964420e857bd35b5d6ed310bd44f0170aba48dd91039c6036bdb41"),
            (
                "PUT",
                "/test$file.text",
                {"Date": "Fri, 24 May 2013 00:00:00 GMT", "x-amz-storage-class": "REDUCED_REDUNDANCY"},
                b"Welcome to Amazon S3.",
                "98ad721746da40c64f1a55b78f14c238d841ea1380cd77a1b5971af0ece108bd",
            ),
            ("GET", "/?max-keys=2&prefix=J", {}, b"", "34b48302e7b5fa45bde8084f4b7868a86f0a534bc59db6670ed5711ef69dc6f7"),
        ):
            signed = publisher.sign(method, site + path, headers, body, key, secret, when, "us-east-1")
            self.assertTrue(signed["Authorization"].endswith(signature), path)


class Reading(Folder):
    def test_crashes_hangs_and_swallowed_sentences(self) -> None:
        self.write_library(
            {
                "mot/a": "<h2>Mở đầu</h2><p>Câu đầu tiên của chương này.</p><p>Câu này sập một lần rồi thôi.</p><p>Câu cuối cùng của chương.</p>",
                "mot/b": "<p>Câu này bình thường thôi.</p><p>Câu này treo một lần rồi thôi.</p>",
                "hai/c": "<p>Câu này ngắn một lần rồi thôi, nên phải đọc lại.</p>",
            }
        )
        output = self.batch()
        self.assertEqual(set(self.states().values()), {text.READY}, output)
        self.assertIn("RETRY mot/a: its worker crashed", output)
        self.assertRegex(output, r"RETRY mot/b: nothing happened for")
        self.assertIn("BOOK_COMPLETE mot", output)
        said = self.said()
        # What was read before the trouble is not read again.
        self.assertEqual(said.count("Câu đầu tiên của chương này."), 1)
        self.assertEqual(said.count("Câu này bình thường thôi."), 1)
        self.assertEqual(said.count("Câu này sập một lần rồi thôi."), 2)
        self.assertEqual(said.count("Câu này ngắn một lần rồi thôi, nên phải đọc lại."), 2)
        self.assertEqual(list((self.audio / text.DRAFTS_FOLDER).rglob("*.*")), [])

        times = text.read_times(self.audio / "mot" / "a.timestamps.json")
        self.assertEqual([chunk["text"] for chunk in times["chunks"]][:2], ["Mở đầu.", "Câu đầu tiên của chương này."])
        starts = [chunk["start"] for chunk in times["chunks"]]
        self.assertEqual(starts, sorted(starts))
        self.assertAlmostEqual(times["chunks"][1]["start"], times["chunks"][0]["end"] + 0.65, places=2)

        # Nothing is left to do, and a corrected chapter is the only one read again.
        self.assertIn("FINISHED 0 chapters read", self.batch())
        self.write_library(
            {
                "mot/a": "<h2>Mở đầu</h2><p>Câu đầu tiên của chương này.</p><p>Câu này sập một lần rồi thôi.</p><p>Câu cuối cùng của chương.</p>",
                "mot/b": "<p>Câu này bình thường thôi.</p><p>Câu này treo một lần rồi thôi.</p>",
                "hai/c": "<p>Câu này đã được sửa.</p>",
            }
        )
        self.assertEqual(self.states(), {"mot/a": "ready", "mot/b": "ready", "hai/c": "changed"})
        self.assertIn("AGAIN hai/c: its audio is changed", self.batch())
        self.assertEqual(set(self.states().values()), {text.READY})
        self.assertIn("AGAIN mot/b: asked for with --redo", self.batch("--redo", "mot/b"))
        self.assertEqual(self.said()[-2:], ["Câu này bình thường thôi.", "Câu này treo một lần rồi thôi."])

        # An MP3 that was cut off is noticed.
        mp3 = self.audio / "mot" / "a.mp3"
        mp3.write_bytes(mp3.read_bytes()[:20000])
        self.assertEqual(self.states()["mot/a"], text.DAMAGED)

    def test_a_chapter_that_cannot_be_read_does_not_hold_up_the_others(self) -> None:
        self.write_library({"mot/a": "<p>Câu này hỏng mãi.</p>", "mot/b": "<p>Câu này đọc được.</p>"})
        output = self.batch(expect=1)
        self.assertEqual(self.states(), {"mot/a": "missing", "mot/b": "ready"})
        self.assertEqual(self.said().count("Câu này hỏng mãi."), 3)
        self.assertIn("FAIL mot/a: RuntimeError: cannot read this", output)

    def test_stop_and_carry_on(self) -> None:
        self.env["FAKE_VOICE_SECONDS"] = "0.3"
        sentences = [f"Đây là câu thứ {number} của chương." for number in range(1, 41)]
        self.write_library({"mot/a": "".join(f"<p>{sentence}</p>" for sentence in sentences)})
        self.assertIn("Started in the background", self.batch("--start"))
        for _ in range(100):
            if len(self.said()) >= 3:
                break
            time.sleep(0.2)
        self.assertIn("A batch is running already", self.batch(expect=1))
        self.assertIn("The batch is running.", self.batch("--status"))
        self.assertIn("Stopped. Everything read so far is kept.", self.batch("--stop"))
        self.assertIn("The batch is not running.", self.batch("--status"))
        before = len(self.said())
        self.assertLess(before, len(sentences))

        # As if the power had gone while the last sentence was being saved.
        notes = next((self.audio / text.DRAFTS_FOLDER).rglob("*.jsonl"))
        notes.write_text(notes.read_text(encoding="utf-8")[:-10], encoding="utf-8")
        self.env["FAKE_VOICE_SECONDS"] = "0.01"
        self.batch()
        self.assertEqual(self.states(), {"mot/a": "ready"})
        self.assertEqual(self.said()[before:], sentences[before - 1 :])

    def test_long_repeating_chunk_splits_on_retry(self) -> None:
        long_line = "Đây là một câu dài có chữ lặp lại rất nhiều lần, nên cần phải chia đôi để đọc."
        self.assertGreaterEqual(len(long_line), 60)
        self.write_library({"mot/a": f"<p>{long_line}</p>"})
        output = self.batch()
        self.assertEqual(self.states(), {"mot/a": text.READY})
        self.assertNotIn("LISTEN", output)
        said = self.said()
        self.assertEqual(said.count(long_line), 2)
        self.assertGreater(len(said), 2)

    def test_surgical_repair_only_resynthesizes_bad_chunk(self) -> None:
        import numpy as np

        repair = load_script("repair-audiobooks")
        middle = (
            "Đây là câu ở giữa rất dài để thử nghiệm việc sửa chữa từng đoạn cũ trong sách nói, "
            "và khi sửa xong thì nó sẽ được cắt nhỏ ra cho gọn gàng, không làm ảnh hưởng hai đoạn kia."
        )
        self.assertGreater(len(middle), 140)
        self.write_library({"mot/a": f"<p>Đoạn một ngắn gọn.</p><p>{middle}</p><p>Đoạn ba kết thúc.</p>"})
        self.batch("--max-chars", "280")
        self.assertEqual(self.states(), {"mot/a": text.READY})

        mp3 = self.audio / "mot" / "a.mp3"
        times_path = self.audio / "mot" / "a.timestamps.json"
        times = text.read_times(times_path)
        self.assertEqual(len(times["chunks"]), 3)
        sr = times["sample_rate"]
        ffmpeg = text.find_ffmpeg()
        pcm = np.frombuffer(
            subprocess.check_output([ffmpeg, "-v", "error", "-i", str(mp3), "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"]),
            dtype=np.float32,
        )
        c1, c2 = times["chunks"][1], times["chunks"][2]
        s0, s1 = round(c1["start"] * sr), round(c2["start"] * sr)
        bad_len = round(24.0 * sr)
        pause_n = round(0.55 * sr)
        bad_wave = (0.3 * np.sin(np.arange(bad_len) / 30)).astype(np.float32)
        corrupt = np.concatenate([pcm[:s0], bad_wave, np.zeros(pause_n, dtype=np.float32), pcm[s1:]])
        tmp_f32 = self.folder / "corrupt.f32"
        tmp_f32.write_bytes(corrupt.tobytes())
        subprocess.run(
            [ffmpeg, "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", str(tmp_f32), "-ac", "1", "-b:a", "48k", str(mp3)],
            check=True,
        )
        shift = (bad_len + pause_n - (s1 - s0)) / sr
        c1["end"] = round(c1["start"] + 24.0, 3)
        c2["start"] = round(c2["start"] + shift, 3)
        c2["end"] = round(c2["end"] + shift, 3)
        times["duration"] = round(len(corrupt) / sr, 3)
        times_path.write_text(json.dumps(times, ensure_ascii=False, indent=2), encoding="utf-8")

        said_path = self.folder / "said.txt"
        said_path.unlink(missing_ok=True)
        output = self.run_script("repair-audiobooks.py", "--workers", "1")
        self.assertIn("REPAIRED mot/a: 1 chunk(s)", output)
        said = self.said()
        self.assertGreaterEqual(len(said), 2)
        self.assertNotIn("Đoạn một ngắn gọn.", said)
        self.assertNotIn("Đoạn ba kết thúc.", said)
        self.assertEqual(self.states(), {"mot/a": text.READY})

        repaired = text.read_times(times_path)
        self.assertGreaterEqual(len(repaired["chunks"]), 4)
        self.assertLess(repaired["duration"], times["duration"] - 5.0)
        for prev, curr in zip(repaired["chunks"], repaired["chunks"][1:]):
            self.assertGreaterEqual(curr["start"], prev["end"])
        for chunk in repaired["chunks"]:
            self.assertFalse(repair.needs_repair(chunk)[0], chunk)

        # Idempotent: running repair again does not re-synthesize anything.
        before = len(self.said())
        self.assertIn("No chunks need repair.", self.run_script("repair-audiobooks.py", "--workers", "1"))
        self.assertEqual(len(self.said()), before)

    def test_surgical_repair_manual_chunks(self) -> None:
        repair = load_script("repair-audiobooks")
        middle = "Không có lợi ích, không có lợi ích tức là có tổn hại."
        self.assertLessEqual(len(middle), 140)
        self.write_library({"mot/a": f"<p>Đoạn một ngắn gọn.</p><p>{middle}</p><p>Đoạn ba kết thúc.</p>"})
        self.batch()
        self.assertEqual(self.states(), {"mot/a": text.READY})

        times_path = self.audio / "mot" / "a.timestamps.json"
        times = text.read_times(times_path)
        self.assertEqual(len(times["chunks"]), 3)
        self.assertFalse(repair.needs_repair(times["chunks"][1])[0])

        said_path = self.folder / "said.txt"
        said_path.unlink(missing_ok=True)
        output = self.run_script("repair-audiobooks.py", "--chunks", "mot/a#2", "--workers", "1")
        self.assertIn("REPAIRED mot/a: 1 chunk(s)", output)
        self.assertIn("#2->", output)
        said = self.said()
        self.assertEqual(said, ["Không có lợi ích,", "không có lợi ích tức là có tổn hại."])
        self.assertNotIn("Đoạn một ngắn gọn.", said)
        self.assertNotIn("Đoạn ba kết thúc.", said)
        self.assertEqual(self.states(), {"mot/a": text.READY})

        repaired = text.read_times(times_path)
        self.assertGreaterEqual(len(repaired["chunks"]), 4)
        for prev, curr in zip(repaired["chunks"], repaired["chunks"][1:]):
            self.assertGreaterEqual(curr["start"], prev["end"])
        srt_text = (self.audio / "mot" / "a.srt").read_text(encoding="utf-8")
        srt_blocks = [block for block in srt_text.strip().split("\n\n") if block.strip()]
        self.assertEqual(len(srt_blocks), len(repaired["chunks"]))

    def test_without_a_voice_it_says_so_and_ends(self) -> None:
        (self.folder / "no-voice").touch()
        self.write_library({"mot/a": "<p>Một câu.</p>"})
        self.assertIn("The voice cannot be loaded", self.batch(expect=1))


class FakeCloudflare(BaseHTTPRequestHandler):
    """The Cloudflare API (/api), the storage (/s3), the public address (/public) and the site, in one."""

    protocol_version = "HTTP/1.1"
    TOKEN = "secret-token"

    def log_message(self, *_args) -> None:
        pass

    def reply(self, status: int, body: bytes = b"", **headers: str) -> None:
        self.send_response(status)
        for name, value in headers.items():
            self.send_header(name.replace("_", "-"), value)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def answer(self) -> None:
        body = self.rfile.read(int(self.headers.get("Content-Length") or 0))
        store = self.server.store
        store["requests"].append(f"{self.command} {self.path}")
        if store["trouble"]:
            trouble = store["trouble"].pop()
            if trouble == "drop":
                self.close_connection = True
                self.connection.close()
                return
            return self.reply(trouble)
        area, _, rest = self.path[1:].partition("/")
        if area == "api":
            return self.api(rest, json.loads(body or b"null"))
        if area == "s3":
            return self.storage(rest, body)
        if area == "public":
            return self.public(rest)
        return self.reply(200, json.dumps(store["site"]).encode()) if store["site"] else self.reply(404)

    do_GET = do_PUT = do_POST = do_HEAD = do_DELETE = answer

    def api(self, path: str, body) -> None:
        store = self.server.store
        if self.headers["Authorization"] != f"Bearer {self.TOKEN}":
            return self.reply(403, b'{"success":false,"errors":[{"code":1,"message":"Authentication error"}]}')
        result: object = {}
        if path == "user/tokens/verify":
            result = {"id": "key"}
        elif self.command == "POST":
            store["made"].append(path)
        elif path.startswith("zones"):
            result = [{"id": "zone"}]
        elif path.endswith("/domains/custom/audio.chanhdao.vn"):
            if not any(made.endswith("/domains/custom") for made in store["made"]):
                return self.reply(404, b'{"success":false,"errors":[]}')
            result = {"enabled": True, "status": {"ownership": "active", "ssl": "active"}}
        elif path.endswith("/chanhdao-audio"):
            if not store["made"]:
                return self.reply(404, b'{"success":false,"errors":[]}')
            result = {"name": "chanhdao-audio"}
        self.reply(200, json.dumps({"success": True, "result": result}).encode())

    def storage(self, path: str, body: bytes) -> None:
        files = self.server.store["files"]
        key = path.removeprefix("chanhdao-audio/")
        when = datetime.strptime(self.headers["x-amz-date"], "%Y%m%dT%H%M%SZ").replace(tzinfo=timezone.utc)
        names = self.headers["Authorization"].partition("SignedHeaders=")[2].partition(",")[0].split(";")
        headers = {name: self.headers[name] for name in names if name not in ("host", "x-amz-date", "x-amz-content-sha256")}
        secret = hashlib.sha256(self.TOKEN.encode()).hexdigest()
        url = f"http://{self.headers['Host']}{self.path}"
        if publisher.sign(self.command, url, headers, body, "key", secret, when, "auto")["Authorization"] != self.headers["Authorization"]:
            return self.reply(403, b"<Error><Code>SignatureDoesNotMatch</Code></Error>")
        if self.command == "PUT":
            if self.headers["Content-MD5"] != b64encode(hashlib.md5(body).digest()).decode():
                return self.reply(400, b"<Error><Code>BadDigest</Code></Error>")
            files[key] = (body, self.headers["Content-Type"])
        elif self.command == "DELETE":
            files.pop(key, None)
            return self.reply(204)
        elif key not in files:
            return self.reply(404)
        self.reply(200, ETag=f'"{hashlib.md5(files[key][0]).hexdigest()}"')

    def public(self, key: str) -> None:
        store = self.server.store
        if key not in store["files"]:
            return self.reply(404)
        body, kind = store["files"][key]
        if store["public_is_broken"] and key.endswith(".mp3"):
            body = body[:-100]
        cors = {"Access_Control_Allow_Origin": "*"} if self.headers.get("Origin") else {}
        wanted = self.headers.get("Range")
        if not wanted:
            return self.reply(200, body, Content_Type=kind, **cors)
        first, last = (int(number) for number in wanted.removeprefix("bytes=").split("-"))
        part = body[first : last + 1]
        self.reply(206, part, Content_Type=kind, Content_Range=f"bytes {first}-{first + len(part) - 1}/{len(body)}", **cors)


class Publishing(Folder):
    CHAPTERS = {"mot/a": "<p>Câu một.</p><p>Câu hai.</p>", "mot/b": "<p>Câu ba.</p>", "hai/c": "<p>Câu bốn.</p>"}

    def setUp(self) -> None:
        super().setUp()
        self.server = ThreadingHTTPServer(("127.0.0.1", 0), FakeCloudflare)
        self.store = self.server.store = {
            "files": {},
            "made": [],
            "requests": [],
            "trouble": [],
            "site": None,
            "public_is_broken": False,
        }
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.addCleanup(self.server.server_close)
        self.addCleanup(self.server.shutdown)
        here = f"http://127.0.0.1:{self.server.server_port}"
        env_file = self.folder / "env"
        env_file.write_text(f"# for tests\nCLOUDFLARE_ACCOUNT_ID=account\nCLOUDFLARE_API_TOKEN={FakeCloudflare.TOKEN}\n", encoding="utf-8")
        self.list_file = self.folder / "library-audio.json"
        self.env.update(
            AUDIOBOOK_API_URL=f"{here}/api",
            AUDIOBOOK_STORAGE_URL=f"{here}/s3",
            AUDIOBOOK_PUBLIC_URL=f"{here}/public",
            AUDIOBOOK_SITE_URL=here,
            AUDIOBOOK_ENV_FILE=str(env_file),
            AUDIOBOOK_LIST_FILE=str(self.list_file),
            AUDIOBOOK_FIRST_WAIT="0.01",
        )
        self.write_library(self.CHAPTERS)

    def publish(self, *args: str, expect: int = 0) -> str:
        return self.run_script("publish-audiobooks.py", *args, expect=expect)

    def listed(self) -> dict:
        return json.loads(self.list_file.read_text(encoding="utf-8")) if self.list_file.exists() else {}

    def test_from_setup_to_the_live_site(self) -> None:
        self.assertIn("Everything is ready", self.publish("setup"))
        made = list(self.store["made"])
        self.assertEqual(len(made), 2)
        self.publish("setup")
        self.assertEqual(self.store["made"], made, "setup made something twice")
        self.assertEqual(self.store["files"], {}, "the test file was left behind")

        # Not before the whole book is read.
        output = self.publish("publish", "mot", expect=1)
        self.assertIn("mot is not finished: 2 of its 2 chapters", output)
        self.assertEqual(self.store["files"], {})
        self.batch()

        # Lost connections and server errors on the way.
        self.store["trouble"] = [503, "drop", 429, "drop", 500]
        output = self.publish("publish", "mot")
        self.assertIn("mot is on the list now", output)
        self.assertEqual(self.store["trouble"], [])
        listed = self.listed()
        self.assertEqual({book: list(chapters) for book, chapters in listed.items()}, {"mot": ["a", "b"]})
        entry = listed["mot"]["a"]
        times = json.loads(self.store["files"][f"mot/a.{entry['file']}.json"][0])
        self.assertEqual([cue[2] for cue in times["cues"]], ["Câu một.", "Câu hai."])
        self.assertEqual(entry["seconds"], round(times["duration"]))
        self.assertEqual(self.store["files"][f"mot/a.{entry['file']}.mp3"][0], (self.audio / "mot" / "a.mp3").read_bytes())

        # Again: nothing is sent, nothing changes.
        self.store["requests"].clear()
        self.assertIn("Nothing to commit", self.publish("publish", "mot"))
        self.assertFalse([line for line in self.store["requests"] if line.startswith("PUT")])
        self.assertEqual(self.listed(), listed)

        self.publish("publish", "hai")
        self.assertEqual(sorted(self.listed()), ["hai", "mot"])
        output = self.publish("status")
        self.assertRegex(output, r"Published: 2\n")
        self.assertIn("Everything on the list can be played", self.publish("check"))

        # The site after a deploy, and before one.
        self.assertIn("answers 404", self.publish("check", "mot", "--site", expect=1))
        self.store["site"] = {"chapters": [{"slug": slug, "narration": audio} for slug, audio in listed["mot"].items()]}
        self.assertIn("offers it", self.publish("check", "mot", "--site"))
        self.store["site"]["chapters"][1].pop("narration")
        self.assertIn("does not offer the audio of 1 chapters yet, such as b", self.publish("check", "mot", "--site", expect=1))

        # A corrected chapter gets a new address, so that nobody keeps hearing the old one.
        self.write_library({**self.CHAPTERS, "mot/a": "<p>Câu một đã sửa.</p>"})
        self.assertIn("mot is not finished: 1 of its 2 chapters", self.publish("publish", "mot", expect=1))
        self.batch()
        self.assertIn("publish again: 1", self.publish("status"))
        self.publish("publish", "mot")
        self.assertNotEqual(self.listed()["mot"]["a"]["file"], entry["file"])
        self.assertEqual(self.listed()["mot"]["b"], listed["mot"]["b"])

        self.publish("unpublish", "mot")
        self.assertEqual(list(self.listed()), ["hai"])

    def test_a_book_that_cannot_be_played_is_not_listed(self) -> None:
        self.batch("--books", "mot")
        self.store["public_is_broken"] = True
        self.assertIn("is not what was uploaded", self.publish("publish", "mot", expect=1))
        self.assertEqual(self.listed(), {})
        self.store["public_is_broken"] = False
        self.store["trouble"] = ["drop"] * 100
        self.assertIn("Check the internet connection", self.publish("publish", "mot", expect=1))
        self.assertEqual(self.listed(), {})
        self.store["trouble"] = []
        self.assertIn("There is no such book", self.publish("publish", "ba", expect=1))
        self.publish("publish", "mot")
        self.assertEqual(list(self.listed()), ["mot"])


if __name__ == "__main__":
    text.use_utf8_output()
    unittest.main()

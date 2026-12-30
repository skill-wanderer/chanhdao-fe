"""Stands in for the real voice in tests/test_audiobooks.py: quick, and in trouble when asked.

A sentence with one of these words goes wrong the first time it is read:
"sập" ends the process, "treo" never comes back, "ngắn" is far too short.
"hỏng" goes wrong every time.
"""

import os
import time
from pathlib import Path

import numpy as np

FOLDER = Path(os.environ["FAKE_VOICE_FOLDER"])


def first_time(name: str) -> bool:
    try:
        (FOLDER / name).touch(exist_ok=False)
        return True
    except FileExistsError:
        return False


class Vieneu:
    sample_rate = 48000

    def __init__(self, **_options) -> None:
        if (FOLDER / "no-voice").exists():
            raise RuntimeError("the voice cannot be loaded")

    def infer(self, text: str, **_options):
        with open(FOLDER / "said.txt", "a", encoding="utf-8") as said:
            said.write(text + "\n")
        time.sleep(float(os.environ.get("FAKE_VOICE_SECONDS") or 0.01))
        if "sập" in text and first_time("crashed"):
            os._exit(3)
        if "treo" in text and first_time("hung"):
            time.sleep(600)
        if "hỏng" in text:
            raise RuntimeError("cannot read this")
        if "lặp" in text and len(text) >= 60:
            seconds = 24.0
        elif "ngắn" in text and first_time("short"):
            seconds = 0.01
        else:
            seconds = 0.3 * len(text.split())
        # Louder than an MP3 can hold, as the real voice sometimes is.
        return 1.2 * np.sin(np.arange(round(seconds * self.sample_rate)) / 30, dtype=np.float32)

#!/usr/bin/env python3
"""Render a 1280x720 Chánh Đạo styled demonstration audiobook MP4 + SRT from TTS audio."""

from __future__ import annotations

import argparse
import html
import json
import math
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
import soundfile as sf
from PIL import Image, ImageDraw, ImageFilter, ImageFont

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8")

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_BOOK = "khai-thi-va-phat-nguyen-vang-sanh"
DEFAULT_CHAPTER = "bai-1-khai-thi"
DEFAULT_OUTPUT_DIR = "audio-test"
DEFAULT_VOICE_LABEL = "Thiền Tâm Đức"
DEFAULT_FPS = 15
DEFAULT_AUDIO_BITRATE = "64k"

WIDTH = 1280
HEIGHT = 720

# Chánh Đạo DESIGN_SYSTEM.md palette
BG_TOP = (252, 248, 237)      # #FCF8ED
BG_BOTTOM = (245, 237, 214)   # #F5EDD6
CARD_BG = (255, 253, 247)     # #FFFDF7
GOLD = (212, 175, 55)         # #D4AF37
GOLD_DARK = (184, 134, 11)    # #B8860B
GOLD_LIGHT = (232, 197, 71)   # #E8C547
BORDER_SOFT = (212, 175, 55, 95)
TRACK_BG = (231, 220, 192)    # #E7DCC0
TEXT_PRIMARY = (62, 47, 27)   # #3E2F1B
TEXT_SECONDARY = (107, 91, 62) # #6B5B3E
TEXT_MUTED = (139, 123, 94)   # #8B7B5E
TEXT_LIGHT = (168, 150, 114)  # #A89672

FONT_DIR = Path("C:/Windows/Fonts")
FONT_SERIF_BOLD = FONT_DIR / "timesbd.ttf"
FONT_SERIF = FONT_DIR / "times.ttf"
FONT_SANS_BOLD = FONT_DIR / "segoeuib.ttf"
FONT_SANS = FONT_DIR / "segoeui.ttf"

BLOCK_TAGS = {"h1", "h2", "h3", "h4", "h5", "h6", "p", "li", "blockquote", "aside"}
HEADING_TAGS = {"h1", "h2", "h3", "h4", "h5", "h6"}
SKIP_TAGS = {"script", "style", "svg", "noscript"}


def clean_display_text(raw: str) -> str:
    text = html.unescape(raw)
    text = re.sub(r"\s+&\s+", " và ", text)
    text = text.replace("…", "...")
    text = re.sub(r",\s*\.\.\.\s*(?=[a-zà-ỹđ])", ", ", text)
    text = re.sub(r",\s*\.\.\.", ".", text)
    text = re.sub(r"\.\.\.", ".", text)
    text = re.sub(r"\s+", " ", text).strip()
    text = re.sub(r"\s+([,.;:?!])", r"\1", text)
    text = re.sub(r"\.{2,}", ".", text)
    text = re.sub(r":\.", ":", text)
    text = text.replace("“", '"').replace("”", '"')
    if text and text[-1] not in ".?!:":
        text += "."
    return text


class ChapterHTMLParser(HTMLParser):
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
        cleaned = clean_display_text(joined)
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
            cur = sp
    if cur:
        out.append(cur)
    return out


def split_long_block(text: str, max_chars: int = 300) -> list[str]:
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


def format_mmss(seconds: float) -> str:
    total = max(0, int(round(seconds)))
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


def recover_timestamps_from_wav(
    wav_path: Path,
    chapter_html: str,
    book_slug: str,
    chapter_slug: str,
    book_title: str,
    chapter_title: str,
    voice_label: str,
) -> dict:
    audio, sr = sf.read(str(wav_path), dtype="float32")
    if audio.ndim > 1:
        audio = audio.mean(axis=1)
    duration = len(audio) / sr

    # Exact-zero silence runs >= 0.30s match chunk boundaries inserted during TTS assembly
    is_zero = audio == 0.0
    min_len = int(0.30 * sr)
    diff = np.diff(is_zero.astype(np.int8), prepend=0, append=0)
    starts = np.where(diff == 1)[0]
    ends = np.where(diff == -1)[0]
    runs = [(int(s), int(e)) for s, e in zip(starts, ends) if (e - s) >= min_len]

    parser = ChapterHTMLParser()
    parser.feed(chapter_html)
    blocks = parser.get_blocks()

    chunk_entries: list[tuple[str, bool, str]] = []
    current_section = ""
    for text, is_heading in blocks:
        if is_heading:
            current_section = text
        for sub in split_long_block(text, max_chars=300):
            chunk_entries.append((sub, is_heading, current_section))

    if len(runs) != len(chunk_entries):
        raise RuntimeError(
            f"Timestamp recovery mismatch: found {len(runs)} zero-silence runs in WAV "
            f"but parsed {len(chunk_entries)} text chunks from HTML."
        )

    cues: list[dict] = []
    prev_end_sample = 0
    for idx, ((s_run, e_run), (text, is_heading, section)) in enumerate(zip(runs, chunk_entries), start=1):
        c_start = prev_end_sample / sr
        c_end = s_run / sr
        cues.append(
            {
                "index": idx,
                "start": round(c_start, 3),
                "end": round(c_end, 3),
                "text": text,
                "is_heading": is_heading,
                "section": section,
            }
        )
        prev_end_sample = e_run

    return {
        "book": book_slug,
        "chapter": chapter_slug,
        "bookTitle": book_title,
        "title": chapter_title,
        "voice": voice_label,
        "sample_rate": int(sr),
        "duration": round(duration, 3),
        "chunks": cues,
    }


def make_rounded_mask(size: tuple[int, int], radius: int) -> Image.Image:
    scale = 2
    hi = Image.new("L", (size[0] * scale, size[1] * scale), 0)
    d = ImageDraw.Draw(hi)
    d.rounded_rectangle((0, 0, size[0] * scale - 1, size[1] * scale - 1), radius=radius * scale, fill=255)
    return hi.resize(size, Image.Resampling.LANCZOS)


def wrap_text_px(text: str, font: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split()
    if not words:
        return []
    lines: list[str] = []
    cur = words[0]
    for w in words[1:]:
        cand = f"{cur} {w}"
        if font.getlength(cand) <= max_width:
            cur = cand
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines


def load_font(path: Path, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(path), size=size)


def create_base_canvas(
    book_data: dict,
    chapter_data: dict,
    cover_path: Path | None,
    logo_path: Path | None,
    voice_label: str,
) -> Image.Image:
    # Vertical warm parchment gradient (#FCF8ED -> #F5EDD6)
    y = np.linspace(0.0, 1.0, HEIGHT, dtype=np.float32)[:, None, None]
    top = np.array(BG_TOP, dtype=np.float32)[None, None, :]
    bot = np.array(BG_BOTTOM, dtype=np.float32)[None, None, :]
    grad = np.clip(top * (1.0 - y) + bot * y, 0, 255).astype(np.uint8)
    grad = np.broadcast_to(grad, (HEIGHT, WIDTH, 3)).copy()
    canvas = Image.fromarray(grad, mode="RGB").convert("RGBA")

    # Subtle outer inner-frame border
    frame_overlay = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    fd = ImageDraw.Draw(frame_overlay)
    fd.rounded_rectangle((18, 18, WIDTH - 19, HEIGHT - 19), radius=14, outline=(212, 175, 55, 110), width=1)
    # Soft decorative ambient glow at top-right
    canvas = Image.alpha_composite(canvas, frame_overlay)

    # Left column: book cover (320x480) at (64, 72)
    cover_x, cover_y, cover_w, cover_h = 64, 72, 320, 480
    # Warm sepia drop shadow
    shadow = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.rounded_rectangle(
        (cover_x + 4, cover_y + 10, cover_x + cover_w + 4, cover_y + cover_h + 10),
        radius=16,
        fill=(62, 47, 27, 68),
    )
    shadow = shadow.filter(ImageFilter.GaussianBlur(radius=14))
    canvas = Image.alpha_composite(canvas, shadow)

    if cover_path and cover_path.exists():
        cov = Image.open(cover_path).convert("RGB")
        # Fit cover cleanly preserving aspect ratio (crop center slightly if needed)
        target_ratio = cover_w / cover_h
        src_ratio = cov.width / cov.height
        if src_ratio > target_ratio:
            new_w = int(cov.height * target_ratio)
            left = (cov.width - new_w) // 2
            cov = cov.crop((left, 0, left + new_w, cov.height))
        elif src_ratio < target_ratio:
            new_h = int(cov.width / target_ratio)
            top_c = (cov.height - new_h) // 2
            cov = cov.crop((0, top_c, cov.width, top_c + new_h))
        cov = cov.resize((cover_w, cover_h), Image.Resampling.LANCZOS).convert("RGBA")
        mask = make_rounded_mask((cover_w, cover_h), 16)
        canvas.paste(cov, (cover_x, cover_y), mask)
    else:
        placeholder = Image.new("RGBA", (cover_w, cover_h), (240, 229, 198, 255))
        mask = make_rounded_mask((cover_w, cover_h), 16)
        canvas.paste(placeholder, (cover_x, cover_y), mask)

    border_ov = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    bd = ImageDraw.Draw(border_ov)
    bd.rounded_rectangle(
        (cover_x, cover_y, cover_x + cover_w - 1, cover_y + cover_h - 1),
        radius=16,
        outline=(212, 175, 55, 160),
        width=2,
    )
    canvas = Image.alpha_composite(canvas, border_ov)

    # Branding row below cover
    draw = ImageDraw.Draw(canvas)
    brand_y = 576
    text_x = cover_x
    if logo_path and logo_path.exists():
        lg = Image.open(logo_path).convert("RGBA").resize((40, 40), Image.Resampling.LANCZOS)
        lg_mask = make_rounded_mask((40, 40), 10)
        canvas.paste(lg, (cover_x, brand_y + 2), lg_mask)
        text_x = cover_x + 52

    f_brand = load_font(FONT_SANS_BOLD, 17)
    f_sub = load_font(FONT_SANS, 13)
    f_voice = load_font(FONT_SANS, 13)
    draw.text((text_x, brand_y), "Chánh Đạo", font=f_brand, fill=TEXT_PRIMARY)
    draw.text((text_x, brand_y + 22), "chanhdao.vn · Sách nói Phật học", font=f_sub, fill=TEXT_MUTED)
    draw.text((cover_x, brand_y + 54), f"Giọng đọc AI: {voice_label}", font=f_voice, fill=TEXT_LIGHT)

    # Right column header
    rx = 436
    rw = 1216 - rx  # 780 px
    ch_index = int(chapter_data.get("index", 0)) + 1
    ch_total = int(chapter_data.get("total", 1))
    eyebrow = f"THƯ VIỆN PHẬT HỌC  ·  CHƯƠNG {ch_index} / {ch_total}"
    draw.text((rx, 72), eyebrow, font=load_font(FONT_SANS_BOLD, 14), fill=GOLD_DARK)

    book_title = book_data.get("title") or chapter_data.get("bookTitle") or ""
    title_size = 33
    while title_size >= 24:
        f_title = load_font(FONT_SERIF_BOLD, title_size)
        t_lines = wrap_text_px(book_title, f_title, rw)
        if len(t_lines) <= 2:
            break
        title_size -= 2
    ty = 100
    for line in t_lines[:2]:
        draw.text((rx, ty), line, font=f_title, fill=TEXT_PRIMARY)
        ty += int(title_size * 1.2)

    author = book_data.get("author", "")
    ch_title = chapter_data.get("title", "")
    meta_parts = [p for p in [author, ch_title] if p]
    meta_line = "  ·  ".join(meta_parts)
    draw.text((rx, min(ty + 6, 152)), meta_line, font=load_font(FONT_SANS, 17), fill=TEXT_SECONDARY)

    # Gold divider line
    draw.rectangle((rx, 188, 1216, 190), fill=GOLD)

    # Reading card shadow + background (x=436..1216, y=210..548)
    card_rect = (436, 210, 1216, 548)
    c_shadow = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    csd = ImageDraw.Draw(c_shadow)
    csd.rounded_rectangle(
        (card_rect[0], card_rect[1] + 5, card_rect[2], card_rect[3] + 5),
        radius=16,
        fill=(62, 47, 27, 24),
    )
    c_shadow = c_shadow.filter(ImageFilter.GaussianBlur(radius=10))
    canvas = Image.alpha_composite(canvas, c_shadow)

    card_ov = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    cd = ImageDraw.Draw(card_ov)
    cd.rounded_rectangle(card_rect, radius=16, fill=(*CARD_BG, 255), outline=(212, 175, 55, 115), width=2)
    # Left gold accent bar inside card
    cd.rounded_rectangle((436 + 18, 210 + 26, 436 + 22, 548 - 26), radius=2, fill=(*GOLD, 165))
    canvas = Image.alpha_composite(canvas, card_ov)

    return canvas.convert("RGB")


def render_card_image(
    base_canvas: Image.Image,
    text: str,
    is_heading: bool,
    section: str,
) -> Image.Image:
    card_x0, card_y0, card_x1, card_y1 = 436, 210, 1216, 548
    img = base_canvas.crop((card_x0, card_y0, card_x1, card_y1)).copy()
    draw = ImageDraw.Draw(img)

    card_w = card_x1 - card_x0
    card_h = card_y1 - card_y0
    pad_left = 44
    pad_right = 38
    max_text_w = card_w - pad_left - pad_right

    top_bound = 28
    # Draw subtle section eyebrow when inside a body chunk under a heading
    if not is_heading and section:
        f_sec = load_font(FONT_SANS_BOLD, 14)
        sec_clean = section.rstrip(".:")
        sec_lines = wrap_text_px(sec_clean, f_sec, max_text_w)
        if sec_lines:
            label = sec_lines[0]
            if len(sec_lines) > 1:
                while len(label) > 10 and f_sec.getlength(label + "…") > max_text_w:
                    label = label[:-1].rstrip()
                label += "…"
            draw.text((pad_left, 26), label, font=f_sec, fill=GOLD_DARK)
            top_bound = 56
    elif is_heading:
        draw.text((pad_left, 26), "MỤC", font=load_font(FONT_SANS_BOLD, 13), fill=GOLD_DARK)
        top_bound = 54

    bottom_bound = card_h - 26
    avail_h = bottom_bound - top_bound

    font_path = FONT_SERIF_BOLD if is_heading else FONT_SANS
    text_color = TEXT_PRIMARY
    size_candidates = [32, 29, 26, 23, 20] if is_heading else [30, 27, 24, 22, 20, 18]

    chosen_font = load_font(font_path, size_candidates[-1])
    chosen_lines = wrap_text_px(text, chosen_font, max_text_w)
    chosen_line_h = int(size_candidates[-1] * 1.42)

    for sz in size_candidates:
        f = load_font(font_path, sz)
        lines = wrap_text_px(text, f, max_text_w)
        lh = int(round(sz * (1.35 if is_heading else 1.45)))
        total_h = len(lines) * lh - (lh - sz)
        if total_h <= avail_h:
            chosen_font = f
            chosen_lines = lines
            chosen_line_h = lh
            break

    total_text_h = len(chosen_lines) * chosen_line_h - (chosen_line_h - chosen_font.size)
    y = top_bound + max(0, (avail_h - total_text_h) // 2)
    for line in chosen_lines:
        draw.text((pad_left, y), line, font=chosen_font, fill=text_color)
        y += chosen_line_h

    return img


def compute_visualizer_levels(
    audio_path: Path,
    fps: int,
    total_frames: int,
    num_bars: int = 48,
) -> np.ndarray:
    """Compute calm, temporally smoothed visualizer bar heights (0..1) per frame."""
    audio, sr = sf.read(str(audio_path), dtype="float32")
    if audio.ndim > 1:
        audio = audio.mean(axis=1)

    samples_per_frame = max(1, int(round(sr / fps)))
    levels = np.zeros((total_frames, num_bars), dtype=np.float32)

    # Precompute RMS per frame window with a gentle look-around
    win_half = samples_per_frame
    rms_all = np.zeros(total_frames, dtype=np.float32)
    for f in range(total_frames):
        center = int(round(f * sr / fps))
        s = max(0, center - win_half)
        e = min(len(audio), center + win_half)
        if e > s:
            seg = audio[s:e]
            rms_all[f] = float(np.sqrt(np.mean(seg * seg)))

    ref = float(np.percentile(rms_all[rms_all > 1e-4], 90)) if np.any(rms_all > 1e-4) else 0.12
    ref = max(ref, 0.04)

    # Split audio slice across subtle pseudo-frequency bands via FFT magnitudes for organic wave shape
    prev = np.zeros(num_bars, dtype=np.float32)
    # Log-spaced FFT bin boundaries targeting speech band (120 Hz - 4200 Hz)
    fft_size = 2048
    freqs = np.fft.rfftfreq(fft_size, d=1.0 / sr)
    edges = np.geomspace(120.0, 4200.0, num_bars + 1)
    bin_ranges: list[tuple[int, int]] = []
    for b in range(num_bars):
        lo = int(np.searchsorted(freqs, edges[b]))
        hi = int(np.searchsorted(freqs, edges[b + 1]))
        if hi <= lo:
            hi = lo + 1
        bin_ranges.append((lo, min(hi, len(freqs))))

    hann = np.hanning(fft_size).astype(np.float32)
    # Center bell envelope so edges stay calmer and center gently breathes
    pos = np.linspace(-1.0, 1.0, num_bars, dtype=np.float32)
    envelope = (0.48 + 0.52 * np.exp(-1.9 * pos * pos)).astype(np.float32)

    for f in range(total_frames):
        center = int(round(f * sr / fps))
        s = center - fft_size // 2
        e = s + fft_size
        if s < 0 or e > len(audio):
            frame_buf = np.zeros(fft_size, dtype=np.float32)
            src_s = max(0, s)
            src_e = min(len(audio), e)
            if src_e > src_s:
                frame_buf[src_s - s : src_e - s] = audio[src_s:src_e]
        else:
            frame_buf = audio[s:e]

        spec = np.abs(np.fft.rfft(frame_buf * hann))
        raw = np.zeros(num_bars, dtype=np.float32)
        for b, (lo, hi) in enumerate(bin_ranges):
            raw[b] = float(np.mean(spec[lo:hi]))

        # Normalize using overall speech energy so pauses fall smoothly to baseline
        energy = float(np.power(min(1.0, rms_all[f] / ref), 0.72))
        if np.max(raw) > 1e-6:
            raw = raw / np.max(raw)
        target = np.clip(np.power(np.clip(raw, 0.0, 1.0), 0.55) * 0.8 + 0.2, 0.0, 1.0) * energy * envelope

        # Calm smoothing: quicker gentle rise, slower meditative decay
        alpha = np.where(target > prev, 0.5, 0.25).astype(np.float32)
        prev = prev * (1.0 - alpha) + target * alpha
        levels[f] = prev

    return levels


def draw_bottom_strip(
    strip: Image.Image,
    bar_levels: np.ndarray,
    progress: float,
    elapsed_s: float,
    total_s: float,
    font_timer: ImageFont.FreeTypeFont,
) -> None:
    d = ImageDraw.Draw(strip)
    w = strip.width  # 780

    # 1. Subtle gold audio visualizer bars (y=4..48)
    num_bars = len(bar_levels)
    gap = 6
    bar_w = max(4, (w - gap * (num_bars - 1)) // num_bars)
    total_bars_w = num_bars * bar_w + (num_bars - 1) * gap
    start_x = (w - total_bars_w) // 2
    center_y = 26
    max_half_h = 22

    for i, lv in enumerate(bar_levels):
        half_h = max(2, int(round(2 + float(lv) * (max_half_h - 2))))
        x0 = start_x + i * (bar_w + gap)
        x1 = x0 + bar_w
        y0 = center_y - half_h
        y1 = center_y + half_h
        # Slight color shift toward deeper bronze on louder peaks
        t = min(1.0, float(lv))
        col = (
            int(GOLD[0] * (1 - 0.35 * t) + GOLD_DARK[0] * (0.35 * t)),
            int(GOLD[1] * (1 - 0.35 * t) + GOLD_DARK[1] * (0.35 * t)),
            int(GOLD[2] * (1 - 0.35 * t) + GOLD_DARK[2] * (0.35 * t)),
        )
        d.rounded_rectangle((x0, y0, x1, y1), radius=bar_w // 2, fill=col)

    # 2. Progress bar (y=60..66)
    pb_y0, pb_y1 = 60, 66
    d.rounded_rectangle((0, pb_y0, w, pb_y1), radius=3, fill=TRACK_BG)
    fill_w = max(6, int(round(w * max(0.0, min(1.0, progress)))))
    d.rounded_rectangle((0, pb_y0, fill_w, pb_y1), radius=3, fill=GOLD)
    knob_x = max(7, min(w - 7, fill_w))
    d.ellipse((knob_x - 6, pb_y0 - 3, knob_x + 6, pb_y1 + 3), fill=GOLD_DARK)

    # 3. Live elapsed / total timestamp row (y=75)
    left_txt = format_mmss(elapsed_s)
    right_txt = format_mmss(total_s)
    d.text((0, 75), left_txt, font=font_timer, fill=TEXT_MUTED)
    rw = font_timer.getlength(right_txt)
    d.text((w - rw, 75), right_txt, font=font_timer, fill=TEXT_MUTED)


def main() -> int:
    parser = argparse.ArgumentParser(description="Render a Chánh Đạo styled audiobook MP4 + SRT.")
    parser.add_argument("--book", default=DEFAULT_BOOK)
    parser.add_argument("--chapter", default=DEFAULT_CHAPTER)
    parser.add_argument("--output-dir", default=DEFAULT_OUTPUT_DIR)
    parser.add_argument("--voice-label", default=DEFAULT_VOICE_LABEL)
    parser.add_argument("--fps", type=int, default=DEFAULT_FPS)
    parser.add_argument("--audio-bitrate", default=DEFAULT_AUDIO_BITRATE)
    parser.add_argument("--preview-only", action="store_true", help="Render only a single preview PNG frame")
    args = parser.parse_args()

    out_dir = Path(args.output_dir)
    if not out_dir.is_absolute():
        out_dir = REPO_ROOT / out_dir
    out_dir.mkdir(parents=True, exist_ok=True)

    stem = f"{args.book}__{args.chapter}"
    book_json_path = REPO_ROOT / ".output" / "public" / "_library" / "books" / f"{args.book}.json"
    chapter_json_path = REPO_ROOT / ".output" / "public" / "_library" / "books" / args.book / f"{args.chapter}.json"
    wav_path = out_dir / f"{stem}.wav"
    mp3_path = out_dir / f"{stem}.mp3"
    ts_path = out_dir / f"{stem}.timestamps.json"
    srt_path = out_dir / f"{stem}.srt"
    mp4_path = out_dir / f"{stem}.mp4"

    if not chapter_json_path.exists():
        print(f"ERROR: Chapter JSON not found: {chapter_json_path}", file=sys.stderr)
        return 1

    book_data = json.loads(book_json_path.read_text(encoding="utf-8")) if book_json_path.exists() else {}
    chapter_data = json.loads(chapter_json_path.read_text(encoding="utf-8"))

    audio_in = wav_path if wav_path.exists() else mp3_path
    if not audio_in.exists():
        print(f"ERROR: Neither {wav_path} nor {mp3_path} exists.", file=sys.stderr)
        return 1

    # Load or recover exact timestamps
    if ts_path.exists():
        ts_payload = json.loads(ts_path.read_text(encoding="utf-8"))
        print(f"Loaded timestamps from {ts_path}")
    else:
        if not wav_path.exists():
            print("ERROR: timestamps.json missing and WAV not available for exact recovery.", file=sys.stderr)
            return 1
        print(f"Recovering exact chunk timestamps from {wav_path}...")
        ts_payload = recover_timestamps_from_wav(
            wav_path=wav_path,
            chapter_html=chapter_data.get("html", ""),
            book_slug=args.book,
            chapter_slug=args.chapter,
            book_title=book_data.get("title") or chapter_data.get("bookTitle") or args.book,
            chapter_title=chapter_data.get("title") or args.chapter,
            voice_label=args.voice_label,
        )
        ts_path.write_text(json.dumps(ts_payload, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"Saved {ts_path} ({len(ts_payload['chunks'])} cues)")

    cues = ts_payload["chunks"]
    duration = float(ts_payload["duration"])
    write_srt(cues, srt_path)
    print(f"Wrote SRT subtitles: {srt_path} ({len(cues)} cues, {format_mmss(duration)})")

    # Resolve cover + logo
    cover_path: Path | None = None
    if book_data.get("cover"):
        cand = REPO_ROOT / "public" / book_data["cover"].lstrip("/")
        if cand.exists():
            cover_path = cand
    if cover_path is None:
        cand_webp = REPO_ROOT / ".output" / "public" / "_library" / "covers" / f"{args.book}.webp"
        if cand_webp.exists():
            cover_path = cand_webp
    logo_cand = REPO_ROOT / "public" / "logo.png"
    logo_path = logo_cand if logo_cand.exists() else None

    # Render base canvas & pre-render each chunk's reading card
    t0 = time.perf_counter()
    base_canvas = create_base_canvas(book_data, chapter_data, cover_path, logo_path, args.voice_label)
    card_cache: list[Image.Image] = []
    for cue in cues:
        card_cache.append(
            render_card_image(
                base_canvas=base_canvas,
                text=cue["text"],
                is_heading=bool(cue.get("is_heading", False)),
                section=cue.get("section", ""),
            )
        )

    # Bottom strip background crop (x=436..1216, y=568..668)
    strip_box = (436, 568, 1216, 668)
    strip_bg = base_canvas.crop(strip_box).copy()
    card_pos = (436, 210)
    font_timer = load_font(FONT_SANS, 14)

    fps = int(args.fps)
    total_frames = max(1, int(math.ceil(duration * fps)))
    print(f"Computing smoothed audio visualizer for {total_frames} frames @ {fps} fps...")
    bar_levels = compute_visualizer_levels(audio_in, fps=fps, total_frames=total_frames, num_bars=48)

    if args.preview_only:
        preview_t = min(20.0, duration * 0.25)
        pf = min(total_frames - 1, int(round(preview_t * fps)))
        cue_idx = 0
        for i, c in enumerate(cues):
            if preview_t >= c["start"]:
                cue_idx = i
        frame = base_canvas.copy()
        frame.paste(card_cache[cue_idx], card_pos)
        strip = strip_bg.copy()
        draw_bottom_strip(strip, bar_levels[pf], preview_t / duration, preview_t, duration, font_timer)
        frame.paste(strip, (strip_box[0], strip_box[1]))
        preview_path = out_dir / f"{stem}_preview.png"
        frame.save(preview_path)
        print(f"Saved preview PNG: {preview_path}")
        return 0

    ffmpeg_bin = find_ffmpeg()
    if not ffmpeg_bin:
        print("ERROR: ffmpeg not found.", file=sys.stderr)
        return 1

    stderr_fd, stderr_log_name = tempfile.mkstemp(prefix="ffmpeg_err_", suffix=".log")
    os.close(stderr_fd)
    stderr_log = Path(stderr_log_name)

    cmd = [
        ffmpeg_bin,
        "-y",
        "-loglevel",
        "error",
        "-f",
        "rawvideo",
        "-vcodec",
        "rawvideo",
        "-pix_fmt",
        "rgb24",
        "-s",
        f"{WIDTH}x{HEIGHT}",
        "-r",
        str(fps),
        "-i",
        "pipe:0",
        "-i",
        str(audio_in),
        "-map",
        "0:v:0",
        "-map",
        "1:a:0",
        "-c:v",
        "libx264",
        "-preset",
        "fast",
        "-crf",
        "22",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        args.audio_bitrate,
        "-ac",
        "1",
        "-movflags",
        "+faststart",
        "-shortest",
        str(mp4_path),
    ]

    print(f"Rendering MP4 -> {mp4_path} ({WIDTH}x{HEIGHT}, {fps} fps, {total_frames} frames)...")
    frame = base_canvas.copy()
    last_cue_idx = -1
    cue_idx = 0
    next_pct = 10

    with stderr_log.open("wb") as err_f:
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=err_f)
        assert proc.stdin is not None
        try:
            for f in range(total_frames):
                t = f / fps
                while cue_idx + 1 < len(cues) and t >= cues[cue_idx + 1]["start"]:
                    cue_idx += 1

                if cue_idx != last_cue_idx:
                    frame.paste(card_cache[cue_idx], card_pos)
                    last_cue_idx = cue_idx

                strip = strip_bg.copy()
                draw_bottom_strip(
                    strip=strip,
                    bar_levels=bar_levels[f],
                    progress=t / duration if duration > 0 else 0.0,
                    elapsed_s=min(t, duration),
                    total_s=duration,
                    font_timer=font_timer,
                )
                frame.paste(strip, (strip_box[0], strip_box[1]))
                proc.stdin.write(frame.tobytes())

                pct = int(((f + 1) * 100) / total_frames)
                if pct >= next_pct:
                    print(f"  Progress: {pct:3d}% ({f + 1}/{total_frames} frames, {time.perf_counter() - t0:.1f}s)")
                    next_pct += 10
        finally:
            proc.stdin.close()
        ret = proc.wait()

    if ret != 0:
        err_text = stderr_log.read_text(encoding="utf-8", errors="replace")
        stderr_log.unlink(missing_ok=True)
        print(f"ERROR: ffmpeg exited with {ret}:\n{err_text}", file=sys.stderr)
        return ret

    stderr_log.unlink(missing_ok=True)
    elapsed = time.perf_counter() - t0
    mp4_mb = mp4_path.stat().st_size / (1024 * 1024)
    print("-" * 60)
    print("VIDEO RENDER COMPLETE")
    print(f"  MP4 file:    {mp4_path} ({mp4_mb:.2f} MB)")
    print(f"  SRT file:    {srt_path}")
    print(f"  Timestamps:  {ts_path}")
    print(f"  Resolution:  {WIDTH}x{HEIGHT} @ {fps} fps")
    print(f"  Duration:    {format_mmss(duration)} ({duration:.1f}s)")
    print(f"  Render time: {elapsed:.1f}s ({elapsed / duration:.2f}x real-time)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

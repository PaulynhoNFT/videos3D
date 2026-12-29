#!/usr/bin/env python3
"""
Build Episode 1 v2 (Strict Block Level 2, white blue-eyed Milo, Option C, NO HUD)
Voice-first assembly driven by Muse's official narration MP3 + tightened Whisper timings.

Upgrades vs v1:
  - Uses 9 strict Block Level 2 keyframes (episode-01-redo/scenes-v2-block2/v2_s01_hook.jpg ... v2_s09_closing_question.jpg)
    mapping 1:1 to every Option C beat (incl. yellow blocky bus & Mr. Brooks boss beat!)
  - Bigger, punchier muted-readable karaoke captions: Fontsize=74, Outline=6, Shadow=2, max 2-3 words / <=18 chars, MarginV=225
  - Generous framing margins so Milo's phone & sculpted curls never clip at edges
  - ZERO HUD, ZERO drawbox, ZERO drawtext, ZERO counters/overlays anywhere (Rule 15)
  - Loudness normalized (loudnorm I=-14:TP=-1.5:LRA=11), 1080x1920 30fps H.264 + AAC +faststart
"""

from __future__ import annotations

import array
import json
import re
import subprocess
import time
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
EP_DIR = ROOT / "episode-01-redo"
SCENES_DIR = EP_DIR / "scenes-v2-block2"
AUDIO_DIR = EP_DIR / "audio"
EDIT_DIR = EP_DIR / "edit"
FRAMES_DIR = EP_DIR / "frames"
FRAMES_DIR.mkdir(parents=True, exist_ok=True)
TMP_DIR = EDIT_DIR / "_tmp_v2_shots"

TIMINGS_JSON = AUDIO_DIR / "milo-ep01-muse-word-timings.json"
TRIMMED_WAV = AUDIO_DIR / "milo-ep01-muse-trimmed.wav"
TIGHT_WAV = AUDIO_DIR / "milo-ep01-muse-tight.wav"
ASS_PATH = EDIT_DIR / "subs-ep01-v2-block2.ass"
OUT_MP4 = EP_DIR / "what-if-phone-battery-life-bar-ep01-v2-block2.mp4"

TARGET_MAX_PAUSE_S = 0.22
DETECT_SIL_THRESH_DB = -35.0
DETECT_SIL_MIN_S = 0.24
FPS = 30
W, H = 1080, 1920


def load_pcm(path: Path) -> tuple[list[int], int]:
    with wave.open(str(path), "rb") as w:
        sr = w.getframerate()
        frames = w.readframes(w.getnframes())
    a = array.array("h")
    a.frombytes(frames)
    return list(a), sr


def save_pcm(path: Path, samples: list[int], sr: int) -> None:
    a = array.array("h", samples)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(a.tobytes())


def tighten_pauses_and_remap_words(src_wav: Path, aligned_words: list[dict]) -> tuple[float, list[dict]]:
    proc = subprocess.run(
        ["ffmpeg", "-i", str(src_wav), "-af", f"silencedetect=noise={DETECT_SIL_THRESH_DB}dB:d={DETECT_SIL_MIN_S}", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    starts = [float(x) for x in re.findall(r"silence_start:\s*([0-9.]+)", proc.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end:\s*([0-9.]+)", proc.stderr)]
    samples, sr = load_pcm(src_wav)
    total_s = len(samples) / sr

    cuts: list[tuple[float, float]] = []
    for s, e in zip(starts, ends):
        if s <= 0.05 or e >= total_s - 0.15:
            continue
        if (e - s) > TARGET_MAX_PAUSE_S + 0.02:
            half = TARGET_MAX_PAUSE_S / 2.0
            if (e - half) > (s + half):
                cuts.append((s + half, e - half))

    out_samples: list[int] = []
    cursor = 0
    for cs, ce in cuts:
        out_samples.extend(samples[cursor:int(round(cs * sr))])
        cursor = int(round(ce * sr))
    out_samples.extend(samples[cursor:])
    save_pcm(TIGHT_WAV, out_samples, sr)
    new_dur = len(out_samples) / sr

    def remap(t: float) -> float:
        removed = 0.0
        for cs, ce in cuts:
            if t <= cs:
                break
            elif t >= ce:
                removed += (ce - cs)
            else:
                removed += (t - cs)
                break
        return max(0.0, min(new_dur, t - removed))

    remapped = [{"word": w["word"], "start": round(remap(w["start"]), 3), "end": round(max(remap(w["start"]) + 0.04, remap(w["end"])), 3)} for w in aligned_words]
    return new_dur, remapped


def ts_ass(t: float) -> str:
    t = max(0.0, t)
    return f"{int(t // 3600)}:{int((t % 3600) // 60):02d}:{t % 60:05.2f}"


def build_ass_karaoke_74pt(words: list[dict], total_dur: float) -> None:
    """Bigger, punchier muted-readable karaoke captions: 74pt Bold, max 2-3 words / <=18 chars per group."""
    groups: list[list[dict]] = []
    cur: list[dict] = []
    for w in words:
        next_len = sum(len(x["word"]) + 1 for x in cur) + len(w["word"])
        if cur and (len(cur) >= 3 or next_len > 18):
            groups.append(cur)
            cur = []
        cur.append(w)
        end_punct = w["word"][-1] in ".?!,"
        if (end_punct and len(cur) >= 2) or w["word"][-1] in ".?!":
            groups.append(cur)
            cur = []
    if cur:
        groups.append(cur)

    header = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,DejaVu Sans,74,&H0000FFFF,&H00FFFFFF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,6,2,2,50,50,225,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    lines = [header]
    for g_idx, g in enumerate(groups):
        g_start = g[0]["start"]
        next_start = groups[g_idx + 1][0]["start"] if g_idx + 1 < len(groups) else total_dur
        g_end = min(next_start, max(g[-1]["end"] + 0.08, g_start + 0.40))
        if g_end <= g_start:
            g_end = g_start + 0.25
        parts = []
        cursor = g_start
        for k_i, w in enumerate(g):
            w_end = max(w["end"], g_end) if k_i == len(g) - 1 else w["end"]
            dur_cs = max(6, int(round((w_end - cursor) * 100)))
            cursor = w_end
            safe = w["word"].replace("{", "(").replace("}", ")")
            parts.append(f"{{\\kf{dur_cs}}}{safe}")
        lines.append(f"Dialogue: 0,{ts_ass(g_start)},{ts_ass(g_end)},Default,,0,0,0,,{' '.join(parts)}\n")
    ASS_PATH.write_text("".join(lines), encoding="utf-8")


def find_phrase_start(words: list[dict], phrase_prefix: str, fallback: float) -> float:
    toks = [re.sub(r"[^a-z0-9]", "", t.lower()) for t in phrase_prefix.split()]
    n = len(toks)
    for i in range(len(words) - n + 1):
        if [re.sub(r"[^a-z0-9]", "", words[i + k]["word"].lower()) for k in range(n)] == toks:
            return words[i]["start"]
    return fallback


def render_subshot(idx: int, img_path: Path, dur_s: float, mode: str, z0: float, z1: float, y_bias: float, vignette: bool = False) -> Path:
    n_frames = max(6, int(round(dur_s * FPS)))
    out_mp4 = TMP_DIR / f"shot_{idx:02d}.mp4"
    dz = (z1 - z0) / max(1, n_frames - 1)
    z_expr = f"max(1.0,{z0:.4f}+{dz:.6f}*on)"
    if mode == "shake":
        x_expr = "iw/2-(iw/zoom/2)+sin(on*1.9)*14"
        y_expr = f"(ih-ih/zoom)*{y_bias:.3f}+cos(on*2.3)*12"
    elif mode == "pan_right":
        x_expr = f"(iw-iw/zoom)*(0.35+0.30*(on/{max(1, n_frames - 1)}))"
        y_expr = f"(ih-ih/zoom)*{y_bias:.3f}"
    elif mode == "pan_left":
        x_expr = f"(iw-iw/zoom)*(0.65-0.30*(on/{max(1, n_frames - 1)}))"
        y_expr = f"(ih-ih/zoom)*{y_bias:.3f}"
    else:
        x_expr = "iw/2-(iw/zoom/2)"
        y_expr = f"(ih-ih/zoom)*{y_bias:.3f}"

    vf = (
        f"scale=2160:3840:force_original_aspect_ratio=increase,crop=2160:3840,"
        f"zoompan=z='{z_expr}':x='{x_expr}':y='{y_expr}':d={n_frames}:s={W}x{H}:fps={FPS},"
        f"setsar=1"
    )
    if vignette:
        vf += ",vignette=PI/3.1"
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-loop", "1", "-i", str(img_path), "-vf", vf,
         "-frames:v", str(n_frames), "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", str(out_mp4)],
        check=True,
    )
    return out_mp4


def main() -> None:
    TMP_DIR.mkdir(parents=True, exist_ok=True)
    required = [
        "v2_s01_hook.jpg", "v2_s02_messages_97.jpg", "v2_s03_bus_82.jpg",
        "v2_s04_boss_60.jpg", "v2_s05_lunch_35.jpg", "v2_s06_charger_corner.jpg",
        "v2_s07_panic_20_10.jpg", "v2_s08_airplane_mode.jpg", "v2_s09_closing_question.jpg",
    ]
    missing = [r for r in required if not (SCENES_DIR / r).exists()]
    if missing:
        raise FileNotFoundError(f"Missing Gate-11-approved Block Level 2 scenes in {SCENES_DIR}: {missing}")

    t0 = time.time()
    data = json.loads(TIMINGS_JSON.read_text(encoding="utf-8"))
    new_dur, words = tighten_pauses_and_remap_words(TRIMMED_WAV, data["aligned_words"])
    wpm = len(words) / (new_dur / 60.0)
    build_ass_karaoke_74pt(words, new_dur)

    # 1:1 Option C mapping (generous safe zoom caps so phone & sculpted curls never clip)
    t_checked = find_phrase_start(words, "Then I checked", 5.3)
    t_bus = find_phrase_start(words, "I ran for", 8.2)
    t_work = find_phrase_start(words, "At work", 11.7)
    t_lunch = find_phrase_start(words, "By lunch", 16.3)
    t_charger = find_phrase_start(words, "I found a charger", 20.8)
    t_20 = find_phrase_start(words, "Twenty percent", 26.6)
    t_10 = find_phrase_start(words, "Ten percent", 29.0)
    t_airplane = find_phrase_start(words, "Then I remembered", 32.4)
    t_tomorrow = find_phrase_start(words, "But tomorrow morning", 40.8)

    beats = [
        (0.0,        t_checked,  "v2_s01_hook.jpg",             "push",      1.00, 1.14, 0.14, False),
        (t_checked,  t_bus,      "v2_s02_messages_97.jpg",      "push",      1.02, 1.18, 0.14, False),
        (t_bus,      t_work,     "v2_s03_bus_82.jpg",           "pan_left",  1.00, 1.14, 0.18, False),
        (t_work,     t_lunch,    "v2_s04_boss_60.jpg",          "push",      1.00, 1.16, 0.16, False),
        (t_lunch,    t_charger,  "v2_s05_lunch_35.jpg",         "pan_right", 1.00, 1.14, 0.18, False),
        (t_charger,  t_20,       "v2_s06_charger_corner.jpg",   "push",      1.00, 1.18, 0.20, False),
        (t_20,       t_10,       "v2_s07_panic_20_10.jpg",      "shake",     1.06, 1.22, 0.14, False),
        (t_10,       t_airplane, "v2_s07_panic_20_10.jpg",      "shake",     1.12, 1.26, 0.14, True),
        (t_airplane, t_tomorrow, "v2_s08_airplane_mode.jpg",    "push",      1.00, 1.16, 0.14, False),
        (t_tomorrow, new_dur,    "v2_s09_closing_question.jpg", "push",      1.02, 1.18, 0.12, False),
    ]

    subshots = []
    for s, e, img, mode, z0, z1, yb, vig in beats:
        dur = e - s
        parts = max(2, int(round(dur / 1.5))) if dur > 2.1 else 1
        for p in range(parts):
            ps = s + dur * (p / parts)
            pe = s + dur * ((p + 1) / parts)
            subshots.append((ps, pe, img, mode, z0 + (0.10 if p % 2 == 1 else 0.0), min(1.28, z1 + (0.06 if p % 2 == 1 else 0.0)), yb, vig))

    shot_paths = [render_subshot(i, SCENES_DIR / img, e - s, mode, z0, z1, yb, vig) for i, (s, e, img, mode, z0, z1, yb, vig) in enumerate(subshots)]
    concat_txt = TMP_DIR / "concat.txt"
    concat_txt.write_text("".join(f"file '{p.resolve()}'\n" for p in shot_paths), encoding="utf-8")

    ass_esc = str(ASS_PATH).replace("\\", "/").replace(":", "\\:")
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(concat_txt),
         "-i", str(TIGHT_WAV), "-vf", f"ass={ass_esc}", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
         "-shortest", "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
         "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-movflags", "+faststart", str(OUT_MP4)],
        check=True,
    )
    for p in shot_paths:
        p.unlink(missing_ok=True)
    concat_txt.unlink(missing_ok=True)
    TMP_DIR.rmdir()

    probe = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(OUT_MP4)], text=True))
    f_dur = float(probe["format"]["duration"])
    f_mb = int(probe["format"]["size"]) / (1024 * 1024)
    sample_ts = [round(f_dur * (i + 0.35) / 12, 2) for i in range(12)]
    tmp_f = []
    for k, t_s in enumerate(sample_ts):
        fp = FRAMES_DIR / f"_v2_cs_{k:02d}.jpg"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", str(t_s), "-i", str(OUT_MP4), "-frames:v", "1", "-vf", "scale=360:640", str(fp)], check=True)
        tmp_f.append(fp)
    in_args = [x for fp in tmp_f for x in ("-i", str(fp))]
    cs_path = FRAMES_DIR / "final-contact-sheet-v2-block2.jpg"
    subprocess.run(["ffmpeg", "-y", "-v", "error", *in_args, "-filter_complex", "xstack=inputs=12:layout=0_0|w0_0|w0+w1_0|w0+w1+w2_0|0_h0|w0_h0|w0+w1_h0|w0+w1+w2_h0|0_h0+h4|w0_h0+h4|w0+w1_h0+h4|w0+w1+w2_h0+h4", str(cs_path)], check=True)
    for fp in tmp_f:
        fp.unlink(missing_ok=True)

    metrics = {
        "video_path": "episode-01-redo/what-if-phone-battery-life-bar-ep01-v2-block2.mp4",
        "duration_s": round(f_dur, 3), "size_mb": round(f_mb, 2),
        "subshot_count": len(subshots), "avg_cut_interval_s": round(new_dur / len(subshots), 2),
        "words": len(words), "wpm": round(wpm, 1), "caption_fontsize": 74,
        "render_seconds": round(time.time() - t0, 1), "contact_sheet_timestamps": sample_ts,
    }
    (EDIT_DIR / "ep01-v2-block2-metrics.json").write_text(json.dumps(metrics, indent=2), encoding="utf-8")
    print("V2 RENDER COMPLETE:", json.dumps(metrics, indent=2))


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""
Build Episode 1 (Option C, white blue-eyed Milo, Block Level 2, NO HUD)
Voice-first assembly driven by Muse's official narration MP3 + Whisper word timings.

Features:
  - Leading silence trimmed -> voice starts at 0.00s (Rule 1)
  - Internal silences > 0.24s tightened to 0.22s without altering speech speed/pitch (Rule 12)
  - ~45.5s final duration (Rule 14: 45-65s) & ~208 wpm (Rule 12: ~200 wpm)
  - 13 Gate-11-approved white blue-eyed Block Level 2 keyframes split into ~28-30 moving sub-shots (~1.55s avg cut, Rule 11)
  - Smooth continuous zoompan motion on every shot + kinetic shake on shaking beat + edge vignette on dark-edges beat
  - Word-by-word bold yellow-highlight ASS karaoke captions, bottom-safe (MarginV=210, clear of mouth, Rule 5)
  - ZERO HUD, ZERO drawbox, ZERO drawtext, ZERO counters/overlays anywhere (Rule 15)
  - Loudness normalized (loudnorm I=-14:TP=-1.5:LRA=11), 1080x1920 30fps H.264 + AAC +faststart
"""

from __future__ import annotations

import array
import json
import os
import re
import subprocess
import time
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent  # repo root
EP_DIR = ROOT / "episode-01-redo"
SCENES_DIR = EP_DIR / "scenes-white-native"
AUDIO_DIR = EP_DIR / "audio"
EDIT_DIR = EP_DIR / "edit"
FRAMES_DIR = EP_DIR / "frames"
FRAMES_DIR.mkdir(parents=True, exist_ok=True)
TMP_DIR = EDIT_DIR / "_tmp_shots"
TMP_DIR.mkdir(parents=True, exist_ok=True)

TIMINGS_JSON = AUDIO_DIR / "milo-ep01-muse-word-timings.json"
TRIMMED_WAV = AUDIO_DIR / "milo-ep01-muse-trimmed.wav"
TIGHT_WAV = AUDIO_DIR / "milo-ep01-muse-tight.wav"
ASS_PATH = EDIT_DIR / "subs-ep01-white-native.ass"
OUT_MP4 = EP_DIR / "what-if-phone-battery-life-bar-ep01-white-no-hud.mp4"

TARGET_MAX_PAUSE_S = 0.22   # Collapse silences > 0.24s down to 0.22s (<= 0.25s rule!)
DETECT_SIL_THRESH_DB = -35.0
DETECT_SIL_MIN_S = 0.24
FPS = 30
W, H = 1080, 1920


def load_pcm(path: Path) -> tuple[list[int], int]:
    with wave.open(str(path), "rb") as w:
        sr = w.getframerate()
        assert w.getnchannels() == 1 and w.getsampwidth() == 2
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
    """
    Tighten internal pauses longer than DETECT_SIL_MIN_S down to TARGET_MAX_PAUSE_S
    using sample-accurate slicing (preserving exact voice quality & pitch) and remap
    every word timestamp accordingly.
    """
    proc = subprocess.run(
        ["ffmpeg", "-i", str(src_wav), "-af", f"silencedetect=noise={DETECT_SIL_THRESH_DB}dB:d={DETECT_SIL_MIN_S}", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    starts = [float(x) for x in re.findall(r"silence_start:\s*([0-9.]+)", proc.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end:\s*([0-9.]+)", proc.stderr)]

    samples, sr = load_pcm(src_wav)
    total_s = len(samples) / sr

    # Build list of silences to shorten (only strictly internal silences)
    cuts: list[tuple[float, float]] = []
    for s, e in zip(starts, ends):
        if s <= 0.05 or e >= total_s - 0.15:
            continue
        dur = e - s
        if dur > TARGET_MAX_PAUSE_S + 0.02:
            # Remove the middle of the silence, leaving half of TARGET_MAX_PAUSE_S on each side
            half = TARGET_MAX_PAUSE_S / 2.0
            cut_s = s + half
            cut_e = e - half
            if cut_e > cut_s:
                cuts.append((cut_s, cut_e))

    # Assemble tightened audio + cumulative shift function
    out_samples: list[int] = []
    cursor = 0
    for cs, ce in cuts:
        cs_i = int(round(cs * sr))
        ce_i = int(round(ce * sr))
        out_samples.extend(samples[cursor:cs_i])
        cursor = ce_i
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

    remapped_words = []
    for w in aligned_words:
        rs = round(remap(w["start"]), 3)
        re_ = round(max(rs + 0.04, remap(w["end"])), 3)
        remapped_words.append({"word": w["word"], "start": rs, "end": re_})

    saved = total_s - new_dur
    print(f"Pause tightening: {len(cuts)} pauses trimmed -> saved {saved:.2f}s ({total_s:.2f}s -> {new_dur:.2f}s)")
    return new_dur, remapped_words


def ts_ass(t: float) -> str:
    t = max(0.0, t)
    h = int(t // 3600)
    m = int((t % 3600) // 60)
    s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def build_ass_karaoke(words: list[dict], total_dur: float) -> None:
    """
    Group words into punchy 2-4 word subtitle lines synced verbatim to Muse's audio.
    Break cleanly on sentence punctuation or at max 4 words / ~22 chars.
    """
    groups: list[list[dict]] = []
    cur: list[dict] = []
    for i, w in enumerate(words):
        cur.append(w)
        char_len = sum(len(x["word"]) + 1 for x in cur)
        end_punct = w["word"][-1] in ".?!,"
        if len(cur) >= 4 or char_len >= 23 or (end_punct and len(cur) >= 2) or w["word"][-1] in ".?!":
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
Style: Default,DejaVu Sans,62,&H0000FFFF,&H00FFFFFF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,5,2,2,60,60,210,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    lines = [header]
    for g_idx, g in enumerate(groups):
        g_start = g[0]["start"]
        next_start = groups[g_idx + 1][0]["start"] if g_idx + 1 < len(groups) else total_dur
        g_end = min(next_start, max(g[-1]["end"] + 0.10, g_start + 0.45))
        if g_end <= g_start:
            g_end = g_start + 0.30

        # Build ASS karaoke tokens where active highlight tracks each real word boundary
        parts = []
        cursor = g_start
        for k_i, w in enumerate(g):
            w_end = w["end"]
            if k_i == len(g) - 1:
                w_end = max(w_end, g_end)
            dur_cs = max(6, int(round((w_end - cursor) * 100)))
            cursor = w_end
            safe_txt = w["word"].replace("{", "(").replace("}", ")")
            parts.append(f"{{\\kf{dur_cs}}}{safe_txt}")
        text = " ".join(parts)
        lines.append(f"Dialogue: 0,{ts_ass(g_start)},{ts_ass(g_end)},Default,,0,0,0,,{text}\n")

    ASS_PATH.write_text("".join(lines), encoding="utf-8")
    print(f"Wrote {len(groups)} karaoke caption groups -> {ASS_PATH}")


def find_phrase_start(words: list[dict], phrase_prefix: str, fallback: float) -> float:
    toks = [re.sub(r"[^a-z0-9]", "", t.lower()) for t in phrase_prefix.split()]
    n = len(toks)
    for i in range(len(words) - n + 1):
        cand = [re.sub(r"[^a-z0-9]", "", words[i + k]["word"].lower()) for k in range(n)]
        if cand == toks:
            return words[i]["start"]
    return fallback


def render_subshot(idx: int, img_path: Path, dur_s: float, mode: str, z0: float, z1: float, y_bias: float, vignette: bool = False) -> Path:
    """
    Render a single moving 1080x1920 30fps sub-shot from a keyframe via ffmpeg zoompan.
    Uses oversampled scaling for crisp anti-aliased motion.
    """
    n_frames = max(6, int(round(dur_s * FPS)))
    out_mp4 = TMP_DIR / f"shot_{idx:02d}.mp4"
    # Zoom expression linearly interpolated across frames
    dz = (z1 - z0) / max(1, n_frames - 1)
    z_expr = f"max(1.0,{z0:.4f}+{dz:.6f}*on)"

    if mode == "shake":
        # Energetic comedic panic shake on shaking beat
        x_expr = f"iw/2-(iw/zoom/2)+sin(on*1.9)*14"
        y_expr = f"(ih-ih/zoom)*{y_bias:.3f}+cos(on*2.3)*12"
    elif mode == "pan_right":
        x_expr = f"(iw-iw/zoom)*(0.30+0.40*(on/{max(1, n_frames - 1)}))"
        y_expr = f"(ih-ih/zoom)*{y_bias:.3f}"
    elif mode == "pan_left":
        x_expr = f"(iw-iw/zoom)*(0.70-0.40*(on/{max(1, n_frames - 1)}))"
        y_expr = f"(ih-ih/zoom)*{y_bias:.3f}"
    else:
        x_expr = f"iw/2-(iw/zoom/2)"
        y_expr = f"(ih-ih/zoom)*{y_bias:.3f}"

    vf = (
        f"scale=2160:3840:force_original_aspect_ratio=increase,crop=2160:3840,"
        f"zoompan=z='{z_expr}':x='{x_expr}':y='{y_expr}':d={n_frames}:s={W}x{H}:fps={FPS},"
        f"setsar=1"
    )
    if vignette:
        vf += ",vignette=PI/3.1"

    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-loop", "1", "-i", str(img_path),
            "-vf", vf,
            "-frames:v", str(n_frames),
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p",
            str(out_mp4),
        ],
        check=True,
    )
    return out_mp4


def main() -> None:
    t0 = time.time()
    data = json.loads(TIMINGS_JSON.read_text(encoding="utf-8"))
    new_dur, words = tighten_pauses_and_remap_words(TRIMMED_WAV, data["aligned_words"])
    wpm = len(words) / (new_dur / 60.0)
    print(f"Tightened audio: duration={new_dur:.3f}s | words={len(words)} | WPM={wpm:.1f}")

    # Build exact ASS karaoke captions from tightened word timings
    build_ass_karaoke(words, new_dur)

    # Locate exact narrative anchor timestamps from aligned script words
    t_hook = 0.0
    t_woke = find_phrase_start(words, "This morning", 2.4)
    t_checked = find_phrase_start(words, "Then I checked", 5.6)
    t_97 = find_phrase_start(words, "Ninety seven", 7.8)
    t_bus = find_phrase_start(words, "I ran for", 8.5)
    t_82 = find_phrase_start(words, "Eighty two", 11.2)
    t_work = find_phrase_start(words, "At work", 12.0)
    t_energy60 = find_phrase_start(words, "energy drop", 14.8)
    t_lunch = find_phrase_start(words, "By lunch", 16.5)
    t_slow = find_phrase_start(words, "moving in slow", 18.2)
    t_charger = find_phrase_start(words, "I found a charger", 21.0)
    t_short = find_phrase_start(words, "cable was too short", 22.8)
    t_corner = find_phrase_start(words, "stand in the corner", 24.4)
    t_20 = find_phrase_start(words, "Twenty percent", 26.2)
    t_shaking = find_phrase_start(words, "My hands started", 27.1)
    t_10 = find_phrase_start(words, "Ten percent", 28.5)
    t_dark = find_phrase_start(words, "The screen of", 29.4)
    t_airplane = find_phrase_start(words, "Then I remembered", 32.2)
    t_switched = find_phrase_start(words, "I switched it on", 33.8)
    t_survived = find_phrase_start(words, "I survived the day", 37.0)
    t_tomorrow = find_phrase_start(words, "But tomorrow morning", 40.5)
    t_what = find_phrase_start(words, "What would you do", 43.8)

    # Storyboard segments mapped directly to Muse's tightened Option C narration
    # (start_s, end_s, keyframe_file, mode, z0, z1, y_bias, vignette)
    beats = [
        (t_hook,     t_woke,     "s01_b1.jpg", "push",      1.18, 1.34, 0.18, False),  # Hook close-up!
        (t_woke,     t_checked,  "s01_b1.jpg", "pan_right", 1.00, 1.12, 0.22, False),  # Full proud morning
        (t_checked,  t_97,       "s01_b2.jpg", "push",      1.04, 1.20, 0.20, False),  # Checking phone
        (t_97,       t_bus,      "s01_b3.jpg", "push",      1.18, 1.36, 0.18, False),  # Shock! 97
        (t_bus,      t_82,       "s03_b3.jpg", "pan_left",  1.02, 1.18, 0.25, False),  # Running desperately
        (t_82,       t_work,     "s03_b1.jpg", "push",      1.15, 1.28, 0.22, False),  # Drained 82
        (t_work,     t_energy60, "s02_b1.jpg", "push",      1.02, 1.16, 0.24, False),  # Slumped drained
        (t_energy60, t_lunch,    "s02_b2.jpg", "push",      1.14, 1.32, 0.20, False),  # Energy drop 60
        (t_lunch,    t_slow,     "s03_b1.jpg", "pan_right", 1.00, 1.14, 0.24, False),  # Lunch 35
        (t_slow,     t_charger,  "s02_b3.jpg", "push",      1.08, 1.24, 0.22, False),  # Slow motion drained
        (t_charger,  t_short,    "s04_b1.jpg", "push",      1.02, 1.18, 0.28, False),  # Plugs in relief!
        (t_short,    t_corner,   "s04_b3.jpg", "push",      1.00, 1.14, 0.28, False),  # Short cable yank!
        (t_corner,   t_20,       "s04_b3.jpg", "pan_left",  1.20, 1.36, 0.22, False),  # Corner punished robot
        (t_20,       t_shaking,  "s03_b2.jpg", "push",      1.14, 1.28, 0.18, False),  # 20% panic
        (t_shaking,  t_10,       "s03_b2.jpg", "shake",     1.24, 1.40, 0.18, False),  # Hands shaking!
        (t_10,       t_dark,     "s01_b3.jpg", "shake",     1.22, 1.34, 0.18, True),   # 10%
        (t_dark,     t_airplane, "s02_b3.jpg", "push",      1.16, 1.34, 0.20, True),   # Edges go dark
        (t_airplane, t_switched, "s05_b1.jpg", "push",      1.04, 1.20, 0.20, False),  # Airplane mode idea!
        (t_switched, t_survived, "s05_b1.jpg", "pan_right", 1.22, 1.36, 0.18, False),  # Battery stopped draining
        (t_survived, t_tomorrow, "s04_b2.jpg", "push",      1.00, 1.18, 0.22, False),  # Survived! Fist pump
        (t_tomorrow, t_what,     "s05_b1.jpg", "push",      1.08, 1.28, 0.18, False),  # Charge vs live?
        (t_what,     new_dur,    "s01_b1.jpg", "push",      1.20, 1.38, 0.16, False),  # Closing pull to viewer!
    ]

    # Subdivide any beat > 2.05s into punch-in sub-shots (~1.5s avg cut rate, Rule 11!)
    subshots: list[tuple[float, float, str, str, float, float, float, bool]] = []
    for s, e, img, mode, z0, z1, yb, vig in beats:
        dur = e - s
        if dur <= 0.15:
            continue
        if dur > 2.05:
            parts = max(2, int(round(dur / 1.55)))
            for p in range(parts):
                ps = s + dur * (p / parts)
                pe = s + dur * ((p + 1) / parts)
                # Alternate slightly tighter punch-in crop on odd sub-shots for crisp US pacing
                if p % 2 == 0:
                    subshots.append((ps, pe, img, mode, z0, z0 + (z1 - z0) * 0.55, yb, vig))
                else:
                    punch = min(1.42, z0 + 0.16)
                    subshots.append((ps, pe, img, "push" if mode != "shake" else "shake", punch, min(1.48, punch + 0.12), max(0.14, yb - 0.03), vig))
        else:
            subshots.append((s, e, img, mode, z0, z1, yb, vig))

    avg_cut = new_dur / len(subshots)
    print(f"Rendering {len(subshots)} moving sub-shots (avg cut interval = {avg_cut:.2f}s)...")

    concat_list_path = TMP_DIR / "concat.txt"
    shot_paths: list[Path] = []
    for i, (s, e, img_name, mode, z0, z1, yb, vig) in enumerate(subshots):
        dur = e - s
        p = render_subshot(i, SCENES_DIR / img_name, dur, mode, z0, z1, yb, vignette=vig)
        shot_paths.append(p)
        print(f"  shot {i+1:02d}/{len(subshots)}: {s:5.2f}s-{e:5.2f}s ({dur:.2f}s) {img_name} [{mode}] z={z0:.2f}->{z1:.2f} vig={vig}")

    concat_list_path.write_text("".join(f"file '{p.resolve()}'\n" for p in shot_paths), encoding="utf-8")

    # Concat video, burn ASS karaoke captions (NO HUD/drawbox/drawtext!), normalize audio to -14 LUFS
    ass_escaped = str(ASS_PATH).replace("\\", "/").replace(":", "\\:")
    cmd = [
        "ffmpeg", "-y", "-v", "error",
        "-f", "concat", "-safe", "0", "-i", str(concat_list_path),
        "-i", str(TIGHT_WAV),
        "-vf", f"ass={ass_escaped}",
        "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
        "-shortest",
        "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "160k", "-ar", "48000",
        "-movflags", "+faststart",
        str(OUT_MP4),
    ]
    subprocess.run(cmd, check=True)
    print(f"\nRENDER COMPLETE in {time.time() - t0:.1f}s -> {OUT_MP4}")

    # Clean up intermediate shot MP4s (keep repo tidy!)
    for p in shot_paths:
        p.unlink(missing_ok=True)
    concat_list_path.unlink(missing_ok=True)
    TMP_DIR.rmdir()

    # Run ffprobe + volumedetect + silencedetect + contact sheet
    probe = json.loads(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(OUT_MP4)],
        text=True,
    ))
    v_s = next(s for s in probe["streams"] if s["codec_type"] == "video")
    a_s = next(s for s in probe["streams"] if s["codec_type"] == "audio")
    f_dur = float(probe["format"]["duration"])
    f_mb = int(probe["format"]["size"]) / (1024 * 1024)
    print(f"ffprobe: {v_s['width']}x{v_s['height']} {v_s['r_frame_rate']} {v_s['codec_name']} | audio {a_s['codec_name']} {a_s['sample_rate']}Hz | dur={f_dur:.2f}s | size={f_mb:.2f} MB")

    vol = subprocess.run(["ffmpeg", "-i", str(OUT_MP4), "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
    for ln in vol.splitlines():
        if "mean_volume" in ln or "max_volume" in ln:
            print(" ", ln.strip())

    sil = subprocess.run(["ffmpeg", "-i", str(OUT_MP4), "-af", "silencedetect=noise=-35dB:d=0.15", "-f", "null", "-"], capture_output=True, text=True).stderr
    s_starts = [float(x) for x in re.findall(r"silence_start:\s*([0-9.]+)", sil)]
    s_ends = [float(x) for x in re.findall(r"silence_end:\s*([0-9.]+)", sil)]
    s_durs = [float(x) for x in re.findall(r"silence_duration:\s*([0-9.]+)", sil)]
    internal = [(s, e, d) for s, e, d in zip(s_starts, s_ends, s_durs) if s > 0.05 and e < f_dur - 0.15]
    lead = s_ends[0] if s_starts and s_starts[0] < 0.05 else 0.0
    max_p = max((d for _, _, d in internal), default=0.0)
    print(f"silencedetect: leading_silence={lead:.3f}s | max_internal_pause={max_p:.3f}s ({len(internal)} pauses >=0.15s)")

    # Extract 12-frame contact sheet across full runtime
    cs_path = FRAMES_DIR / "final-contact-sheet-white-no-hud.jpg"
    sample_ts = [round(f_dur * (i + 0.35) / 12, 2) for i in range(12)]
    tmp_f = []
    for k, t_s in enumerate(sample_ts):
        fp = FRAMES_DIR / f"_cs_{k:02d}.jpg"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", str(t_s), "-i", str(OUT_MP4), "-frames:v", "1", "-vf", "scale=360:640", str(fp)], check=True)
        tmp_f.append(fp)
    in_args = []
    for fp in tmp_f:
        in_args += ["-i", str(fp)]
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", *in_args, "-filter_complex", "xstack=inputs=12:layout=0_0|w0_0|w0+w1_0|w0+w1+w2_0|0_h0|w0_h0|w0+w1_h0|w0+w1+w2_h0|0_h0+h4|w0_h0+h4|w0+w1_h0+h4|w0+w1+w2_h0+h4", str(cs_path)],
        check=True,
    )
    for fp in tmp_f:
        fp.unlink(missing_ok=True)
    print(f"Contact sheet saved -> {cs_path} (timestamps: {sample_ts})")

    # Persist final build metrics JSON for Gates 14/13/10
    metrics = {
        "video_path": "episode-01-redo/what-if-phone-battery-life-bar-ep01-white-no-hud.mp4",
        "duration_s": round(f_dur, 3),
        "width": v_s["width"],
        "height": v_s["height"],
        "fps": v_s["r_frame_rate"],
        "size_mb": round(f_mb, 2),
        "subshot_count": len(subshots),
        "avg_cut_interval_s": round(avg_cut, 2),
        "words": len(words),
        "wpm": round(wpm, 1),
        "leading_silence_s": round(lead, 3),
        "max_internal_pause_s": round(max_p, 3),
        "contact_sheet_timestamps": sample_ts,
    }
    (EDIT_DIR / "ep01-white-no-hud-metrics.json").write_text(json.dumps(metrics, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()

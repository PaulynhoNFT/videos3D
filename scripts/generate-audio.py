#!/usr/bin/env python3
"""
Quanta Labs — US English Neural Voiceover (edge-tts) + Procedural SFX/Music Mixer.
Generates:
  - public/audio/<slug>-mix.wav
  - src/episodes/<prefix>-audio-manifest.json
"""

from __future__ import annotations

import argparse
import asyncio
import json
import math
import os
import random
import re
import struct
import subprocess
import sys
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TMP_DIR = ROOT / "public" / "audio" / "tmp"
OUT_AUDIO_DIR = ROOT / "public" / "audio"
EPISODES_DIR = ROOT / "src" / "episodes"

VOICES = {
    "nova": ("en-US-AvaNeural", "+0%", "+2Hz"),
    "kip": ("en-US-AndrewNeural", "+8%", "+6Hz"),
    "bit9": ("en-US-ChristopherNeural", "+4%", "-6Hz"),
}

SAMPLE_RATE = 44100


def parse_episodes_from_ts() -> list[dict]:
    """Read episode lines directly from src/episodes/index.ts via node/tsx."""
    script = """
import { ALL_EPISODES } from './src/episodes/index.ts';
console.log(JSON.stringify(ALL_EPISODES.map(e => ({
  slug: e.slug,
  lines: e.lines
}))));
"""
    res = subprocess.run(
        ["npx", "tsx", "-e", script],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(res.stdout.strip().splitlines()[-1])


def ffprobe_duration(path: Path) -> float:
    res = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return float(res.stdout.strip())


async def synthesize_line_edge(text: str, speaker: str, out_mp3: Path) -> list[dict]:
    import edge_tts

    voice, rate, pitch = VOICES.get(speaker, VOICES["nova"])
    comm = edge_tts.Communicate(text, voice=voice, rate=rate, pitch=pitch, boundary="WordBoundary")
    words: list[dict] = []
    audio_bytes = bytearray()

    async for chunk in comm.stream():
        ctype = chunk.get("type")
        if ctype == "audio":
            audio_bytes.extend(chunk["data"])
        elif ctype == "WordBoundary":
            offset_sec = chunk["offset"] / 10_000_000.0
            dur_sec = max(0.05, chunk["duration"] / 10_000_000.0)
            words.append(
                {
                    "word": chunk["text"],
                    "start": round(offset_sec, 4),
                    "end": round(offset_sec + dur_sec, 4),
                }
            )

    if not audio_bytes:
        raise RuntimeError(f"Empty audio stream returned by edge-tts for {voice}")

    out_mp3.write_bytes(bytes(audio_bytes))
    return words


def synthesize_fallback_wav(text: str, speaker: str, out_wav: Path) -> tuple[float, list[dict]]:
    """Fallback robotic/tone cadence if edge-tts is unavailable."""
    tokens = [t for t in re.split(r"\s+", text.strip()) if t]
    dur = max(1.4, len(tokens) * 0.34)
    base_freq = {"nova": 280.0, "kip": 230.0, "bit9": 340.0}.get(speaker, 260.0)
    n_samples = int(dur * SAMPLE_RATE)
    frames = bytearray()
    for i in range(n_samples):
        t = i / SAMPLE_RATE
        syll = 0.5 + 0.5 * math.sin(t * 14.0)
        freq = base_freq * (1.0 + 0.14 * math.sin(t * 6.5))
        sample = math.sin(2 * math.pi * freq * t) * 0.22 * syll
        env = min(1.0, t / 0.04, (dur - t) / 0.06)
        val = int(max(-1.0, min(1.0, sample * env)) * 32767)
        frames.extend(struct.pack("<h", val))

    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(bytes(frames))

    words = []
    step = dur / max(1, len(tokens))
    for idx, tok in enumerate(tokens):
        words.append(
            {
                "word": tok,
                "start": round(idx * step, 4),
                "end": round((idx + 1) * step, 4),
            }
        )
    return dur, words


def generate_sfx_samples(sfx_type: str) -> list[float]:
    """Generate crisp procedural sci-fi sound effects."""
    def env_decay(t: float, dur: float, attack: float = 0.008) -> float:
        if t < attack:
            return t / max(1e-4, attack)
        return math.exp(-4.5 * (t - attack) / max(1e-4, dur))

    rng = random.Random(42)

    if sfx_type == "button_click":
        dur = 0.18
        return [
            (math.sin(2 * math.pi * (880 - 520 * (i / (dur * SAMPLE_RATE))) * (i / SAMPLE_RATE)) * 0.45
             + (rng.uniform(-1, 1) * 0.12))
            * env_decay(i / SAMPLE_RATE, dur, 0.004)
            for i in range(int(dur * SAMPLE_RATE))
        ]
    if sfx_type == "gravity_drop":
        dur = 0.72
        out = []
        for i in range(int(dur * SAMPLE_RATE)):
            t = i / SAMPLE_RATE
            freq = 175.0 * math.exp(-2.8 * t) + 38.0
            s = math.sin(2 * math.pi * freq * t) * 0.65 + math.sin(2 * math.pi * freq * 0.5 * t) * 0.35
            out.append(s * env_decay(t, dur, 0.01))
        return out
    if sfx_type == "alarm_pulse":
        dur = 0.55
        out = []
        for i in range(int(dur * SAMPLE_RATE)):
            t = i / SAMPLE_RATE
            mod = 1.0 if math.sin(2 * math.pi * 6.0 * t) > 0 else 0.15
            freq = 760.0 if mod > 0.5 else 540.0
            s = math.sin(2 * math.pi * freq * t) * 0.32 * mod
            out.append(s * min(1.0, (dur - t) / 0.08))
        return out
    if sfx_type in ("whoosh", "shield_up"):
        dur = 0.65
        out = []
        for i in range(int(dur * SAMPLE_RATE)):
            t = i / SAMPLE_RATE
            p = t / dur
            bell = math.sin(math.pi * p)
            sweep_f = 220.0 + 780.0 * p if sfx_type == "shield_up" else 180.0 + 520.0 * bell
            s = math.sin(2 * math.pi * sweep_f * t) * 0.25 + rng.uniform(-1, 1) * 0.14
            out.append(s * bell)
        return out
    if sfx_type == "pulsar_hum":
        dur = 0.9
        return [
            (math.sin(2 * math.pi * 110.0 * (i / SAMPLE_RATE)) * 0.3 +
             math.sin(2 * math.pi * 222.0 * (i / SAMPLE_RATE)) * 0.18)
            * (0.55 + 0.45 * math.sin(2 * math.pi * 8.0 * (i / SAMPLE_RATE)))
            * math.sin(math.pi * (i / (dur * SAMPLE_RATE)))
            for i in range(int(dur * SAMPLE_RATE))
        ]
    if sfx_type == "shrink_zap":
        dur = 0.55
        out = []
        phase = 0.0
        shimmer_phase = 0.0
        for i in range(int(dur * SAMPLE_RATE)):
            t = i / SAMPLE_RATE
            p = t / dur
            # Exponential downward laser chirp (1480 Hz -> 125 Hz)
            freq = 125.0 + 1355.0 * math.exp(-5.4 * p)
            phase += 2 * math.pi * freq / SAMPLE_RATE
            # Sparkling upper harmonic shimmer that decays cleanly
            shimmer_freq = freq * 2.5 + 180.0 * math.sin(2 * math.pi * 28.0 * t)
            shimmer_phase += 2 * math.pi * shimmer_freq / SAMPLE_RATE
            shimmer_mod = 0.5 + 0.5 * math.sin(2 * math.pi * 19.0 * t)
            zap_env = env_decay(t, dur, 0.006)
            transient = rng.uniform(-1, 1) * 0.16 * math.exp(-42.0 * t)
            s = (
                math.sin(phase) * 0.52
                + math.sin(shimmer_phase) * 0.22 * shimmer_mod * math.exp(-2.6 * p)
                + transient
            )
            out.append(s * zap_env)
        return out
    # victory_chime
    dur = 0.85
    notes = [523.25, 659.25, 783.99, 1046.5]
    out = []
    for i in range(int(dur * SAMPLE_RATE)):
        t = i / SAMPLE_RATE
        val = 0.0
        for idx, nf in enumerate(notes):
            nt = t - idx * 0.09
            if nt > 0:
                val += math.sin(2 * math.pi * nf * nt) * 0.18 * math.exp(-3.6 * nt)
        out.append(val)
    return out


def mix_episode_wav(
    duration: float,
    line_wavs: list[tuple[float, Path]],
    sfx_events: list[dict],
    out_wav: Path,
) -> None:
    """Mix dialogue WAVs + subtle sci-fi ambient synth bed + SFX cues into stereo 44.1kHz WAV."""
    total_samples = int((duration + 0.25) * SAMPLE_RATE)
    mix = [0.0] * total_samples

    # 1. Subtle upbeat futuristic synth pad bed (kept low under narration)
    chords = [
        (130.81, 196.0, 261.63),  # C
        (110.0, 164.81, 220.0),   # Am
        (146.83, 220.0, 293.66),  # Dm
        (196.0, 246.94, 293.66),  # G
    ]
    for i in range(total_samples):
        t = i / SAMPLE_RATE
        chord = chords[int(t / 4.0) % len(chords)]
        pulse = 0.65 + 0.35 * math.sin(2 * math.pi * 2.0 * t)
        pad = (
            math.sin(2 * math.pi * chord[0] * t) * 0.022
            + math.sin(2 * math.pi * chord[1] * t) * 0.015
            + math.sin(2 * math.pi * chord[2] * t) * 0.012
        ) * pulse
        fade = min(1.0, t / 0.5, max(0.0, (total_samples / SAMPLE_RATE - t) / 0.8))
        mix[i] += pad * fade

    # 2. Place dialogue lines at exact timestamps
    for start_sec, wav_path in line_wavs:
        offset = int(start_sec * SAMPLE_RATE)
        with wave.open(str(wav_path), "rb") as wf:
            raw = wf.readframes(wf.getnframes())
            samples = struct.unpack(f"<{len(raw) // 2}h", raw)
            for idx, s in enumerate(samples):
                pos = offset + idx
                if 0 <= pos < total_samples:
                    mix[pos] += (s / 32768.0) * 0.96

    # 3. Place procedural SFX events
    for ev in sfx_events:
        offset = int(ev["time"] * SAMPLE_RATE)
        sfx_samples = generate_sfx_samples(ev["type"])
        for idx, s in enumerate(sfx_samples):
            pos = offset + idx
            if 0 <= pos < total_samples:
                mix[pos] += s * 0.52

    # Soft limiter & write 16-bit PCM WAV
    peak = max(0.001, max(abs(x) for x in mix))
    norm = min(1.0, 0.92 / peak)
    out_bytes = bytearray(total_samples * 2)
    for i, x in enumerate(mix):
        v = int(max(-1.0, min(1.0, x * norm)) * 32767)
        struct.pack_into("<h", out_bytes, i * 2, v)

    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(bytes(out_bytes))


async def build_episode_audio(ep: dict) -> dict:
    slug = ep["slug"]
    print(f"\n[audio] Building US English track for {slug}...", flush=True)
    TMP_DIR.mkdir(parents=True, exist_ok=True)
    OUT_AUDIO_DIR.mkdir(parents=True, exist_ok=True)

    cursor = 0.25
    manifest_lines = []
    line_wavs: list[tuple[float, Path]] = []
    sfx_events = []
    tts_mode = "edge-tts"

    for line in ep["lines"]:
        lid = line["id"]
        speaker = line["speaker"]
        text = line["text"]
        mp3_path = TMP_DIR / f"{slug}_{lid}.mp3"
        wav_path = TMP_DIR / f"{slug}_{lid}.wav"

        words: list[dict] = []
        used_fallback = False
        for attempt in range(2):
            try:
                words = await synthesize_line_edge(text, speaker, mp3_path)
                break
            except Exception as exc:
                if attempt == 0:
                    await asyncio.sleep(0.8)
                else:
                    print(f"  [warn] edge-tts failed for {lid} ({exc}); using fallback tone synth", flush=True)
                    used_fallback = True
                    tts_mode = "fallback-synth"

        if used_fallback:
            dur, words = synthesize_fallback_wav(text, speaker, wav_path)
        else:
            subprocess.run(
                ["ffmpeg", "-y", "-i", str(mp3_path), "-ac", "1", "-ar", str(SAMPLE_RATE), str(wav_path)],
                capture_output=True,
                check=True,
            )
            dur = ffprobe_duration(wav_path)

        # Ensure word timestamps cover the line gracefully if edge-tts returned none
        if not words:
            tokens = [t for t in re.split(r"\s+", text.strip()) if t]
            step = dur / max(1, len(tokens))
            words = [
                {"word": tok, "start": round(idx * step, 4), "end": round((idx + 1) * step, 4)}
                for idx, tok in enumerate(tokens)
            ]

        abs_words = [
            {
                "word": w["word"],
                "start": round(cursor + w["start"], 4),
                "end": round(cursor + w["end"], 4),
            }
            for w in words
        ]
        line_wavs.append((cursor, wav_path))
        manifest_lines.append(
            {
                "id": lid,
                "speaker": speaker,
                "text": text,
                "start": round(cursor, 4),
                "end": round(cursor + dur, 4),
                "duration": round(dur, 4),
                "words": abs_words,
            }
        )
        print(f"  - {lid} ({speaker:4s}): {dur:.2f}s | {len(abs_words)} words", flush=True)
        cursor += dur

        if line.get("sfxAfter"):
            sfx_events.append({"type": line["sfxAfter"], "time": round(max(0.0, cursor - 0.08), 4)})
        cursor += float(line.get("pauseAfterSec", 0.16))

    total_duration = round(cursor + 0.35, 3)
    out_wav = OUT_AUDIO_DIR / f"{slug}-mix.wav"
    mix_episode_wav(total_duration, line_wavs, sfx_events, out_wav)
    print(f"  -> Mixed WAV: {out_wav} ({total_duration:.2f}s, mode={tts_mode})", flush=True)

    return {
        "episodeSlug": slug,
        "audioFile": f"/audio/{slug}-mix.wav",
        "totalDuration": total_duration,
        "ttsMode": tts_mode,
        "lines": manifest_lines,
        "sfxEvents": sfx_events,
    }


async def main() -> None:
    parser = argparse.ArgumentParser(
        description="Generate Quanta Labs US English voiceover WAV mixes and word-timestamp manifests."
    )
    parser.add_argument(
        "--episode",
        dest="episode_prefix",
        default=None,
        help="Optional episode slug prefix filter (e.g. ep001, ep002). Writes only matching <prefix>-audio-manifest.json.",
    )
    args = parser.parse_args()

    episodes = parse_episodes_from_ts()
    if args.episode_prefix:
        prefix_filter = args.episode_prefix.strip().lower()
        episodes = [ep for ep in episodes if ep["slug"].lower().startswith(prefix_filter)]
        if not episodes:
            raise SystemExit(f"[audio] No episodes matched --episode {args.episode_prefix!r}")

    grouped_manifests: dict[str, dict] = {}
    for ep in episodes:
        prefix = ep["slug"].split("-")[0]
        grouped_manifests.setdefault(prefix, {})[ep["slug"]] = await build_episode_audio(ep)

    for prefix, manifest in grouped_manifests.items():
        manifest_path = EPISODES_DIR / f"{prefix}-audio-manifest.json"
        manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
        print(f"\n[audio] Saved manifest -> {manifest_path}", flush=True)


if __name__ == "__main__":
    asyncio.run(main())

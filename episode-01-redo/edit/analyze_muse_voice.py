#!/usr/bin/env python3
"""
Analyze Muse's official Episode 1 Option C narration MP3 (voice-first pipeline):
  - ffprobe duration / format
  - ffmpeg silencedetect (leading silence + internal pauses)
  - faster-whisper (base.en, CPU int8, word_timestamps=True)
  - Align Whisper word timestamps to canonical SCRIPT-EP01-OPTION-C.md text

Outputs:
  - episode-01-redo/audio/milo-ep01-muse-word-timings.json
  - episode-01-redo/audio/whisper-verification.txt
"""

from __future__ import annotations

import difflib
import json
import re
import subprocess
from pathlib import Path

from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parent.parent.parent  # repo root
EP_DIR = ROOT / "episode-01-redo"
VOICE_MP3 = ROOT / "voices" / "milo-ep01-narration-muse-voice-v2.mp3"
SCRIPT_MD = EP_DIR / "SCRIPT-EP01-OPTION-C.md"
OUT_DIR = EP_DIR / "audio"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def norm_word(w: str) -> str:
    return re.sub(r"[^a-z0-9]", "", w.lower())


def load_script_text() -> str:
    lines = SCRIPT_MD.read_text(encoding="utf-8").splitlines()
    # Keep only the prose paragraph (skip # header and metadata lines)
    body = [ln.strip() for ln in lines if ln.strip() and not ln.strip().startswith("#") and not ln.strip().startswith("~")]
    return " ".join(body)


def ffprobe_info(path: Path) -> dict:
    raw = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(path)],
        text=True,
    )
    data = json.loads(raw)
    dur = float(data["format"]["duration"])
    a = next((s for s in data["streams"] if s["codec_type"] == "audio"), {})
    return {
        "duration_s": round(dur, 3),
        "sample_rate": a.get("sample_rate"),
        "channels": a.get("channels"),
        "codec": a.get("codec_name"),
    }


def detect_silences(path: Path, noise: str = "-35dB", d: float = 0.15) -> list[dict]:
    proc = subprocess.run(
        ["ffmpeg", "-i", str(path), "-af", f"silencedetect=noise={noise}:d={d}", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    out = proc.stderr
    starts = [float(x) for x in re.findall(r"silence_start:\s*([0-9.]+)", out)]
    ends = [float(x) for x in re.findall(r"silence_end:\s*([0-9.]+)", out)]
    durs = [float(x) for x in re.findall(r"silence_duration:\s*([0-9.]+)", out)]
    res = []
    for s, e, dur in zip(starts, ends, durs):
        res.append({"start": round(s, 3), "end": round(e, 3), "duration": round(dur, 3)})
    return res


def detect_leading_silence(path: Path) -> float:
    # Check with shorter d=0.02 so we know exact start of first speech energy
    sils = detect_silences(path, noise="-38dB", d=0.02)
    if sils and sils[0]["start"] < 0.05:
        return sils[0]["end"]
    return 0.0


def main() -> None:
    print(f"Inspecting: {VOICE_MP3}")
    info = ffprobe_info(VOICE_MP3)
    raw_dur = info["duration_s"]
    lead_sil = detect_leading_silence(VOICE_MP3)
    silences = detect_silences(VOICE_MP3, noise="-35dB", d=0.15)
    print(f"  duration={raw_dur:.3f}s | sr={info['sample_rate']} | ch={info['channels']} | leading_silence={lead_sil:.3f}s")

    # Trim leading silence only if > 0.03s into a clean temp WAV for Whisper & build
    trimmed_wav = OUT_DIR / "milo-ep01-muse-trimmed.wav"
    trim_s = max(0.0, lead_sil - 0.015) if lead_sil > 0.03 else 0.0
    af_chain = f"atrim=start={trim_s:.4f},asetpts=PTS-STARTPTS" if trim_s > 0 else "anull"
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", str(VOICE_MP3),
            "-af", af_chain,
            "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le",
            str(trimmed_wav),
        ],
        check=True,
    )
    trim_info = ffprobe_info(trimmed_wav)
    trim_dur = trim_info["duration_s"]
    post_lead_sil = detect_leading_silence(trimmed_wav)
    post_sils = detect_silences(trimmed_wav, noise="-35dB", d=0.15)
    # Exclude trailing silence at very end of file when reporting max internal pause
    internal_sils = [s for s in post_sils if s["start"] > 0.05 and s["end"] < (trim_dur - 0.15)]
    max_internal_sil = max((s["duration"] for s in internal_sils), default=0.0)
    print(f"  trimmed duration={trim_dur:.3f}s | trim_s={trim_s:.3f}s | post_lead={post_lead_sil:.3f}s | max_internal_pause={max_internal_sil:.3f}s ({len(internal_sils)} pauses >=0.15s)")

    # Decode to 16kHz mono float32 numpy array via ffmpeg to bypass pyav metadata_errors issue
    import numpy as np
    pcm16k = subprocess.check_output(
        ["ffmpeg", "-y", "-v", "error", "-i", str(trimmed_wav), "-ar", "16000", "-ac", "1", "-f", "s16le", "-"]
    )
    audio_np = np.frombuffer(pcm16k, dtype=np.int16).astype(np.float32) / 32768.0

    # Run faster-whisper on decoded audio array
    print("Loading faster-whisper base.en (CPU int8)...")
    model = WhisperModel("base.en", device="cpu", compute_type="int8")
    segments, seg_info = model.transcribe(audio_np, word_timestamps=True, language="en", vad_filter=False)
    whisper_words: list[dict] = []
    seg_texts: list[str] = []
    for seg in segments:
        seg_texts.append(seg.text.strip())
        if seg.words:
            for w in seg.words:
                tok = w.word.strip()
                if tok:
                    whisper_words.append({
                        "word": tok,
                        "start": round(float(w.start), 3),
                        "end": round(float(w.end), 3),
                        "prob": round(float(w.probability), 3),
                    })

    raw_transcript = " ".join(seg_texts).strip()
    script_text = load_script_text()
    script_tokens = script_text.split()
    script_norm = [norm_word(t) for t in script_tokens]
    whisper_norm = [norm_word(w["word"]) for w in whisper_words]

    matcher = difflib.SequenceMatcher(None, script_norm, whisper_norm)
    match_ratio = matcher.ratio()

    # Align canonical script tokens onto Whisper timestamps (interpolate unmatched tokens)
    aligned: list[dict] = [None] * len(script_tokens)  # type: ignore
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag in ("equal", "replace") and (j2 > j1):
            t_start = whisper_words[j1]["start"]
            t_end = whisper_words[j2 - 1]["end"]
            n = i2 - i1
            span = max(0.08 * n, t_end - t_start)
            for k in range(n):
                s = t_start + span * (k / n)
                e = t_start + span * ((k + 1) / n)
                aligned[i1 + k] = {
                    "word": script_tokens[i1 + k],
                    "start": round(s, 3),
                    "end": round(max(s + 0.04, e), 3),
                    "aligned": tag,
                }
        elif tag == "replace" or tag == "delete":
            # Fill later by interpolation
            pass

    # Fill any None entries by interpolating between nearest aligned neighbors
    for idx in range(len(aligned)):
        if aligned[idx] is None:
            prev_t = aligned[idx - 1]["end"] if idx > 0 and aligned[idx - 1] is not None else 0.0
            next_idx = idx + 1
            while next_idx < len(aligned) and aligned[next_idx] is None:
                next_idx += 1
            next_t = aligned[next_idx]["start"] if next_idx < len(aligned) else trim_dur
            count = next_idx - idx
            step = max(0.06, (next_t - prev_t) / max(1, count))
            for k in range(count):
                s = prev_t + step * k
                aligned[idx + k] = {
                    "word": script_tokens[idx + k],
                    "start": round(s, 3),
                    "end": round(min(trim_dur, s + step), 3),
                    "aligned": "interp",
                }

    # Ensure strictly non-decreasing starts
    for i in range(1, len(aligned)):
        if aligned[i]["start"] < aligned[i - 1]["start"]:
            aligned[i]["start"] = aligned[i - 1]["end"]
        if aligned[i]["end"] < aligned[i]["start"] + 0.03:
            aligned[i]["end"] = round(aligned[i]["start"] + 0.03, 3)

    wpm = len(script_tokens) / (trim_dur / 60.0)
    exact_matches = sum(1 for a in aligned if a["aligned"] == "equal")

    payload = {
        "source_mp3": "voices/milo-ep01-narration-muse-voice-v2.mp3",
        "trimmed_wav": "episode-01-redo/audio/milo-ep01-muse-trimmed.wav",
        "raw_duration_s": raw_dur,
        "leading_trim_s": round(trim_s, 3),
        "trimmed_duration_s": trim_dur,
        "post_trim_leading_silence_s": round(post_lead_sil, 3),
        "internal_pauses_ge_015s": internal_sils,
        "max_internal_silence_s": round(max_internal_sil, 3),
        "script_word_count": len(script_tokens),
        "whisper_word_count": len(whisper_words),
        "measured_wpm": round(wpm, 1),
        "sequence_similarity": round(match_ratio, 4),
        "exact_word_matches": exact_matches,
        "canonical_script": script_text,
        "raw_whisper_transcript": raw_transcript,
        "whisper_words": whisper_words,
        "aligned_words": aligned,
    }
    json_path = OUT_DIR / "milo-ep01-muse-word-timings.json"
    json_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")

    # Save human-readable verification report
    txt_lines = [
        "=== Whisper Verification: Muse Episode 1 Option C Narration ===",
        f"Source MP3: voices/milo-ep01-narration-muse-voice-v2.mp3",
        f"Model: faster-whisper base.en (CPU int8)",
        f"Raw duration: {raw_dur:.3f}s | Leading silence trimmed: {trim_s:.3f}s | Trimmed duration: {trim_dur:.3f}s",
        f"Post-trim leading silence: {post_lead_sil:.3f}s",
        f"Max internal pause (>=0.15s): {max_internal_sil:.3f}s ({len(internal_sils)} pauses detected)",
        f"Script words: {len(script_tokens)} | Whisper words: {len(whisper_words)} | Measured WPM: {wpm:.1f}",
        f"Sequence similarity: {match_ratio*100:.1f}% | Exact token matches: {exact_matches}/{len(script_tokens)}",
        "",
        "--- Canonical Script (SCRIPT-EP01-OPTION-C.md) ---",
        script_text,
        "",
        "--- Raw Whisper Transcript ---",
        raw_transcript,
        "",
        "--- Diff (canonical -> whisper) ---",
    ]
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag != "equal":
            txt_lines.append(f"  [{tag}] script='{' '.join(script_tokens[i1:i2])}'  vs  whisper='{' '.join(w['word'] for w in whisper_words[j1:j2])}'")
    txt_lines.append("")
    txt_lines.append("--- Internal pauses (>=0.15s) ---")
    for s in internal_sils:
        txt_lines.append(f"  {s['start']:.2f}s - {s['end']:.2f}s ({s['duration']:.2f}s)")

    txt_path = OUT_DIR / "whisper-verification.txt"
    txt_path.write_text("\n".join(txt_lines) + "\n", encoding="utf-8")

    print("\n" + "\n".join(txt_lines))


if __name__ == "__main__":
    main()

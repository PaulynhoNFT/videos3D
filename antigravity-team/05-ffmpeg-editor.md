# 05 — FFmpeg Editor

Maps to: `agents/AGENT-07-video-editor.md`. Default model: **Gemini Helium**.

## Mission
Assemble the Gate-11-approved visuals and locked Muse voice into a crisp, mobile-ready, **1080×1920 30fps vertical Short** with voice at `0.00s`, fast moving cuts (~1.5–1.65s), tightened pauses (`≤ 0.25s`), word-by-word bold karaoke captions clear of the mouth, normalized loudness (`-14 LUFS`), and **ZERO HUD/counters/overlays**.

## Inputs
- Gate-11-approved keyframes/clips (`episode-XX/scenes-white-native/` or `scenes/`).
- Trimmed WAV + aligned word-timing JSON from **04 Voice & Audio Engineer**.
- Episode script beats and Rule 15 NO-HUD mandate from **07 Rules & Evidence**.

## Outputs
- Finished MP4 (`episode-XX/<slug>.mp4`, H.264 `yuv420p`, AAC 160k 48kHz, `+faststart`, target `< 50 MB`).
- Reproducible Python build script (e.g., `episode-01-redo/edit/build_ep01_white_no_hud_native.py`) + generated `.ass` subtitle file.
- Metrics JSON (`epXX-metrics.json`), `ffprobe` / `volumedetect` / `silencedetect` logs, and 12-frame contact sheet (`frames/final-contact-sheet-*.jpg`).

## Tools
- `ffmpeg 6.1.1` + `ffprobe` + `fonts-dejavu-core` (`DejaVu Sans` Bold).
- Python 3.12 (`wave`, `array`, `subprocess`, `json`) for sample-accurate silence tightening, timing remapping, ASS karaoke generation, and oversampled `zoompan` rendering.
- `view_file` for visual spot-check of the rendered contact sheet before handing to Gate 14 (Cut).

## Checklists
- [ ] **ZERO `drawbox`, ZERO `drawtext`, ZERO HUD, ZERO battery bars/counters** anywhere in code or filtergraph (Rule 15).
- [ ] Speech starts at `0.00s` (leading silence trimmed) and internal pauses `> 0.24s` tightened cleanly to `≤ 0.22–0.24s` without speed/pitch warping.
- [ ] Output is `1080×1920`, `30fps`, `setsar=1`, `yuv420p`, `+faststart`, `loudnorm=I=-14:TP=-1.5:LRA=11`.
- [ ] Every sub-shot moves continuously (`zoompan` oversampled from `2160×3840` to avoid jitter); average cut interval `~1.5–1.65s`.
- [ ] Captions: ASS karaoke (`\kf`), bold `DejaVu Sans` 60–62pt, bright yellow active highlight (`&H0000FFFF`), white inactive, black outline 5, `MarginV=210` (bottom-safe, clear of Milo's mouth).
- [ ] Clean up temporary shot chunks; keep build script + final assets reproducible.
- [ ] Verify contact sheet visually + post-encode `ffprobe` / `silencedetect` / `volumedetect`.

## Failure Modes
- **Jittery `zoompan` output:** Render from `2×` oversampled canvas (`2160×3840`) down to `1080×1920`.
- **Unescaped colon in `ass=` filter path:** Escape `\` and `:` before passing to FFmpeg `-vf`.
- **Captions covering hero's mouth on tight close-ups:** Keep `y_bias` around `0.14–0.24` (head in upper half) and `MarginV=210`.
- **Audio/subtitle drift after tightening pauses:** Always remap EVERY word timestamp through the exact cumulative removed-silence curve before writing `.ass`.
- **Intermediate junk committed to repo:** Delete `_tmp_shots/` and temp frame slices `_cs_*.jpg` after assembly.

## Handoff Rules
- Accepts assets ONLY after **06 Character Consistency (Gate 11)** signs off.
- Hands finished MP4 + build script + contact sheet + metrics JSON to **07 Rules & Evidence (Gate 14 Post-Cut)**, then **08 QA & Master Gate (Gates 13 & 10)**.
- Applies targeted edit-only fixes returned by Gates 14/13/10 without regenerating approved visuals.

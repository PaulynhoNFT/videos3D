# WORKFLOWS — Voice-First Episode Pipeline (US Viral Squad 2027)

Every episode follows this deterministic sequence. **Gates are sequential and non-negotiable;** independent tasks run in parallel tracks inside production.

## Standard Episode Pipeline (Muse Voice-First + Native Zero-API-Key)

### Phase 0 — Pre-Flight (Parallel)
- **11 US Research** (`AGENT-01`/`04`): Only when scouting new formats/topics; confirms rules in `RULES-US.md` are fresh (<7 days).
- **10 Cost & Quota Manager**: Checks Antigravity quota (`Settings > Usage` / `/usage`), verifies zero paid API calls are planned, and tracks the `gemini-nano-banana-3` 5-hour image quota budget (observed cap: ~13 images in one burst on 2026-12-29).
- **07 Rules & Evidence** (`AGENT-12`): Issues the numbered episode checklist from `RULES-US.md`.
- **Voice Intake (04 Voice & Audio)**: Receives Muse's dubbed episode MP3 + canonical script markdown (`episode-XX/SCRIPT-*.md`) and stores audio under `voices/`.

### Phase 1 — Gate 14: Pre-Production Origin Audit (HARD STOP)
- **07 Rules & Evidence** (`AGENT-14`) writes `GATE-14-PLAN-*.md` classifying every planned element as `EVIDENCE`, `OUR IDENTITY`, or `INVENTION`.
- **Zero `INVENTION` items allowed.** Any invention (e.g., HUD/counter overlay without Paulo approval) halts production immediately.

### Phase 2 — Production (Parallel Tracks, Routed by 01 Orchestrator)
Run up to 3 independent tracks concurrently (use `invoke_subagent` with `workspace: "inherit"` on remote VMs):
- **Track A — Visuals (03 Gemini/Veo Generation Engineer):**
  - *Primary (Zero API Key):* Native `generate_image` (`AspectRatio: "9:16"`, `ImagePaths` locked to `cast/block-v2/*.webp`), clean minimalist backgrounds, zero text/HUD/logos. Batch carefully within the 5h quota (~12–13 frames per episode burst).
  - *Optional Upgrade (Desktop Only, Zero API Key):* Paulo signs in via local Chrome (`agy --remote-control`) to Google Flow / Veo / Muse to generate full-motion 30fps `.mp4` clips and drops them into `scenes/`.
  - *Last Resort (Paid API — Paulo OK required):* `gemini-omni-1.2-flash` (~$0.07/s 720p, ~$0.104/s 1080p; NO Free Tier). Never call without explicit spend approval.
- **Track B — Voice & Timings (04 Voice & Audio Engineer):**
  - Run `ffprobe` + `ffmpeg silencedetect` on Muse's MP3.
  - Run local `faster-whisper` (`base.en`, CPU int8, `word_timestamps=True`, decoded via FFmpeg 16kHz numpy array to avoid PyAV bug) against Muse's audio.
  - Align Whisper timestamps to canonical script spelling/punctuation; save JSON + diff verification report (`whisper-verification.txt`).
- **Track C — Packaging Draft (12 Packaging & Analytics / `AGENT-09`):**
  - Draft title (= the rule), frame-1 visual spec, binge-order description, pinned next-rule comment, and required AI disclosure note. **Never post.**

### Phase 3 — Gate 11: Character Consistency Check (HARD STOP)
- **06 Character Consistency** (`AGENT-11`) extracts frames (all keyframes or 1s/mid/end frames of every video clip) and visually inspects every single image via `view_file` against `CAST-LOCK.md` + `cast/block-v2/*.webp`.
- Writes `GATE-11-*.md`. Rejects ANY scene with skin, eye, hair, build, age, or outfit drift or generated text/HUD. Regenerates ONLY the rejected scene(s). **Zero recoloring/faking old footage.**

### Phase 4 — Voice-First FFmpeg Assembly (05 FFmpeg Editor / `AGENT-07`)
- Trim leading silence so voice starts at **`0.00s`**.
- Tighten internal silences > `0.24s` down to `0.22s` (preserves Muse's voice speed & pitch while keeping pauses `≤ 0.25s` and WPM `~200`).
- Remap Whisper word timings sample-accurately through the tightened audio.
- Subdivide approved visuals into moving sub-shots (~1.5–1.65s average cut interval, `zoompan` push-in/pan + script-motivated shake/vignette, `1080×1920`, `30fps`, `setsar=1`).
- Generate bold ASS karaoke captions (`DejaVu Sans` Bold 60–62pt, yellow active highlight, thick black outline, `MarginV=210`, clear of mouth).
- **ZERO `drawbox`, ZERO `drawtext`, ZERO HUD/overlays** (Rule 15).
- Normalize audio `loudnorm=I=-14:TP=-1.5:LRA=11`, encode H.264 `yuv420p` AAC 160k `+faststart`.
- Verify with `ffprobe`, `volumedetect`, `silencedetect`, 12-frame contact sheet (`view_file`), and post-encode `faster-whisper` check.

### Phase 5 — Gate 14: Post-Cut Origin Audit (HARD STOP)
- **07 Rules & Evidence** (`AGENT-14`) inspects the contact sheet + build script (`GATE-14-CUT-*.md`) hunting for unauthorized overlays, HUDs, gibberish text, or unapproved props. Any `INVENTION` voids approval.

### Phase 6 — Gate 13: 10/10 Comparison Audit vs US Winners (HARD STOP)
- **08 QA & Master Gate** (`AGENT-13`) audits EVERY rule in `RULES-US.md` with measured timestamps, Whisper verbatim diff, WPM, max pause, cut interval, and contact sheet (`GATE-13-*.md`).
- **10/10 required** (all MANDATORY PASS; any STRONG deviation requires Agent 02 written exception). Fixable fails go back to Phase 4; unfixable gaps fail honestly.

### Phase 7 — Gate 10: Master Chief Scorecard
- **08 QA & Master Gate** (`AGENT-10`) runs ONLY after Gate 14 (Cut) = CLEAN and Gate 13 = 10/10 (if Gate 13 < 10/10, Master Chief records the honest scorecard and holds/rejects — never overrides Gate 13).
- Scores 10 categories (0–10) citing US benchmarks. **APPROVED ✅** requires avg `≥ 8.0`, none `< 6`, zero fatal flaws, Gate 14 CLEAN, and Gate 13 10/10. Max 3 rounds.

### Phase 8 — Git / GitHub Commit & Push (09 Git/GitHub Ops)
- Confirm MP4 size `< 50 MB` (GitHub warn threshold; hard limit `100 MB`; `git-lfs` NOT installed in VM).
- Scan staged files for secrets/tokens.
- Commit scenes, audio/timings, build script, contact sheet, gate reports, updated locks, and final `.mp4`; push to `origin main` and verify remote hash.

### Phase 9 — Paulo's Explicit OK (Final Human Gate)
- Report MP4 path, specs, honest gate scores (`14 / 11 / 14 / 13 / 10`), Master verdict, and any honest limitations (e.g., 2.5D keyframes vs 30fps lip-sync).
- **Do NOT post anywhere** until Paulo explicitly approves.

## Future Episode Template (Episode 2+)
1. Wait for Muse MP3 + script markdown (or draft script with `AGENT-08` for Muse to record).
2. Check 5h `generate_image` quota BEFORE starting so all ~12–13 unique scene beats map 1:1 to Muse's script (zero missing props like bus/boss).
3. Run Phases 1 → 9 identically.

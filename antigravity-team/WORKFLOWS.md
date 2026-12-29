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

### Phase 3 — Gate 11: Character Consistency & Block L2 Style Check (HARD STOP)
- **06 Character Consistency** (`AGENT-11`) inspects every frame side-by-side via `view_file` against `cast/block-v2/milo-block-v2-white-blue-eyes.webp` (and `maya/mr-brooks/rosa-block-v2.webp`).
- **Rounded/Pixar drift = FATAL STYLE DRIFT → immediate reject, count the redo, regenerate only that scene.** Zero recoloring old footage.

### Phase 4 — Voice-First FFmpeg Assembly (05 FFmpeg Editor / `AGENT-07`)
- Voice starts at **`0.000s`**, internal pauses `> 0.24s` tightened cleanly to `≤ 0.22s`, `~200 wpm`, ~1.5s moving cuts, **bold `74pt` ASS karaoke captions** (`Outline=6`, `MarginV=225`, clear of mouth), `loudnorm=I=-14:TP=-1.5:LRA=11`, **ZERO `drawbox`/`drawtext`/HUD**.
- Verify with `ffprobe`, `volumedetect`, `silencedetect`, 12-frame contact sheet (`view_file`), and post-encode `faster-whisper`.

### Phase 5 — Gate 14: Post-Cut Origin Audit (HARD STOP)
- **07 Rules & Evidence** (`AGENT-14`) inspects contact sheet + build script (`GATE-14-CUT-*.md`). Zero `INVENTION` items allowed.

### Phase 6 — Gate 13: 10/10 Comparison Audit vs US Winners (HARD STOP)
- **08 QA & Master Gate** (`AGENT-13`) checks EVERY rule in `RULES-US.md` (Rule 4 fails on ANY rounded/Pixar style drift). **10/10 required.**

### Phase 7 — Gate 10: Master Chief Scorecard
- Runs ONLY after Gate 14 = `CLEAN` and Gate 13 = `10/10`. Avg `≥ 8.0`, none `< 6`, zero fatal flaws (style drift = fatal). Max 3 rounds.

### Phase 8 — Git / GitHub Commit & Push (09 Git/GitHub Ops)
- Check `< 50 MB`, secret-scan staged files, commit & push to `origin/main`, verify remote hash.

### Phase 9 — Muse YES/NO Loop → Paulo's Explicit OK
- Report finished MP4 + specs + honest gate scores (`14/11/14/13/10`) to **Muse for YES/NO approval** (loop until Muse approves). **Only Paulo approves posting, spending, or account changes.**

## Future Episode Template (Episode 2+)
1. Wait for Muse MP3 + script markdown (or draft script with `AGENT-08` for Muse to record).
2. Check 5h `generate_image` quota BEFORE starting so all ~12–13 unique scene beats map 1:1 to Muse's script (zero missing props like bus/boss).
3. Run Phases 1 → 9 identically.

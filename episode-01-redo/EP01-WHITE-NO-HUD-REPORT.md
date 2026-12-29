# Episode 01 — White, Blue-Eyed Milo, NO HUD (Native Voice-First Edition)

- **Date:** 2026-12-29
- **Status:** **v1 NOT APPROVED ❌ (Fatal Block Level 2 style drift caught by Muse/Agent 14)** — **v2 staged**, waiting for Pro 5h `gemini-nano-banana-3` quota reset (`~16:45 PST / 21:45 BRT / 00:45 UTC`). Nothing posted.
- **v1 Final Video (superseded, do NOT post):** `episode-01-redo/what-if-phone-battery-life-bar-ep01-white-no-hud.mp4`
- **Specs:** `45.30s` · `1080×1920` · `30fps` · H.264 / AAC `48kHz` · `16.90 MB` · `mean -16.8 dB` / `max -1.3 dB`
- **Script:** `episode-01-redo/SCRIPT-EP01-OPTION-C.md` (158 words, Option C)
- **Voice:** `voices/milo-ep01-narration-muse-voice-v2.mp3` (locked Muse dubbing per `voices/VOICES.md`; `0.000s` start, pauses tightened to `≤ 0.218s`, `209.6 wpm`, post-encode `faster-whisper` verbatim verified)
- **Visual Route:** Antigravity native `generate_image` (`gemini-nano-banana-3`, **NO API key**, 13/15 keyframes generated before 5h quota hit `retry after 4h58m58s`) + FFmpeg `zoompan`/shake/vignette (**34 moving sub-shots**, `1.33s` avg cut interval). **Zero HUD/counters/overlays.**

## Gate Summary (v1 — Voided on Fatal Block Level 2 Style Drift)
| Gate | Report | Score / Result |
|---|---|---|
| **14 (Pre-Prod)** | [GATE-14-PLAN-EP01-WHITE-NO-HUD.md](GATE-14-PLAN-EP01-WHITE-NO-HUD.md) | **CLEAN ✅** (`0` INVENTIONS — v1 plan) |
| **11 (Characters)** | [GATE-11-EP01-WHITE-NO-HUD.md](GATE-11-EP01-WHITE-NO-HUD.md) | **VOIDED / REJECTED ❌** (white/blue-eyed identity OK, but rounded Pixar-like 3D style drift) |
| **14 (Post-Cut)** | [GATE-14-CUT-EP01-WHITE-NO-HUD.md](GATE-14-CUT-EP01-WHITE-NO-HUD.md) | **CLEAN ✅** (`0` INVENTIONS, zero HUD) |
| **13 (vs USA)** | [GATE-13-EP01-WHITE-NO-HUD.md](GATE-13-EP01-WHITE-NO-HUD.md) | **`15/16 — NOT 10/10 ❌`** (Rule 4 FAIL — fatal style drift) |
| **10 (Master Chief)** | [GATE-10-EP01-WHITE-NO-HUD.md](GATE-10-EP01-WHITE-NO-HUD.md) | **REJECTED / NOT APPROVED ❌** (previous `8.5 / 10 APPROVED` voided due to fatal style drift) |

## Episode 1 v2 — Muse Decisions Registered (2026-12-29)
1. **Option A resolved by Muse (Paulo delegated YES/NO loop):** Muse generated and approved the new true cube-head Milo reference (`milo-block-v2-cube-locked.webp`: front/side/back/close turnarounds, white, blue eyes, flat sides, rectangular body). Download link arrives in the next message; once received, `CAST-LOCK.md`, `MILO-LOCK.md`, `LEIA-TUDO.md`, and `AGENTS.md` will be updated to lock it as the **only** Milo reference. `milo-block-v2-white-blue-eyes.webp` is **RETIRED — DO NOT USE** for any scene generation.
2. **Caption spec APPROVED by Muse:** `74pt` bold yellow/white `\kf` karaoke (`Outline=6`, `Shadow=2`, `MarginV=225`), already implemented in `edit/build_ep01_v2_block2.py`.
3. **Gate 14 v2 status:** **`0` active `INVENTION`s** (Maya dual-ref workaround removed); tracked in [GATE-14-PLAN-EP01-V2-BLOCK2.md](GATE-14-PLAN-EP01-V2-BLOCK2.md) and [V2-QUOTA-TRACKER.md](V2-QUOTA-TRACKER.md).
4. **Window 2 execution plan (`9` primary + `4` redo slots = `13` total):** Ready to run as soon as (a) `milo-block-v2-cube-locked.webp` is downloaded and locked, and (b) the Pro 5h quota resets (`~16:45 PST / ~21:45 BRT / ~00:45 UTC`). Strict single-ref cube-locked generation → Gate 11 side-by-side check rejecting any rounded/Pixar drift → `build_ep01_v2_block2.py` → Gates `14 → 13 → 10` → commit & push → Muse YES/NO. No API keys, no spending, no posting.

## Honest Limitations & Optional Upgrades
1. **2.5D keyframes vs. 30fps lip-sync:** Antigravity has NO built-in `generate_video` tool on any surface (Remote Cloud VM or Desktop App/CLI/IDE/SDK). For full 30fps lip-synced clips without an API key, Paulo can use his Desktop Chrome login (`agy --remote-control`) on Google Flow / Veo / Muse and drop `.mp4` clips into the pipeline.
2. **Quota hit at image #14 (Window 1):** `gemini-nano-banana-3` hit its 5-hour cap (`retry after 4h58m58s`), leaving 13 unique keyframes in v1 (`s05_b1.jpg` reused for closing beat; `"bus"`/`"boss"` lines represented by Milo running/slumped shots). Window 2 solves this with 9 exact Option C scenes + 4 reserved redo slots.
3. **Framing/caption polish notes:** v1 left phone edge slightly clipped at `1.32s` and curls near top edge at `39.07s`; v2 adds generous safe margins and upgrades captions from `62pt` to Muse-approved `74pt` bold yellow/white `\kf` karaoke (`Outline=6`, `Shadow=2`, `MarginV=225`).
4. **Nothing posted anywhere.** Posting requires Paulo's explicit OK.


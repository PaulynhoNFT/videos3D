---
description: Canonical always-on rules, cast locks, gate pipeline, and native agent roster for US Viral Squad 2027 (videos3D).
---

# US Viral Squad 2027 — Antigravity Workspace Rules (`AGENTS.md`)

> **Precedence:** `LEIA-TUDO.md` and Paulo's latest explicit decisions override every older document in this repository. Report conflicts instead of guessing.

## 1. Mission & Non-Negotiable Decisions (`LEIA-TUDO.md`, 2026-12-29)
1. **Format:** Original English *"What If You…?"* Block Level 2 animated story Shorts for the **US market (2027)**. Format only from US winners; NEVER copy logos, face decals, studs, avatar items, scripts, music, or footage.
2. **Locked Cast (`CAST-LOCK.md` + `MILO-LOCK.md` + `cast/block-v2/`):**
   - **Milo (hero):** **WHITE light skin, BIG BRIGHT BLUE EYES**, short dark tight curls, thick brows, light chin stubble, teal hoodie + white tee neck, dark blue cuffed jeans, white square-toe sneakers, orange backpack, plain black blank-screen phone. Reference ONLY: `cast/block-v2/milo-block-v2-cube-locked.webp` (`milo-block-v2-white-blue-eyes.webp` **RETIRED — DO NOT USE**).
   - **Maya / Mr. Brooks / Rosa:** locked in `CAST-LOCK.md`, references in `cast/block-v2/`. Height: `Mr. Brooks > Milo ≈ Maya > Rosa`. Nobody changes weight, hair, skin, eyes, face, age, or outfit colors. Ever.
3. **Strict Block Level 2 Style (FATAL FLAW IF DRIFTED):** Square cube head with flat vertical sides & crisp beveled corners, flat-sided rectangular torso/arms/legs, chunky block hands, matte flat signature colors, original expressive face. **NOT rounded, NOT Pixar, NOT Disney, NOT realistic proportions.** Rounded/Pixar drift = **explicit FATAL FLAW** rejected at Gates 11, 13 (Rule 4 FAIL), and 10.
4. **No HUD / No Inventions (Agent 14):** Pilot battery HUD was an `INVENTION` and is **banned**. Every element must be `EVIDENCE` (sourced US winners), `OUR IDENTITY` (Paulo-approved), or `INVENTION` (banned).
5. **Official Locked Voices (`voices/VOICES.md`):** Muse dubbing IS the official voice (Milo `milo-ep01-narration-muse-voice-v2.mp3`, Maya, Mr. Brooks, Rosa). **Voice-first production.** No TTS and no API key for voice. Verify verbatim locally with `faster-whisper`.
6. **Pro Plan Limits — No API Keys, No Spending:** Use Antigravity Pro plan limits natively (`generate_image` = `gemini-nano-banana-3`, observed cap ~13 images/5h). Wait for quota resets instead of asking for API keys. Never spend money or enable overages without Paulo.
7. **Muse YES/NO Loop & Posting Gate:** Muse directs how it must be done and approves **YES or NO** in a loop after Gate 10 until consistency & standard are achieved. **Paulo alone approves posting, spending, and account changes.** Never post anything anywhere.
8. **Mandatory Gate Order (zero skipping):**
   `14 (plan) → production → 11 (characters + Block L2 style) → 14 (cut) → 13 (10/10 vs USA) → 10 (Master Chief: avg ≥8.0, none <6, zero fatal) → Muse (YES/NO loop) → Paulo (posting/spending)`.

## 2. Native Antigravity Agents (`.agents/agents/` — 26 subagents)
Invoke via `invoke_subagent` (or `/agents` in CLI / Subagents panel in App). `agy-01-orchestrator` is also selectable as a `mainAgent`.
- **US Viral Squad (14):** `squad-01-trend-scout`, `squad-02-format-strategist`, `squad-03-production-architect`, `squad-04-format-reverse-engineer`, `squad-05-tech-stack-engineer`, `squad-06-casting-voice-director`, `squad-07-video-editor`, `squad-08-script-hook-writer`, `squad-09-packaging-analytics`, `squad-10-master-chief`, `squad-11-character-consistency-guardian`, `squad-12-us-rules-archivist`, `squad-13-comparison-auditor`, `squad-14-anti-error-guardian`.
- **Antigravity Specialists (12):** `agy-01-orchestrator`, `agy-02-platform-expert`, `agy-03-generation-engineer`, `agy-04-voice-audio-engineer`, `agy-05-ffmpeg-editor`, `agy-06-character-consistency`, `agy-07-rules-evidence`, `agy-08-qa-master-gate`, `agy-09-git-github-ops`, `agy-10-cost-quota-manager`, `agy-11-us-research`, `agy-12-packaging-analytics`.

## 3. Native Workspace Skills (`.agents/skills/` — 3 skills)
- `us-viral-episode-pipeline` — End-to-end voice-first episode orchestration (`14 → prod → 11 → 14 → 13 → 10 → Muse → Paulo`).
- `block-level-2-consistency-gate` — Strict Gate 11 side-by-side identity + cube-head Block Level 2 verification.
- `gate-14-origin-audit` — Pre-production & post-cut Agent 14 Origin Table audit (`EVIDENCE` / `OUR IDENTITY` / `INVENTION`).

## 4. Current Live Note (2026-12-29)
- **Episode 1 v1** was **NOT APPROVED ❌** by Muse (rounded Pixar-like 3D style drift). Gate reports voided.
- **Episode 1 v2** is staged and **ready to execute** (`episode-01-redo/GATE-14-PLAN-EP01-V2-BLOCK2.md`, `0` active `INVENTION`s; `cast/block-v2/milo-block-v2-cube-locked.webp` saved, verified & locked; `74pt` bold yellow/white `\kf` karaoke captions approved; `V2-QUOTA-TRACKER.md`; `edit/build_ep01_v2_block2.py`), waiting ONLY for `gemini-nano-banana-3` 5h reset (`~16:45 PST / ~21:45 BRT / ~00:45 UTC`).
- **Platform honesty:** Remote VMs support `workspace: "inherit"` only (`branch`/`share` unsupported); no built-in `generate_video` tool exists on any Antigravity surface; automatic Knowledge Items programmatic schema / 2.x KI UI editing = `UNVERIFIED`.

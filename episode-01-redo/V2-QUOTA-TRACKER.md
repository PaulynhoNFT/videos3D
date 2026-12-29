# Episode 1 v2 — Antigravity Pro Plan Image Quota Tracker

Rule (Paulo, 2026-12-29): **Use Antigravity Pro plan limits natively. No API keys, no spending, wait for quota reset instead of asking for keys.**

## Window 1 — Exhausted (Episode 1 v1)
- **Model:** `gemini-nano-banana-3` (built-in `generate_image`, zero API key)
- **Usage:** **`13 / 13`** successful images (`11:45:25 – 11:46:41 PST` / `19:45:25 – 19:46:41 UTC`)
- **Exact Quota Error:** `generic::resource_exhausted: Quota exceeded for model gemini-nano-banana-3: retry after 4h58m58.365951815s` (logged `11:46:27 PST` / `19:46:27 UTC`)
- **Estimated Reset Time:** **`2026-12-29 ~16:45 PST` / `~21:45 BRT` / `2026-12-30 ~00:45 UTC`**
- **Outcome:** v1 later **NOT APPROVED** by Muse (rounded Pixar-like 3D style drift).

## Window 2 — Planned (Episode 1 v2, Strict Block Level 2)
- **Total Budget:** **`13` image calls max** (matching observed 5h cap)
  - Primary scenes (`v2_s01_hook.jpg` … `v2_s09_closing_question.jpg`): **`9` calls**
  - Reserved Gate 11 style-drift redo slots: **`4` calls**
  - **Milo Reference (Option A resolved by Muse, 0 Pro quota spent on ref):** `cast/block-v2/milo-block-v2-cube-locked.webp` — **SAVED, VERIFIED & LOCKED ON DISK ✅** (`114 KB`, `1125×2000` WebP, SHA-256 `ccc87ffb…`; front/side/back/close turnarounds, white, blue eyes, flat sides, rectangular body; replaces `milo-block-v2-white-blue-eyes.webp`, which is **RETIRED — DO NOT USE**). Full `9` primary + `4` Gate 11 redo slots = `13` calls preserved for Episode 1 v2 scenes.
  - **Caption Spec (APPROVED by Muse 2026-12-29):** `74pt` bold yellow/white `\kf` karaoke (`Outline=6`, `Shadow=2`, `MarginV=225`), already implemented in `edit/build_ep01_v2_block2.py`.
- **Status:** **WAITING ONLY FOR 5H PRO QUOTA RESET (`~16:45 PST / ~21:45 BRT / ~00:45 UTC`).** Do NOT call `generate_image` yet; NEVER generate scenes with `milo-block-v2-white-blue-eyes.webp`.
- **Pre-production readiness:** Gate 14 plan CLEAN (`GATE-14-PLAN-EP01-V2-BLOCK2.md`, **`0` active `INVENTION`s**), live Agent 14 proof run, lock files synced (`CAST-LOCK.md`, `MILO-LOCK.md`, `LEIA-TUDO.md`, `AGENTS.md`, 26 native agents, `block-level-2-consistency-gate` skill), and `edit/build_ep01_v2_block2.py` (`74pt` approved captions, generous framing, zero HUD) syntax-verified.

## Redo Counter (Populate During Window 2)
| Scene | Take #1 Result | Deviation (if rejected) | Redo Take # | Final Status |
|---|---|---|---|---|
| `v2_s01_hook.jpg` | PENDING | — | — | PENDING |
| `v2_s02_messages_97.jpg` | PENDING | — | — | PENDING |
| `v2_s03_bus_82.jpg` | PENDING | — | — | PENDING |
| `v2_s04_boss_60.jpg` | PENDING | — | — | PENDING |
| `v2_s05_lunch_35.jpg` | PENDING | — | — | PENDING |
| `v2_s06_charger_corner.jpg` | PENDING | — | — | PENDING |
| `v2_s07_panic_20_10.jpg` | PENDING | — | — | PENDING |
| `v2_s08_airplane_mode.jpg` | PENDING | — | — | PENDING |
| `v2_s09_closing_question.jpg` | PENDING | — | — | PENDING |

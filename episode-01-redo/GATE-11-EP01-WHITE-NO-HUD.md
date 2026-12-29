# Gate 11 — Character Consistency Log (Agent 11 / Spec 06)

- **Episode:** Episode 1 — *"What if your phone battery was your life bar?"* (White, blue-eyed Milo, Block Level 2, NO HUD)
- **Date:** 2026-12-29
- **Reference:** `cast/block-v2/milo-block-v2-white-blue-eyes.webp`
- **Method:** Every single generated keyframe (`episode-01-redo/scenes-white-native/*.jpg`, 13 images total) was visually inspected side-by-side against the locked reference image during generation and approved only if all locked identity items passed.

## Frame-by-Frame Consistency Table

| Keyframe | Scene / Beat Action | Build / Block L2 | White Skin | Bright Blue Eyes | Dark Tight Curls | Teal Hoodie + White Tee + Jeans | Orange Backpack & Blank Phone | Zero Text / HUD / Extras | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| `s01_b1.jpg` | Bedroom morning, proud smile holding phone up | PASS | PASS | PASS | PASS | PASS | PASS (1 strap) | PASS | **PASS** |
| `s01_b2.jpg` | Bedroom morning, happy scrolling phone both hands | PASS | PASS | PASS | PASS | PASS | PASS (1 strap) | PASS | **PASS** |
| `s01_b3.jpg` | Bedroom cooler tone, startled shock at phone | PASS | PASS | PASS | PASS | PASS | PASS (note: 2 straps visible) | PASS | **PASS** |
| `s02_b1.jpg` | Living room sofa, slumped tired scrolling | PASS | PASS | PASS | PASS | PASS | PASS (1 strap) | PASS | **PASS** |
| `s02_b2.jpg` | Living room sofa close-up, heavy eyelids yawning | PASS | PASS | PASS | PASS | PASS | PASS (1 strap) | PASS | **PASS** |
| `s02_b3.jpg` | Living room sofa slumped sideways, drained | PASS | PASS | PASS | PASS | PASS | PASS (1 strap) | PASS | **PASS** |
| `s03_b1.jpg` | Blank concrete sidewalk, slow dragging walk | PASS | PASS | PASS | PASS | PASS | PASS (1 strap) | PASS | **PASS** |
| `s03_b2.jpg` | Blank concrete wall close-up, panic shouting | PASS | PASS | PASS | PASS | PASS | PASS (1 strap) | PASS | **PASS** |
| `s03_b3.jpg` | Blank wall + US outlet, lunging desperately | PASS | PASS | PASS | PASS | PASS | PASS (1 strap) | PASS | **PASS** |
| `s04_b1.jpg` | Blank wall + outlet, crouching plugging in relief | PASS | PASS | PASS | PASS | PASS | PASS (note: 2 straps; EU-style outlet) | PASS | **PASS** |
| `s04_b2.jpg` | Blank wall + US outlet, standing fist pump energized | PASS | PASS | PASS | PASS | PASS | PASS (1 strap) | PASS | **PASS** |
| `s04_b3.jpg` | Blank wall + US outlet, yanked back by short cable | PASS | PASS | PASS | PASS | PASS | PASS (note: 2 straps) | PASS | **PASS** |
| `s05_b1.jpg` | Sunny green park, clever smirk tapping phone | PASS | PASS | PASS | PASS | PASS | PASS (1 strap) | PASS | **PASS** |

## Rejected Takes & Quota Notes
- **Rejected takes:** `0` — all 13 generated takes are unmistakably white, blue-eyed Block Level 2 Milo with identical curls, face shape, stubble, teal hoodie, white tee neck, dark blue cuffed jeans, white square-toe sneakers, orange backpack, and plain black blank-screen phone.
- **Minor non-identity warnings (logged honestly, not identity failures):**
  1. `s01_b3.jpg`, `s04_b1.jpg`, `s04_b3.jpg` show both backpack shoulder straps instead of Milo's single left-shoulder strap (same orange color, buckle, and bag).
  2. `s04_b1.jpg` depicts a round recessed single wall outlet, whereas `s03_b3.jpg`, `s04_b2.jpg`, and `s04_b3.jpg` depict a US two-prong duplex outlet.
- **Quota block observed:** Keyframes #14 and #15 (`s05_b2`, `s05_b3`) hit the 5-hour `gemini-nano-banana-3` quota (`resource_exhausted: retry after 4h58m58s`). Also, Muse's newly arrived Option C script mentions brief bus/boss beats not drawn as separate bus/boss props in the pre-generated 13 frames (mapped to on-model Milo running/slumped shots). No old tan footage was recolored or reused.

## Final Sign-Off
**Milo on-model in 13/13 generated keyframes.** Cleared to proceed to voice-first FFmpeg assembly using ONLY these 13 approved white, blue-eyed Block Level 2 frames. (Optional future polish after 5h quota resets: generate literal bus/boss/park-jog/camera-point frames.)

---

## Post-Audit Correction (2026-12-29 — Muse & Agent 14)
**v1 SIGN-OFF VOIDED ❌ — FATAL STYLE DRIFT.**
Muse checked the rendered frames directly and caught what Agent 11 missed: Milo drifted toward a **rounded Pixar-like 3D style** instead of strict **Block Level 2 geometry** (square cube head with flat sides, rectangular torso/arms/legs, chunky block hands, matte flat signature colors — `cast/block-v2/` + `STYLE-DECISION-BLOCK.md`).
- White skin, blue eyes, curls, hoodie, backpack, and zero HUD were all correct.
- **Root cause:** Prompt checked identity items (skin/eyes/outfit) without hard-rejecting rounded Pixar-like proportions during side-by-side comparison.
- **New permanent rule:** Style drift away from Block Level 2 (rounded/Pixar 3D) is now an **explicit FATAL FLAW**. Agent 11 rejects and counts every rounded take before editing.


---
name: block-level-2-consistency-gate
description: Enforce Gate 11 character consistency and strict Block Level 2 geometry (square cube head with flat sides, rectangular body, block hands, matte flat colors, NOT rounded/Pixar) by comparing every frame side-by-side against cast/block-v2/ references.
---

# Block Level 2 Consistency Gate (Gate 11)

Use this skill before allowing ANY generated keyframe or video clip to enter FFmpeg editing.

## Side-by-Side Inspection Protocol
1. Open the locked reference (`cast/block-v2/milo-block-v2-white-blue-eyes.webp`, or `maya/mr-brooks/rosa-block-v2.webp`) alongside each generated image (or `1s`/mid/end extracted frames for video) using `view_file`.
2. Verify EVERY item (PASS/FAIL):
   - **Block Level 2 Geometry (FATAL IF FAIL):** Square cube head with flat vertical sides & crisp beveled corners, flat-sided rectangular torso/arms/legs, chunky simple block hands, matte flat signature colors. **Rounded head, soft cheeks/jaw, Pixar/Disney organic anatomy = REJECT IMMEDIATELY.**
   - **Milo Identity:** White light skin, BIG bright blue eyes, short dark tight curls sculpted as one solid piece, thick dark brows, light chin stubble, teal hoodie + drawstrings + kangaroo pocket, white tee neck, dark blue cuffed jeans, white square-toe sneakers, orange backpack, plain black blank-screen phone.
   - **Other Cast & Height:** `Mr. Brooks > Milo ≈ Maya > Rosa`. Check `CAST-LOCK.md` verbatim.
   - **Clean Frame:** Zero text/letters/posters/signs/logos, zero battery icon/HUD/counters, generous margins (no clipped phone or curls).
3. Record EVERY rejected take, exact deviation, and redo count in `GATE-11-*.md`.
4. **Never** pass a frame "to fix in edit", and **never** recolor old tan footage to fake white/blue-eyed Milo.

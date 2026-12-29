# Episode 01 — White Milo, no HUD: BLOCKED at generation (2026-12-29)

Order (Paulo): redo episode 1 with the new Milo (white, blue eyes) and NO battery/HUD on top.
Result: **video not produced yet — generation limit reached.** Nothing posted.

## What happened
All 5 scene generations (one per scene, reference `cast/block-v2/milo-block-v2-white-blue-eyes.webp` attached to each) were refused by the video tool: weekly video limit for the last 7 days reached (429, video_daily_budget_exhausted). **Successful generations used: 0 of 6.** Per instructions the calls were not retried.

No workaround was faked: recoloring the previous tan/brown-eyes episode in editing would fail Agent 11's character lock and was not done.

## Ready to run the moment the limit resets
- Scene prompts: written and attempted exactly as specified — same 5 exact lines, white/blue-eyes Milo Block Level 2, clean backgrounds, no text/HUD/battery icon/percentage anywhere, rule shown in action + captions.
- Edit script ready: `edit/build_ep01_white_no_hud.py` (adapted from build_ep01.py, HUD drawbox/drawtext removed and verified zero HUD references, punch-ins ~1.67s, karaoke captions, voice-at-0 trim, loudnorm, output `what-if-phone-battery-life-bar-ep01-white-no-hud.mp4`). It expects the 5 scenes as `scenes-white/scene01-hook-white.mp4` … `scene05-airplane-mode-white.mp4`; rename generated files to those names (or edit the list) before running. Caption timings in the script are carried from the previous cut and must be re-checked with silencedetect against the new scenes' speech.
- Gates pending, in order: Agent 11 frame check (white + blue eyes every scene) → Agent 13 audit (12 rules; rule 15 now = no HUD; rule 12 voice still expected FAIL until locked TTS/verified lines) → Agent 10 Master Chief scorecard (approval requires Agent 13 at 10/10).

## Next step
When the weekly video limit resets (or Paulo chooses another generation route), generate the 5 scenes, run the edit script, then gates 11 → 13 → 10. Posting still needs Paulo's OK + Agent 09 packaging.

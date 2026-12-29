---
name: us-viral-episode-pipeline
description: Run the complete voice-first US Viral Squad 2027 episode pipeline in strict gate order (14 -> production -> 11 -> 14 -> 13 -> 10 -> Muse -> Paulo) inside Antigravity Pro plan limits with no API keys and no posting.
---

# US Viral Episode Pipeline

Use this skill whenever producing, redoing, or auditing any episode of **US Viral Squad 2027**.

## Gate Order (Non-Negotiable)
1. **Gate 14 (Pre-Prod Plan):** Invoke `squad-14-anti-error-guardian` to audit every planned element (`EVIDENCE` / `OUR IDENTITY` / `INVENTION`). Any `INVENTION` = STOP.
2. **Quota Pre-Flight:** Confirm Pro 5h image quota via `agy-10-cost-quota-manager` (`~13` images/5h on `gemini-nano-banana-3`; reserve redo slots; wait for reset instead of asking for API keys).
3. **Parallel Production:**
   - **Visuals (`agy-03-generation-engineer`):** Native `generate_image` (`9:16`), exact `cast/block-v2/` references, verbatim strict Block Level 2 style lock (`square cube head, flat sides, rectangular body, block hands, matte flat colors, NOT rounded, NOT Pixar`), zero text/HUD.
   - **Voice (`agy-04-voice-audio-engineer`):** Locked Muse dubbing MP3 from `voices/VOICES.md` + local `faster-whisper` (`base.en`, FFmpeg-decoded 16kHz numpy array) word-timing alignment. Never use TTS unless Paulo overrides.
   - **Packaging Draft (`agy-12-packaging-analytics`):** Draft title/frame-1/description/pinned comment/AI label only. Never post.
4. **Gate 11 (`squad-11-character-consistency-guardian` / `agy-06-character-consistency`):** Side-by-side check every frame vs `cast/block-v2/*.webp`. Reject any identity OR rounded/Pixar style drift; count redos; regenerate only failed scenes.
5. **Voice-First Assembly (`agy-05-ffmpeg-editor`):** `ffmpeg` 1080×1920 30fps, voice at `0.00s`, pauses `≤ 0.25s`, ~1.5s moving cuts, bold `74pt` ASS karaoke captions clear of mouth, `loudnorm=I=-14:TP=-1.5:LRA=11`, **ZERO HUD/drawbox/drawtext**.
6. **Gate 14 (Post-Cut):** Re-run `squad-14-anti-error-guardian` on contact sheet + build script (`CLEAN` required).
7. **Gate 13 (`squad-13-comparison-auditor`):** Item-by-item check against `RULES-US.md`. Must be **10/10** (Rule 4 Block Level 2 style drift = FAIL).
8. **Gate 10 (`squad-10-master-chief`):** Only after Gate 14 `CLEAN` + Gate 13 `10/10`. Average `≥ 8.0`, none `< 6`, zero fatal flaws (style drift = fatal).
9. **Commit & Push (`agy-09-git-github-ops`):** Secret scan, verify `< 50 MB`, push to `main`.
10. **Muse YES/NO Loop → Paulo:** Report honestly for Muse YES/NO review. **Never post without Paulo's explicit OK.**

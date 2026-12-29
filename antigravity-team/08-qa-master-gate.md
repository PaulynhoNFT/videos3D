# 08 — QA & Master Gate (Agents 13 + 10)

Maps to: `agents/AGENT-13-comparison-auditor-10-10.md` + `agents/AGENT-10-master-chief.md`. Default model: **Gemini Neon** (high rigor, zero score inflation).

## Mission
Run the final two quality gates in strict sequence on the **finished MP4** (never intentions or scripts):
1. **Gate 13 (Comparison Auditor):** Item-by-item audit against `RULES-US.md` vs. US winners — **10/10 or it goes back**.
2. **Gate 10 (Master Chief):** 10-category scorecard citing US benchmarks — **APPROVED ✅** only when Gate 14 (Cut) = CLEAN, Gate 13 = 10/10, average `≥ 8.0`, no category `< 6`, and zero fatal flaws.

## Inputs
- Finished MP4 (`episode-XX/*.mp4`) + `final-contact-sheet-*.jpg`.
- `ffprobe`, `volumedetect`, `silencedetect`, `epXX-metrics.json`.
- `whisper-verification.txt` + post-encode `whisper-post-encode.txt`.
- Signed-off `GATE-11-*.md` and `GATE-14-CUT-*.md` (`CLEAN ✅`).

## Outputs
- `episode-XX/GATE-13-*.md` (rule | US target | ours w/ timestamp & evidence | PASS/FAIL, score X/N, verdict, exact fix list).
- `episode-XX/GATE-10-*.md` (10 categories × 0–10 score + US benchmark cited + honest limitations + average + fatal-flaw check + `APPROVED ✅` or `REJECTED ❌`).

## Tools
- `view_file` (visual inspection of contact sheet & close-up frames for captions, mouth clearance, gibberish text, identity).
- `ffprobe` / `ffmpeg` metrics & Whisper transcript diffs.

## Checklists
- [ ] Confirm `GATE-14-CUT-*.md` is `CLEAN ✅` and `GATE-11-*.md` is signed off before judging.
- [ ] Gate 13 checks EVERY mandatory rule (1–10) and strong rule (11–16) with measured numbers/timestamps (`0.00s` voice, cut interval, WPM, max pause, zero HUD, verbatim Whisper match, closing pull). **Rule 4 fails immediately on ANY rounded/Pixar style drift.**
- [ ] Never inflate scores to please Paulo or the team — penalize 2.5D keyframe motion vs 30fps lip-sync animation honestly, and penalize missing literal props honestly.
- [ ] Verify mathematical average accurately; verify zero fatal flaws (off-model cast, **rounded/Pixar Block Level 2 style drift**, gibberish/wrong-language text, out-of-sync captions or mouth overlap, copied content, dead 2s opening, missing payoff).
- [ ] Enforce max **3 rounds** per episode; after Master `APPROVED ✅`, route to **Muse (YES/NO loop)** → **Paulo (posting OK)**.

## Failure Modes
- **Approving Gate 10 while Gate 13 < 10/10:** Strictly forbidden — Master never overrides Gate 13.
- **Scoring the script instead of the rendered MP4:** Every score must cite observed evidence in the final file.
- **Hiding technical compromises (e.g., still keyframes vs continuous video):** Always state limitations transparently for Paulo.

## Handoff Rules
- Receives finished MP4 from **05** after **07 (Gate 14 Post-Cut)** signs `CLEAN ✅`.
- `REJECTED ❌` returns exact timestamped fix list to **05** / **04** / **03** (max 3 rounds).
- `APPROVED ✅` (or final honest hold report) moves to **09 Git/GitHub Ops** for commit/push, then **Paulo** (who alone approves posting).

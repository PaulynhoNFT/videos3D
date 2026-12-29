# Gate 13 — Comparison Auditor vs. US Winners (`RULES-US.md`)

- **Episode:** Episode 1 — *"What if your phone battery was your life bar?"* (White, blue-eyed Milo, Block Level 2, Option C, **NO HUD**, Muse voice-first + native keyframes)
- **Date:** 2026-12-29
- **Auditor:** Agent 13 (Comparison Auditor — zero softening, exact measured evidence)
- **File Audited:** `episode-01-redo/what-if-phone-battery-life-bar-ep01-white-no-hud.mp4` (`45.30s`, `1080×1920`, `30fps`, `16.90 MB`, `mean -16.8 dB`, `max -1.3 dB`)
- **Pre-Check:** Gate 14 (Cut) = `CLEAN ✅` · Gate 11 = `13/13 ON-MODEL ✅`

## Item-by-Item Comparison Table (All 16 Applicable Rules from `RULES-US.md`)

| # | Rule (Grade) | US Target | Ours (Measured Evidence / Timestamp) | Verdict |
|---|---|---|---|---|
| 1 | Voice at 0.0s *(M)* | First word immediate, no intro/logo | `silencedetect`: `leading_silence=0.000s` (first `0.052s` trimmed) | **PASS** |
| 2 | Rule in line 1 *(M)* | Impossible rule first sentence | `0.00–2.40s`: *"What if your phone battery was your life bar?"* | **PASS** |
| 3 | Rule visible by 2s *(M)* | Rule acting on screen `≤ 2s`, hero big | `0.00–2.40s` (`1.32s` frame): Milo big centered holding phone + hook caption (no HUD per Rule 15) | **PASS** |
| 4 | Block look, instant genre *(M)* | Cube head, rectangular body, flat colors, frame 1 | Frame 1 (`1.32s`): Block Level 2 white blue-eyed Milo instantly recognizable muted | **PASS** |
| 5 | Word-by-word captions *(M)* | Bold, synced, clear of mouth, muted-readable | 49 ASS karaoke groups (`DejaVu Sans` Bold 62pt, yellow active, outline 5, `MarginV=210`), verified clear of mouth across all 12 frames | **PASS** |
| 6 | Original story *(M)* | Different/original, never copied | Original Option C script, original cast, original Muse voice, no music | **PASS** |
| 7 | Character lock *(M)* | Agent 11 sign-off on all frames | `GATE-11-EP01-WHITE-NO-HUD.md`: 13/13 frames PASS white/blue-eyes Milo | **PASS** |
| 8 | No generated text *(M)* | Zero gibberish signs/posters/letters | Verified across all 12 contact-sheet frames: completely blank walls & clean park | **PASS** |
| 9 | Payoff + pull *(M)* | Twist/payoff + closing question | `32.39–45.24s`: airplane mode → survived day → *"do I charge first, or do I live first? What would you do?"* | **PASS** |
| 10 | Gate order *(M)* | `14 → prod → 11 → 14 → 13 → 10 → Paulo` | Strictly followed; nothing posted | **PASS** |
| 11 | Fast cuts ~1.5s *(S)* | New shot `~1.5s`, every shot moves | **34 moving sub-shots**, `1.33s` avg cut interval, continuous `zoompan` / shake / pan on every shot | **PASS** |
| 12 | Fast locked voice *(S)* | `~200 wpm`, pauses `≤ 0.25s`, locked voice, exact lines | Locked Muse voice (`voices/VOICES.md`); **158 words / 45.24s = `209.6 wpm`**; `max_internal_pause = 0.218s` (≤0.25s); post-encode `faster-whisper` confirms verbatim delivery (only numerals vs words + `bus`/`buzz` phonetic) | **PASS** |
| 13 | Twist rhythm *(S)* | Escalation every 15–20s; ~75% flip | Drains at `8s/12s/16s/19s` → short-cable trap `22–26s` → panic/dark edges `27–32s` → airplane-mode flip `32.4s` (~72%) → payoff + question `37–45s` | **PASS** |
| 14 | Length *(S)* | Shorts `45–65s` | **`45.30s`** (inside `45–65s` with zero exceptions!) | **PASS** |
| 15 | No HUD by default *(S)* | Zero battery HUD/counters/overlays | Visually verified 0 HUD/drawbox/drawtext across all 12 frames & script | **PASS** |
| 16 | Max 2 named chars *(S)* | `≤ 2` named chars in close-up | Solo Milo throughout, zero background extras | **PASS** |

## Score & Honest Notes
- **Gate 13 Score: `16/16` (equiv. `10/10` on `RULES-US.md` checklist)** — **PASS ✅**
- *Non-blocking visual polish notes (logged honestly for Agent 10 & future episodes — do NOT fail rulebook items above):*
  - At `1.32s`, Milo's raised phone slightly clips at the left border during the tight hook zoom-in; at `39.07s` (`s04_b2.jpg`), the top of Milo's curls is tight against the top edge.
  - Because `gemini-nano-banana-3` hit its 5h quota at image #14, the visual track uses **2.5D animated keyframes** (13 distinct poses + FFmpeg motion) rather than continuous 30fps lip-synced AI video, and Muse's brief `"bus"`/`"boss"` lines are carried by Milo running/slumped shots rather than literal bus/boss props.
  - Captions at `62pt` are readable and clean, though `72–76pt` would match top US Shorts boldness even more strongly.

## Verdict
**PASS (`10/10` / `16/16` rules satisfied) ✅** — Cleared to advance to **Gate 10 (Agent 10 Master Chief)** for final quality scoring (including honest grading of 2.5D motion vs. 30fps lip-sync).

---

## Post-Audit Correction (2026-12-29 — Muse & Agent 14)
**v1 VERDICT VOIDED → `15/16` — NOT 10/10 (REJECTED ❌).**
- **Rule 4 (Block look, instant genre)** downgraded from `PASS` → **`FAIL (FATAL STYLE DRIFT)`**: rendered frames drifted to rounded Pixar-like 3D proportions instead of strict Block Level 2 (square cube head with flat sides, rectangular torso/arms/legs, block hands, matte flat colors).
- All other 15 rules remain verified (voice `0.000s`, `209.6 wpm`, `0.218s` max pause, `1.33s` avg cuts, zero HUD, Whisper verbatim match, no gibberish text).
- Exact v2 fix list: (1) regenerate with explicit strict Block Level 2 style lock + `cast/block-v2/milo-block-v2-white-blue-eyes.webp`; (2) side-by-side reject any rounded/Pixar drift; (3) bump karaoke captions to `74pt` for stronger muted mobile readability; (4) widen hook/closing headroom so phone & curls never clip.


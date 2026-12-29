# KNOWLEDGE BASE — US Viral Squad 2027 (Antigravity Team)

Last verified: **2026-12-29**. Every specialist must treat this file as the canonical onboarding brief before touching Episode work.

---

## 1. Mission
Produce English **"What If You…?"** Block Level 2 animated story Shorts for the **US market (2027)**.
- Format only from US winners; **100% original** stories, scripts, cast, voices, and edits.
- Never copy logos, face decals, studs, avatar items, scripts, music, titles, or footage from games or other creators.
- Agents work in English; videos are in US English; Paulo approves posting, spending, and account changes.

## 2. Locked Cast & Voices (Agent 11 + `voices/VOICES.md`)
Visual style: **Block Level 2** (`STYLE-DECISION-BLOCK.md`) — cube-rounded head, rectangular torso/limbs, sculpted solid hair, flat signature colors, matte toy-plastic finish, our expressive face. Height order: `Mr. Brooks > Milo ≈ Maya > Rosa`.

| Character | Reference Image | Signature Colors | Locked Official Voice (Muse Dubbing, 2026-12-29) |
|---|---|---|---|
| **Milo** (hero) | `cast/block-v2/milo-block-v2-white-blue-eyes.webp` | **White light skin, big bright blue eyes**, short dark tight curls, teal hoodie, white tee neck, dark blue cuffed jeans, white sneakers, orange backpack, blank black phone | `voices/milo-ep01-narration-muse-voice-v2.mp3` (full Ep 1 Option C narration, 49.6s raw, ~191 wpm raw / ~209 wpm tightened) |
| **Maya** (roommate) | `cast/block-v2/maya-block-v2.webp` (lock sheet: `cast/maya-reference.webp`) | Mustard sweater, black leggings, purple sneakers, high black ponytail, silver hoops | `voices/maya-voice-sample.mp3` |
| **Mr. Brooks** (boss) | `cast/block-v2/mr-brooks-block-v2.webp` (lock sheet: `cast/mr-brooks-reference.webp`) | Navy suit, burgundy tie, deep brown skin, bald, gray trimmed beard | `voices/mr-brooks-voice-sample.mp3` |
| **Rosa** (mom) | `cast/block-v2/rosa-block-v2.webp` (lock sheet: `cast/rosa-reference.webp`) | Coral cardigan, cream blouse, brown trousers, round gold glasses | `voices/rosa-voice-sample.mp3` |

- **Voice-first workflow (Paulo, 2026-12-29):** Muse dubbing IS the official voice of the series. No TTS and no API key for voice. Future episodes: Muse records and sends audio; Antigravity aligns, tightens pauses, builds word-level karaoke captions, and edits video directly to the voice.

## 3. Rules & Non-Negotiable Gates (`RULES-US.md`)
- **Agent 14 Triad:** Every rule/element must be **EVIDENCE** (sourced US winners), **OUR IDENTITY** (Paulo-approved), or **INVENTION** (banned by default).
- **Battery HUD Ban:** The pilot battery/percentage HUD was an `INVENTION` and is **banned/removed**. Zero HUD/counters/overlays unless Paulo explicitly approves one for a specific episode.
- **10 Mandatory Rules:** (1) Voice at 0.0s, (2) Rule in line 1, (3) Rule visible by 2s, (4) Block Level 2 look frame 1, (5) Word-by-word synced bold captions clear of mouth, (6) Original story, (7) Agent 11 character lock, (8) Zero generated text in images, (9) Payoff + closing question/loop, (10) Gate order respected.
- **Key Strong Rules:** (11) Cuts ~1.5s, moving shots; (12) ~200 wpm, pauses ≤0.25s, locked voice, exact lines; (13) Twist every 15–20s; (14) Shorts 45–65s; (15) NO HUD by default; (16) Max 2 named chars in close-up.
- **Gate Order:** `14 (plan) → production → 11 (characters) → 14 (cut) → 13 (10/10 vs USA) → 10 (Master Chief: avg ≥8.0, none <6, zero fatal, cites US benchmarks) → Paulo's OK`.

## 4. Verified Native Capability Inventory (2026-12-29 — Agent 14 Evidence)
| Capability | Status in Remote Cloud VM | Status on Desktop Antigravity | API Key Needed? | Verified Source / Evidence |
|---|---|---|---|---|
| **Image generation** (`generate_image`, `9:16`, `ImagePaths` ref lock) | **AVAILABLE** (`gemini-nano-banana-3` active here; **hit 5h quota after 13 images** → `retry after 4h58m58s`) | **AVAILABLE** (`BuiltinTools.GENERATE_IMAGE`, SDK default `gemini-3.1-flash-lite-image`) | **NO** | Live tool calls (13/15 generated on 2026-12-29) & `antigravity.google/docs/sdk/tools` |
| **Built-in video generation** (`generate_video`) | **NONE** | **NONE** | N/A | Official 15-member `BuiltinTools` enum at `antigravity.google/docs/sdk/tools` — only `GENERATE_IMAGE` exists |
| **Browser video web apps** (Google Flow / Veo / Muse) | **BLOCKED** (sandbox browser is view-only; no interactive login/2FA/CAPTCHA) | **POSSIBLE** via local Chrome profile where Paulo signs in interactively (`agy --remote-control`) | **NO** (uses Paulo's web login) | Remote browser sandbox spec & `antigravity.google/docs/remote-control` |
| **Third-party media plugins** (e.g. `invideo`) | Not installed; pricing/free quota `UNVERIFIED` | Available in Marketplace (pricing `UNVERIFIED`) | Depends on plugin (`UNVERIFIED`) | `antigravity.google/blog/plugin-ecosystem-momentum/` (Nov 23, 2026) |
| **Voice / Narration** | Muse MP3s (`voices/VOICES.md`); `edge-tts 7.4.3` also installed (backup only, not active) | Same | **NO** | Repo `voices/` & commit `acb2461` |
| **Verbatim STT + word timings** | **AVAILABLE** (`faster-whisper 1.2.1`, CPU int8, `base.en`) | Same | **NO** | Live run on `milo-ep01-narration-muse-voice-v2.mp3` (2026-12-29) |
| **Video Assembly / Edit** | **AVAILABLE** (`ffmpeg 6.1.1`, `ffprobe`, `fonts-dejavu-core`, Python 3.12.16) | Same | **NO** | Live VM build |
| **Multimodal Image QA** | **AVAILABLE** (`view_file` inspects images & contact sheets) | Same | **NO** | Live VM inspection |
| **Paid Gemini Video API** (`gemini-omni-1.2-flash`) | Last-resort fallback ONLY — **NO Free Tier** (~$0.07/s 720p, ~$0.104/s 1080p); Veo 3.1 Preview in Gemini API is **shut down** | Same | **YES** (strictly last resort + Paulo spending OK) | `ai.google.dev/gemini-api/docs/video`, `aistudio.google.com/docs/models/gemini-omni-flash` |
| **Git / GitHub** | `git 2.56.1`, `gh 2.103.3` (`PaulynhoNFT`); **`git-lfs` NOT installed**; LFS quota `UNVERIFIED` | Depends on local machine | **NO** (connected plugin) | Live VM check (2026-12-29) |

## 5. Current Project State (2026-12-29)
- **Doc & Ref packs merged:** `LEIA-TUDO.md` (overrides older docs) + full `cast/` pack (incl. JSON sidecars) + Muse official voices (`voices/VOICES.md`) + `muse-skills/` archive.
- **Native Antigravity installation:** Root `AGENTS.md`, **26 native subagents** (`.agents/agents/squad-01..14` + `agy-01..12`), **3 live skills** (`.agents/skills/`).
- **Episode 1 v1:** **NOT APPROVED ❌** (Muse caught rounded Pixar-like 3D style drift; Gates 11/13/10 formally voided).
- **Episode 1 v2:** **STAGED** (`episode-01-redo/GATE-14-PLAN-EP01-V2-BLOCK2.md`, `V2-QUOTA-TRACKER.md`, `edit/build_ep01_v2_block2.py` with `74pt` captions), waiting for Pro 5h `gemini-nano-banana-3` quota reset (`~16:45 PST / 21:45 BRT / 00:45 UTC`; `9` primary + `4` redo slots = `13`).
- **API key status:** **NO API keys, NO spend, NO posting without Paulo.** Wait for quota reset instead of demanding keys. Loop: `14 → prod → 11 → 14 → 13 → 10 → Muse (YES/NO) → Paulo`.

## 6. Key Repo File Map
- `README.md`, `ANTIGRAVITY-HANDOFF.md`, `RULES-US.md`, `CAST-LOCK.md`, `MILO-LOCK.md`, `STYLE-DECISION-BLOCK.md`
- `agents/AGENT-01…14-*.md` — Original squad charters
- `antigravity-team/` — This Antigravity operational team (12 specialists + KB + Workflows + Playbook)
- `cast/block-v2/` — Locked Block Level 2 visual references (hero: `milo-block-v2-white-blue-eyes.webp`)
- `voices/` — Locked Muse dubbing MP3s + `VOICES.md`
- `episode-01-redo/` — Option C script, native keyframes (`scenes-white-native/`), audio/Whisper outputs (`audio/`), build scripts (`edit/`), contact sheet (`frames/`), Gate 14/11/14/13/10 reports, and final `.mp4`

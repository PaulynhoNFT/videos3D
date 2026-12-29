# US Viral Squad 2027 — Agent Team

Created 2026-12-29 for Paulo. All agents work in English; videos are in US English. Reports to Paulo are in Portuguese.
Nothing is posted without Agent 10's APPROVED seal **and** Paulo's OK. No format guarantees views or money — the squad runs a measured 30-day test.

## The 10 agents

| # | Agent | Job |
|---|-------|-----|
| 01 | Trend Scout (USA) | Searches trending short-video formats in the US, with dated evidence |
| 02 | Format Strategist 2027 | Scores formats and picks ONE main format (+ backup) for 2027 |
| 03 | Production Architect | Chooses the best way to create the videos (AI, code, 3D, hybrid) |
| 04 | Format Reverse-Engineer | Breaks down how winning videos are made; copies the format, never the content |
| 05 | Tech Stack Engineer | Chooses/builds the stack: Three.js, Remotion, Blender, C++, FFmpeg, AI APIs |
| 06 | Casting & Voice Director | Characters + US voices, locked in a cast bible |
| 07 | Video Editor | Pacing, subtitles, sound, export 1080×1920 |
| 08 | Script & Hook Writer | Original English scripts, hook in the first line |
| 09 | Packaging & Analytics | Title, first frame, SEO, pinned comment, metrics post-mortem |
| 10 | Master Chief | Very demanding auditor: APPROVED or REJECTED, nothing posts without his seal |

Each agent's full instructions live in `agents/AGENT-01…10-*.md` and can be handed to Muse subagents, Claude Code, or Codex as-is.

## Pipeline

01 Scout → 02 Strategist picks format → 04 Reverse-Engineer builds template → 03 Architect + 05 Engineer choose pipeline/stack → 06 Cast & voices → 08 Script → production (scenes) → 07 Edit → 10 Master Chief verdict → (rejected: redo only failed scenes, max 3 rounds) → 09 Packaging → Paulo's OK → post → 09 metrics → back to 01/02/08.

## First mission — preliminary scan (2026-12-29)

Agent 01 quick scan of dated December 2026 sources (third-party trackers, not official platform charts — treat numbers as directional):

- US Shorts formats that repeated longest in late Nov–Dec 2026: **ranking countdowns** and **short animation memes** (13 of 31 days each), then color challenges and drawing clips. The US feed rewards structures anyone can fill: "rank five…", one question, one payoff.
- Fastest-growing faceless/animated formats (Dec 14 check): **scary stories** and **stickman videos** jumped most often; **what-if** had the single biggest outlier; **AI family drama** had the biggest single video.
- Small-channel breakouts concentrated in gaming (GTA-driven), DIY/home, sports and film/anime — but sports/film footage carries rights risk, and gaming is crowded.
- Faceless story niches with strong retention signals: dark history, urban legends/horror, 3D moral fables, stickman explainers, animal rescue — all needing original scripts + recurring cast to stay monetization-safe.

Agent 02 preliminary pick (to confirm with a full scored run): **short 3D/cartoon animation stories in English with a recurring cast** — "What if / When…" situations escalating to a payoff, with ranking and scary-story variants as test arms. It fits Paulo's proven strengths (big centered cartoon characters, camera cuts to the speaker, drama/humor), is repeatable for 100+ episodes, and avoids copyrighted footage. Backup: ranking countdowns built programmatically (Three.js/Remotion), cheap to batch.

Sources read 2026-12-29: shortsdna.com (US Shorts trends, Dec 15), cutmarketing.app (US vs Korea, Nov 26–Dec 26), returbe.com (small-channel breakouts, Dec 4), shortsgenerator.com (fastest-growing formats, Dec 14), editlogic.io and storytoclip.com (faceless niche rankings, Nov–Dec). All are third-party estimates; Agent 01 must re-verify with fresher data before the format is locked.

## Rules that never change

- Original everything: stories, cast, voices, music. Copy formats, never content.
- English (US) for videos, titles, subtitles and agent work.
- Agent 10 watches the finished video; average ≥ 8.0, no category < 6, zero fatal flaws, or it does not post.
- Posting, spending and account changes only with Paulo's explicit OK.

## Mission 01+02 — decision (2026-12-29)

Full report: `MISSION-01-02-REPORT.md`. Chosen main format: **"What If You…?" second-person animated stories in US English with one recurring 3D/cartoon hero** — Shorts 45–65s (3–5/week) + one 8–10 min long episode/week for watch hours, one scary-rules test episode/week. Backup: programmatic ranking countdowns. 30-day test: 15 Shorts + 4 long, with written kill/pivot criteria.

## Mission 03–06 + pilot (2026-12-29)

Full document: `MISSION-03-06-PILOT.md`. Agent 04 locked the 50s episode template (hook → rule → 2 escalations → false solution → payoff + comment question; copy format, never content). Agent 03 chose the hybrid pipeline (reference-locked AI hero scenes + FFmpeg HUD/subtitles); Agent 05 stack = AI scenes + FFmpeg/Python, Three.js/Remotion reserved for the ranking backup, C++ rejected for this format; HUD prototype tested working (7.2s render per 10s). Agent 06 cast bible: hero **Milo** (tan skin, dark curly hair, teal hoodie, orange backpack; reference `pilot/hero-milo.png`), US voice generated in-scene, dedicated TTS voice still to lock.
Pilot produced: `pilot/what-if-phone-battery-life-bar-pilot.mp4` — 50.0s, 1080×1920, battery HUD + synced English subtitles. 6/6 generations used (scene 4 first take off-model, redone and passed). **Agent 10 Master Chief: REJECTED ❌, average 7.9** — fatal flaw: gibberish background signs/posters in scene 3 (and poster edge in scene 2); voice exact-line delivery unverified. Redo list in the mission document; nothing posted.

**Round 2 (2026-12-29, Paulo approved the redo):** scene 3 regenerated against a plain wall (1 generation, clean first take), scene 2 poster text removed by 1.14× crop in editing, scene 5 plain opening trimmed, word-by-word karaoke subtitles. No TTS/transcription in this environment, so Milo's dedicated US voice is still not locked and exact lines remain unverified. Final: `pilot/what-if-phone-battery-life-bar-pilot-v2.mp4` (50.0s, 1080×1920). **Agent 10 Master Chief: APPROVED ✅, average 8.3** (voice 6 is the floor). Posting still needs Paulo's OK + Agent 09 packaging; nothing posted.

## Agent 11 — Character Consistency Guardian (added 2026-12-29 by Paulo)

One agent owns character consistency and nothing else: Milo never changes weight/build, hair, skin color, face, age, or outfit colors. Agent 11 checks every scene frame by frame against `pilot/hero-milo.png` and `MILO-LOCK.md` before editing, can reject any scene on consistency alone, and signs off (or not) before Agent 10 judges the finished video. Full instructions: `agents/AGENT-11-character-consistency-guardian.md`.

## Cast lock — all characters (2026-12-29)

Full recurring cast created and locked before series production, owned by Agent 11: **Milo** (hero), **Maya** (best friend/roommate), **Mr. Brooks** (boss), **Rosa** (Milo's mom). Reference images in `cast/`, lock sheets and prompt blocks in `CAST-LOCK.md` (+ `MILO-LOCK.md`). No new recurring character without reference + lock entry + Agent 11 approval.

## Agents 12 + 13 — rules and 10/10 comparison (2026-12-29, Paulo's order)
- **Agent 12 US Rules Archivist** writes down every rule of the successful US videos in `RULES-US.md` (mandatory/strong/watch, with evidence and dates), keeps it current weekly, and issues the rule checklist before every episode. Production never works from memory.
- **Agent 13 Comparison Auditor 10/10** analyzes our finished video against the US winners and the rulebook item by item with timestamps. 10/10 or it goes back with the exact fix list; only then Agent 10 judges. Gates in order: 11 (characters) → 13 (match with USA) → 10 (Master Chief) → Paulo's OK.
- First audit (AUDIT-13-PILOT-V2.md): pilot v2 = 8/12 rules, not 10/10 — gaps: Block Level 2 style, gates, faster cuts, locked verified voice. To close from episode 2.

## Agent 14 — Anti-Error Guardian (2026-12-29, Paulo's order after the HUD error)
Root cause of the battery-HUD error: our invention entered the rulebook as a US rule, Agent 13 compared against the contaminated book, Master judged quality without questioning origin. Agent 14 now asks "where is the evidence?" about every element/rule: EVIDENCE, OUR IDENTITY (Paulo-approved), or INVENTION (banned). Pre- and post-production gate, can void Master approval; only Paulo overrules. Gates: 14 → production → 11 → 14 → 13 → 10 → Paulo.

## Antigravity Specialist Team (`antigravity-team/`, added 2026-12-29)
Operational Antigravity team (12 specialists mapping directly to `agents/AGENT-01…14`, backed by verified 2026-12-29 platform docs and live VM tests):
- Entry point & roster: [`antigravity-team/README.md`](antigravity-team/README.md)
- Single source of truth (cast, Muse voices, verified native capability inventory, current status): [`antigravity-team/KNOWLEDGE-BASE.md`](antigravity-team/KNOWLEDGE-BASE.md)
- Voice-first episode pipeline with parallel tracks: [`antigravity-team/WORKFLOWS.md`](antigravity-team/WORKFLOWS.md)
- Models, `/plan` vs execution, multi-agent patterns, secrets & error recovery: [`antigravity-team/PLAYBOOK.md`](antigravity-team/PLAYBOOK.md)

## Locked Official Voices (`voices/`, Paulo 2026-12-29)
Muse dubbing is the official series voice (`voices/VOICES.md`): Milo (`voices/milo-ep01-narration-muse-voice-v2.mp3`), Maya, Mr. Brooks, and Rosa. Production is **voice-first** — no TTS and no API key needed for voice.

## Native Antigravity Installation & Overriding Rules (`LEIA-TUDO.md`, 2026-12-29)
- **Read first:** [`LEIA-TUDO.md`](LEIA-TUDO.md) (overrides any older doc on conflict).
- **Always-on workspace rule:** [`AGENTS.md`](AGENTS.md)
- **26 native custom subagents:** `.agents/agents/` (`squad-01…14` + `agy-01…12`)
- **3 native workspace skills:** `.agents/skills/` (`us-viral-episode-pipeline`, `block-level-2-consistency-gate`, `gate-14-origin-audit`)
- **Muse custom skills archive:** `muse-skills/` (preserved intact from the 102-file doc pack)
- **Ep1 status:** v1 **NOT APPROVED ❌** (fatal rounded/Pixar style drift); v2 staged (`episode-01-redo/GATE-14-PLAN-EP01-V2-BLOCK2.md`, `V2-QUOTA-TRACKER.md`, `edit/build_ep01_v2_block2.py`) waiting for Pro 5h quota reset. Loop: `14 → prod → 11 → 14 → 13 → 10 → Muse (YES/NO) → Paulo`.



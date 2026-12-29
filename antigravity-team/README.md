# Antigravity Specialist Team — US Viral Squad 2027

The operational Antigravity team that executes the 14 squad charters (`agents/AGENT-01…14-*.md`) using verified Antigravity platform capabilities, zero-API-key native workflows first, and strict Agent 14 evidence discipline.

> **Evidence Rule (Agent 14):** Every Antigravity and Gemini capability documented in `antigravity-team/` was verified on **2026-12-29** from official `antigravity.google/docs/*`, `aistudio.google.com/docs/*`, bundled skills, or live VM tests. Anything not directly confirmed is explicitly marked **`UNVERIFIED`**. Zero invented features.

## Core Documents
- [KNOWLEDGE-BASE.md](KNOWLEDGE-BASE.md) — Single source of truth: mission, locked cast & Muse voices, Block Level 2, gates, verified native capability inventory, current Episode 1 status.
- [WORKFLOWS.md](WORKFLOWS.md) — End-to-end voice-first episode pipeline with sequential gates and parallel tracks.
- [PLAYBOOK.md](PLAYBOOK.md) — Antigravity best practices: model selection per task, `/plan` vs direct execution, multi-agent patterns, artifacts, customization hygiene, secrets security, and error recovery.

## Roster (12 Antigravity Specialists)

| # | Specialist | File | Operationalizes (`agents/`) | Primary Antigravity Surface / Tools | Default Model Tier |
|---|---|---|---|---|---|
| 01 | Orchestrator | [01-orchestrator.md](01-orchestrator.md) | Squad coordination / routing | `/plan`, `invoke_subagent`, `/swarm`, `/teamwork`, Agent Manager | Orchestrator (`Gemini Neon` planner + `Gemini Helium` executor) |
| 02 | Antigravity Platform Expert | [02-antigravity-platform-expert.md](02-antigravity-platform-expert.md) | Platform & tooling hygiene | App/CLI/Mobile settings, Rules/Skills/Hooks, Permissions, Sandbox, Artifacts | `Gemini Helium` (or `Neon` for policy audits) |
| 03 | Gemini/Veo Generation Engineer | [03-gemini-veo-generation-engineer.md](03-gemini-veo-generation-engineer.md) | Visual scene production (`AGENT-03`/`05`) | Native `generate_image` (`9:16`, `ImagePaths`) first; Desktop browser web flow / paid `gemini-omni-1.2-flash` only as fallback | `Gemini Helium` |
| 04 | Voice & Audio Engineer | [04-voice-audio-engineer.md](04-voice-audio-engineer.md) | Voice & sync (`AGENT-06`/`07`) | Muse locked audio (`voices/VOICES.md`), `faster-whisper` (`base.en`), `ffmpeg silencedetect` | `Gemini Helium` |
| 05 | FFmpeg Editor | [05-ffmpeg-editor.md](05-ffmpeg-editor.md) | `AGENT-07-video-editor.md` | `ffmpeg 6.1.1`, `ffprobe`, Python build scripts, ASS karaoke captions, `loudnorm` | `Gemini Helium` |
| 06 | Character Consistency | [06-character-consistency.md](06-character-consistency.md) | `AGENT-11-character-consistency-guardian.md` | `view_file` multimodal inspection, frame extraction vs `CAST-LOCK.md` | `Gemini Neon` / multimodal check |
| 07 | Rules & Evidence | [07-rules-evidence.md](07-rules-evidence.md) | `AGENT-12` + `AGENT-14` | `RULES-US.md`, Origin Tables (`EVIDENCE` / `OUR IDENTITY` / `INVENTION`) | `Gemini Neon` |
| 08 | QA & Master Gate | [08-qa-master-gate.md](08-qa-master-gate.md) | `AGENT-13` + `AGENT-10` | Contact sheet `view_file`, Whisper logs, FFmpeg metrics, US benchmark scorecards | `Gemini Neon` (high rigor) |
| 09 | Git/GitHub Ops | [09-git-github-ops.md](09-git-github-ops.md) | Repo & release ops | `git 2.56.1`, `gh 2.103.3`, secret scanning, LFS check (50/100 MB limits) | `Gemini Helium` |
| 10 | Cost & Quota Manager | [10-cost-quota-manager.md](10-cost-quota-manager.md) | Spend & quota guardrails | `Settings > Usage` / `/usage`, native 5h quota tracking, free-first enforcement | `Gemini Helium` |
| 11 | US Research | [11-us-research.md](11-us-research.md) | `AGENT-01` + `AGENT-04` | `google_search`, `google:browse`, `browser` subagent (dated evidence) | `Gemini Helium` / `research` subagent |
| 12 | Packaging & Analytics | [12-packaging-analytics.md](12-packaging-analytics.md) | `AGENT-09-packaging-analytics.md` | Title/frame-1 spec, description, pinned comment, AI labeling, 24h/72h/7d metrics | `Gemini Helium` |

## Handoff & Gate Pipeline (Non-Negotiable)

```mermaid
flowchart LR
    U11["11 US Research"] --> R07["07 Rules & Evidence\n(RULES-US.md)"]
    MUSE["Muse Dubbing\n(voices/VOICES.md)"] --> V04["04 Voice & Audio\n(Whisper + Timings)"]
    R07 --> G14A["Gate 14: Pre-Prod\nOrigin Table CLEAN"]
    G14A --> O01["01 Orchestrator\n(Parallel Tracks)"]
    O01 --> G03["03 Gen Engineer\n(Native Keyframes)"]
    O01 --> V04
    O01 --> P12["12 Packaging Draft\n(No Posting)"]
    G03 --> G11["Gate 11:\n06 Char Consistency"]
    G11 --> E05["05 FFmpeg Editor\n(Voice-First, No HUD)"]
    V04 --> E05
    E05 --> G14B["Gate 14: Post-Cut\nOrigin Table CLEAN"]
    G14B --> G13["Gate 13:\n08 QA (10/10 vs USA)"]
    G13 --> G10["Gate 10:\n08 Master Chief"]
    G10 --> GIT["09 Git/GitHub Ops\nCommit & Push"]
    GIT --> PAULO["Paulo's Explicit OK\n(Posting / Spend)"]
```

- **Hard Gate Rule:** Zero gates may be skipped. `10 Cost & Quota Manager` and `02 Platform Expert` advise across all stages.
- **Native Antigravity Installation (2026-12-29):** All 14 squad charters (`squad-01..14`) + all 12 specialists (`agy-01..12`) are installed natively in `.agents/agents/` (`26` total), governed by root [`AGENTS.md`](../AGENTS.md) and **3 live skills** in `.agents/skills/` (`us-viral-episode-pipeline`, `block-level-2-consistency-gate`, `gate-14-origin-audit`).
- **Loop & Authority:** `14 → prod → 11 (Block L2 fatal style drift check) → 14 → 13 (10/10) → 10 (avg ≥8, none <6, zero fatal) → Muse (YES/NO loop) → Paulo (posting/spending)`. Zero API keys; zero posting without Paulo.

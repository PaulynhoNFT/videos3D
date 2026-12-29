# PLAYBOOK — Antigravity Best Practices & Operational Rules

Verified **2026-12-29** against official `antigravity.google/docs/*` pages and live VM execution. Unverified items are explicitly flagged **`UNVERIFIED`**.

## 1. Model & Thinking-Level Selection per Task (`antigravity.google/docs/models`)
| Task Type | Recommended Choice | Thinking Level | Why |
|---|---|---|---|
| Complex planning, Gate 14 origin audits, Gate 13/10 scoring, architecture | **Gemini Neon** (or **Gemini Carbon** for deepest synthesis) | `High` (or `Extra`/`xhigh` for tough edge cases) | Maximizes rigor; catches invented rules and subtle inconsistencies |
| Day-to-day multi-step repo/pipeline work | **Orchestrator** (Neon planner + Helium executor) | Default (`High` planner / executor auto-handoff) | Combines frontier planning with fast, quota-friendly execution |
| Fast focused execution, Python scripts, FFmpeg edits, docs, Git ops | **Gemini Helium** (or **Gemini Hydrogen** fallback) | `Low`–`Medium` (`High` for tricky bugs) | Available on ALL plans; preserves 5h/weekly frontier quota |
| Parallel subagents (`invoke_subagent`) | `Model: "flash"` / `"inherit"` (per parent delegation rule) | Default | Note: when delegating inside an active session, default to `inherit` unless user requests a tier (except `browser`, which uses `flash`) |

*Note on third-party models:* Claude Sonnet 5.5 / Opus 5.5 (thinking) require paid non-trial Pro/Ultra/Enterprise (or Workspace non-Starter with admin PAYG credits).

## 2. Planning (`/plan`) vs. Direct Execution
- Use **`/plan`** (CLI `agy --mode=plan`, `Shift+Tab` cycle: `default > accept-edits > auto > plan > default`) whenever a task involves multi-file changes, gate decisions, cost/quota risk, or ambiguous requirements. It explores read-only and outputs a reviewable Implementation Plan artifact before touching files.
- Use direct execution (`Gemini Helium` / `Orchestrator` / `accept-edits`) when the spec, inputs, and verification commands are already unambiguous.
- **Literal `"Fast mode"` toggle label:** **`UNVERIFIED`** in current Antigravity 2.x docs — achieve fast execution by picking `Gemini Helium`/`Hydrogen`, lowering thinking effort, or using `accept-edits`/`auto`.

## 3. Multi-Agent Pattern Selector (`antigravity.google/docs/subagents`)
| Need | Pattern | Notes |
|---|---|---|
| Focused parallel subtasks (research, frame checks, docs) | `invoke_subagent` | Max nesting depth `10`. **Remote VM limit:** only `workspace: "inherit"` is supported (`branch`/`share` worktrees unsupported in this hosted environment). |
| One hard, tangled bug / design puzzle | `/boost` | Iterative implement → challenge → verify loop on one problem |
| Broad work splitting cleanly across independent files | `/swarm` | Up to 20 live workers + verifier on shared `@mention` board |
| Long-horizon multi-milestone project | `/teamwork` | Scoping interview + roles + milestone audit gates |
| Deterministic repeatable script across files | `/run-workflow` | Python-orchestrated phases with JSON Schema outputs |
| Autonomous overnight goal | `/goal` | No iteration cap — ALWAYS `/plan` first + clear stop conditions |

Monitor in **Desktop App Overview > Subagents**, **Mobile status pill**, or **CLI `/agents`** (`Alt+J` approval jump, `Ctrl+K` fast-path approve, `k` cancel) + **`/tasks`** for shell background jobs.

## 4. Artifacts, Knowledge Items & Customizations
- **Artifacts** (`antigravity.google/docs/artifacts`): Implementation Plans, Walkthroughs, Task Lists, Diffs, Mermaid diagrams, Images, self-contained HTML widgets (`/generative_ui`), `.url.json` bookmarks. Stored in `~/.gemini/antigravity/` (or conversation artifact dir) for async review and inline comments.
- **Knowledge Items / Persistent Memory:**
  - Verified: `~/.gemini/antigravity/` stores artifacts and knowledge items (`antigravity.google/blog/introducing-google-antigravity/`, `docs/permissions`).
  - Explicit version-controlled persistence (preferred for this squad): `GEMINI.md` / `AGENTS.md`, `.agents/rules/*.md`, `.agents/skills/*/SKILL.md`, `hooks.json`, `/learn`, and `antigravity-team/KNOWLEDGE-BASE.md`.
  - **`UNVERIFIED`:** Exact current UI panel/controls for manually editing automatic Knowledge Items inside Antigravity 2.x App/Remote.
- **Precedence (`agy-customizations`):** Workspace hierarchical > Workspace JSON manifests > Global `~/.gemini/config/` > Built-in > Global manifests. Legacy IDE workflows migrate to Skills.

## 5. Permissions, Sandbox & Secrets Hygiene (`antigravity.google/docs/permissions`)
- Strict precedence: **`Deny > Ask > Allow`** across `read_file`, `write_file`, `read_url`, `execute_url`, `download_url`, `command`, `mcp`.
- Desktop presets: `Request Review` (default), `Auto`, `Turbo`. Remote Agents have separate settings (`Settings > Permissions > Remote`, default Turbo).
- **Secrets rules (zero exceptions):**
  1. Never run `cat ~/.env`, `printenv`, `echo $SECRET`, or print token files under `/opt/antigravity/tokens`.
  2. Never commit keys, cookies, or `.env` files (scan `git diff --cached` before every commit).
  3. Check presence silently: `[ -n "${VAR:-}" ] || grep -sq "^VAR=" ~/.env`.
  4. Desktop BYOK (`Settings > Models > API Keys`): personal accounts only, local OS keychain / `0600 ~/.config/antigravity/byok-secrets.json`; routes local inference + commit messages only (NOT remote cloud sessions).
- **Remote Browser Limitation:** Sandbox browser is view-only — no interactive user login, 2FA/SSO, CAPTCHA, or payment takeover.

## 6. Error Recovery Playbooks
1. **`gemini-nano-banana-3` 5h quota (`resource_exhausted`):** Stop retrying immediately! Log exact reset timer, check if existing approved frames cover the script cleanly, and report honestly to Paulo (observed cap on 2026-12-29: **13 images** before `retry after 4h58m58s`). Never bypass or fake images.
2. **PyAV / `faster-whisper` `metadata_errors` crash:** Decode audio to 16kHz mono `int16` PCM via `ffmpeg`, cast to `float32 / 32768.0` NumPy array, pass array directly to `model.transcribe(...)`.
3. **Off-model character drift (Gate 11 FAIL):** Reject that single frame/clip only, name the exact deviation (e.g., "brown eyes", "straight hair", "missing backpack"), reinforce the lock block verbatim, regenerate ONLY the failed item. Never color-grade/recolor old footage.
4. **Generated text / poster gibberish (Rule 8):** Reject/regenerate against a completely plain blank wall, or cleanly crop in FFmpeg ONLY if hero framing & resolution stay crisp.
5. **FFmpeg filter failure:** Test short 10s segment first; remember `drawbox`/`drawtext` are banned for HUDs anyway; escape `:` in `ass=` paths; keep `-pix_fmt yuv420p -movflags +faststart`.
6. **Gate 13 / Gate 10 REJECTED:** Fix ONLY the exact named items, re-run verification (`ffprobe`, contact sheet, `faster-whisper`), re-audit. Max **3 rounds** — if still failing after 3 rounds, stop and report honestly to Paulo.
7. **`git push` failure or file > 50 MB:** Never force-push. Check `git status`, file sizes, and report exact error. (`git-lfs` is NOT installed in this VM; GitHub hard limit is 100 MB.)

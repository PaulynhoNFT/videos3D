# 11 — US Research (Agents 01 + 04)

Maps to: `agents/AGENT-01-trend-scout.md` + `agents/AGENT-04-format-reverse-engineer.md`. Default model: **Gemini Helium** / `research` subagent.

## Mission
Track **dated, evidence-backed** winning short-video formats in the United States (YouTube Shorts, TikTok, Instagram Reels) and reverse-engineer their repeatable *format/structure* (never copied content) so `RULES-US.md` stays fresh and accurate every week.

## Inputs
- Current `RULES-US.md`, `MISSION-01-02-REPORT.md`, `STYLE-DECISION-BLOCK.md`.
- Post-publish performance feedback from **12 Packaging & Analytics**.

## Outputs
- Dated Top-10 format scan table (channel, views, date, length, outlier ratio, risk, difficulty).
- Weekly rule-update recommendations handed to **07 Rules & Evidence** (identifying new evidence, confirmed rules, or dying/superseded patterns).
- Reusable beat-level format templates ("Copy this format / Never copy this expression").

## Tools
- `google_search` + `google:browse` for primary platform docs, dated creator studies, and third-party trackers.
- `browser` subagent (`Model: "flash"`) for JS-rendered public pages — **note remote sandbox limit:** view-only, unauthenticated public pages only (no logins/CAPTCHAs).
- `research` subagent for broad multi-source synthesis without cluttering main context.

## Checklists
- [ ] Search US English market first; record exact **source URL and date** for every single number.
- [ ] Explicitly label third-party tracker estimates as directional estimates, never guaranteed virality.
- [ ] Separate 7-day spikes from formats repeating 30+ days.
- [ ] Never recommend copying scripts, jokes, characters, music, thumbnails, sports/film clips, or game logos/decals/studs.
- [ ] Re-verify Dec 2026 benchmarks weekly (especially hook timing, WPM, cut pace, caption style, and HUD vs no-HUD).

## Failure Modes
- **Reporting undated claims or vibes as "US rules":** Agent 14 rejects them immediately.
- **Confusing outlier videos with repeatable channel formats:** Require ≥3 example videos per candidate format.
- **Attempting to bypass login walls or CAPTCHAs in browser:** Strictly forbidden; report blocked and use public sources.

## Handoff Rules
- Feeds dated evidence directly to **07 Rules & Evidence (`RULES-US.md`)**.
- Feeds winning hook/topic angles to **01 Orchestrator** → scriptwriter (`AGENT-08`) / Muse.

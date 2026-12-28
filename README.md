# Quanta Labs — 3D Science Animation Studio (`videos3D`)

Original stylized 3D cartoon science animation studio built with **Three.js + TypeScript + Vite + Playwright + FFmpeg + US English Neural TTS (`edge-tts`)**.

> **Strategy (2027 US Trends):** Serialized 3D science adventure series with a permanent cast (**Dr. Nova Vance**, **Kip Spark**, **BIT-9**), reusable worlds, and ongoing lab lore. Each **9:16 Short** hooks viewers in under 2.5 seconds and ends on a scientific cliffhanger bridging directly into the **16:9 Long-Form Mission** via YouTube's *Related Video* link.

## Architecture

- `brand/` — Permanent [style-guide.json](brand/style-guide.json) and [characters.json](brand/characters.json)
- `registry/` — Versioned [asset-library.json](registry/asset-library.json) (32 approved assets including `PROP-007` Quantum Shrink Ray & `PROP-008` DNA Double Helix / Red Blood Cell Scale Ring) and Season 1 [continuity-ledger.json](registry/continuity-ledger.json)
- `docs/` — [BRAND_STYLE_GUIDE.md](docs/BRAND_STYLE_GUIDE.md)
- `src/governance/` — Executable Creative Director Consistency Engine & **MASTER SUPREME** rejection gate
- `src/assets/` — Reusable PBR/vinyl materials, sculpted characters (`Nova`, `Kip`, `BIT-9`), environments (`quanta_lab`, `space_arena`, `micro_realm`), lighting presets, and physics props (`PROP-007`/`PROP-008` & quantum tunneling barrier)
- `src/engine/` — Deterministic `StudioEngine`, dynamic 512×512 cartoon face & LED visor renderers, procedural animation clip library, camera rig with automatic `9:16`/`16:9` framing, VFX, and synced HUD captions
- `src/episodes/` — Shared episode index (`ALL_EPISODES`, `getEpisodeBySlug`), Episode 1 (*"What If Earth Had 10x Gravity?"* Short + *"Surviving 1G to a Neutron Star: The Gravity Mission"* Long), Episode 2 (*"What If You Shrunk to the Size of an Atom?"* Short + Long mission), and per-episode word-timestamp audio manifests
- `scripts/` — Governance audit, `edge-tts` + procedural SFX audio pipeline, headless preview/thumbnail capture, deterministic MP4 renderer, and verification suite

## Commands

```bash
npm run dev                 # Launch interactive Quanta Labs 3D Studio workbench
npm run build               # Type-check and build production bundle
npm run audit               # Run Creative Director + MASTER SUPREME governance audit
npm test                    # Verify registry approvals, negative rejection tests, and audio manifests
npm run audio               # Synthesize US English voiceover + SFX + background bed for all episodes
npm run audio:ep001         # Synthesize EP-001 audio mix & ep001-audio-manifest.json
npm run audio:ep002         # Synthesize EP-002 audio mix & ep002-audio-manifest.json
npm run previews            # Render 1024x1024 asset previews and EP-001/EP-002 YouTube thumbnails
npm run render:short        # Render output/ep001-short-9x16.mp4 (1080x1920)
npm run render:long         # Render output/ep001-long-16x9.mp4 (1920x1080)
npm run render:ep002-short  # Render output/ep002-short-9x16.mp4 (1080x1920)
npm run render:ep002-long   # Render output/ep002-long-16x9.mp4 (1920x1080)
npm run render:all          # Full EP-001 pipeline: audit -> audio -> previews -> short -> long
```

Pass `-- --quality fast|master` (default `fast`: half-res capture upscaled with Lanczos, 24fps, 3 workers; `master`: native resolution, 30fps, bloom/full shadows) to any `render:*` command, e.g. `npm run render:ep002-short -- --quality master`.
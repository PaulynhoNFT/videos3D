# Mission 03–06 + Pilot — US Viral Squad 2027

Date: 2026-12-29. Format locked in Mission 01+02: **"What If You…?"** second-person animated stories in US English, one recurring 3D/cartoon hero, Shorts 45–65s + weekly long. Pilot episode 1: **"What if your phone battery was your life bar?"** Nothing posted, nothing spent, no account touched.

---

## Agent 04 — Format Reverse-Engineer: episode template

Common pattern extracted from the winning what-if / animated-story / scary-rules formats documented in Mission 01+02 (title-as-hook, one impossible rule, escalation beats, twist/comment ending), adapted to our own cast and stories.

### Second-by-second template (50s Short, 5 scenes × ~10s)

| Time | Beat | Shot / framing | On-screen text | Sound |
|---|---|---|---|---|
| 0–1s | Hook: the rule as a question | Hero big, centered, waist-up, eyes to camera, already moving | Hook line as subtitle + HUD at top | Voice starts immediately, no intro |
| 1–10s | Normal life + rule hits | Same hero, slight push-in; expression flips happy → worried | Subtitle only; HUD shows starting state (e.g. 100%) | Voice + one scene sound |
| 10–20s | Escalation 1: cost becomes visible | Cut closer to speaker; body/expression shows the rule's price | HUD drops (60%) | Voice + effect tied to rule |
| 20–30s | Escalation 2: problem/choice | New location, hero still big/centered; physical comedy of the rule | HUD critical (20%, red) | Voice faster, urgency |
| 30–40s | False solution / twist setup | Relief beat, then visual gag reveals the catch | HUD recovers (90%) | Voice + relief sound, then stop |
| 40–50s | Payoff + comment hook | Hero energized, points at camera | HUD full; final subtitle asks next rule | Voice ends on question to viewer |

Rules: new visual beat every 2–4s inside scenes; camera cuts to whoever speaks; hero fills the frame; subtitles synced, bottom-safe, never covering the mouth; HUD/UI only at the top; generated image itself contains **no text, letters, numbers, logos or subtitles** — all text is added in editing where it is exact.

### Copy this / never copy this
- **Copy this (format):** title = impossible question; viewer is the main character; one clear rule; normal beginning; rule gets stranger/costlier every beat; a problem to solve; twist payoff; ending question that makes people comment; recurring hero; HUD that visualizes the rule.
- **Never copy this (expression):** other creators' scripts, jokes, characters (including stickman mascots), names, music, footage, thumbnails, or episode premises taken from a specific video. Every episode: original rule, original lines, our hero, our voice.

### Three more original episodes proving the template
1. "What if gravity turned off for 10 seconds every hour?" — HUD: gravity timer; payoff: he schedules his jumps.
2. "What if every lie showed above your head?" — HUD: lie counter; payoff: silence becomes his superpower.
3. Scary test arm: "3 rules for the night shift" — HUD: rule checklist; payoff: rule 3 was never written down.

---

## Agent 03 — Production Architect: pipeline decision

| Route | Character consistency | Mouth/voice | Text reliability | Speed to 1 video/day | Cost | Failure modes |
|---|---|---|---|---|---|---|
| **Hybrid: AI hero scenes (reference-locked) + FFmpeg HUD/subtitles** ✅ | High with reference image (proven in pilot; 1 of 5 scenes drifted and was redone) | Generated voice + moving mouth in-scene; exact lines requested per scene | Perfect: text added in edit, never generated | 5 scenes + ~4 min render; fits daily | Generation credits only | Occasional off-model scene; background gibberish signs |
| Pure AI video, text baked in | Medium | Good | Poor: gibberish text/logos | Fast | Credits | Fatal text flaws, unfixable in edit |
| Three.js/Remotion programmatic | Perfect (code) | No acting/lip-sync; TTS needed | Perfect | Very fast after template built | Near zero | No emotion/acting; template/mass-production look; weak for story format (great for ranking backup) |
| Blender Python 3D | Perfect once rigged | Manual lip-sync | Perfect | Slow: rigging/animation per episode | Compute/time | Too slow for daily Shorts without a team |
| Filmed/live action | N/A | Real | Perfect | Medium | Props/locations | No impossible-rule visuals; Paulo on camera (not the format) |

**Chosen pipeline:** Agent 08 script (exact lines, ~20 words/scene) → hero reference image locked (Agent 06) → 5 AI scenes ~10s, 9:16, hero big/centered, no text in image → frame check per scene (1s/5s/9s) → redo only failed scene → Agent 07 FFmpeg edit: scale 1080×1920, battery/rule HUD at top, synced English subtitles, loudnorm → Agent 10 verdict on finished MP4 → Agent 09 packaging → Paulo's OK to post.
Checkpoints: reference approved before scenes; frames checked before editing; final MP4 frames + ffprobe checked before verdict. Fallback: ranking countdowns in Remotion/Three.js if scene generation becomes slow/expensive or consistency collapses.

---

## Agent 05 — Tech Stack Engineer: stack + tested prototype

| Tool | Job | Why | Cost | Risk |
|---|---|---|---|---|
| AI video generation (Muse) | Hero scenes with emotion, mouth, voice | Only route with acting + consistency at this speed | Credits | Off-model drift (mitigated by frame check + redo margin) |
| FFmpeg (drawbox/drawtext/ASS/loudnorm) | HUD, subtitles, concat, export | Deterministic, exact text, free | Free | Filter syntax quirks (found in prototype, below) |
| Python | Edit build script (`pilot/edit/build.py`) | Repeatable per-episode render | Free | — |
| Three.js / Remotion | **Backup only**: ranking format, physics loops | Perfect for data/board formats, wrong for acted stories | Free | Template look |
| Blender Python | Not now | Rig cost vs daily cadence | Free | Slow |
| C++ | **Rejected for this format** | No real-time 3D simulation needed; build/maintenance cost unjustified vs FFmpeg+AI scenes | — | — |

**Prototype actually tested (2026-12-29):** 10s 1080×1920 HUD test (`pilot/prototype-hud-test.mp4`): battery bar + "BATTERY 80%" + two-line subtitle via drawbox/drawtext. Result: works; render 7.2s for 10s of video on this VM. Limits found and solved: (1) animated drawbox width expression fails ("position, size or thickness out of range") → HUD uses fixed width per scene segment, which matches the story beats anyway; (2) `%` in drawtext needs `expansion=none`. Final pilot render uses the same proven filter chain per scene + ASS subtitles + loudnorm to -14 LUFS.

Folder structure: `pilot/hero-milo.png` (locked reference), `pilot/scenes/` (generated scenes incl. rejected take), `pilot/frames/` (frame checks + contact sheets), `pilot/edit/` (build.py + subs.ass), final MP4 at `pilot/what-if-phone-battery-life-bar-pilot.mp4`.

---

## Agent 06 — Casting & Voice Director: cast bible

**Hero: Milo** — 24, warm tan skin, short dark curly hair (tight curls), thick eyebrows, big brown eyes. **Locked outfit, never changes:** teal hoodie, dark blue jeans, white sneakers, orange backpack. Plain black smartphone, blank screen, no logo. Personality: optimistic, dramatic, quick to panic, quicker to adapt. Catchphrase slot: the closing question — "So tell me... what rule should hit me next?"
Reference image: `pilot/hero-milo.png` (approved frame-checked, no text/logos).
**Voice:** young American English male voice generated in-scene per exact script lines (no separate TTS available/tested in this environment — reported honestly; voice consistency across scenes is judged by Agent 10 and is the top item to lock with a dedicated TTS voice before series production).
Supporting cast: none in pilot (solo hero = maximum consistency). Max 3 recurring characters later, each with own reference + voice.

**Reusable prompt block (every scene):**
> Vertical 9:16 polished 3D cartoon animation, 10 seconds. Use the exact same hero from the reference image: Milo, tan skin, short dark curly hair, big brown eyes, teal hoodie, dark blue jeans, white sneakers, orange backpack. [SCENE ACTION, hero big and centered, camera on the speaker]. He speaks in a young American English male voice, mouth moving in sync, saying exactly: "[EXACT LINE]". No text, no letters, no numbers, no subtitles, no logos, no watermark anywhere in the image. Only his voice and [SCENE SOUNDS], no music.

**Do / don't:** do keep curls, hoodie, backpack, phone blank; don't change hairstyle/skin/outfit, add people in close-up, add signs/posters with writing, or let the hero shrink in frame. Consistency checklist for Agent 10: curls + tan skin + teal hoodie + orange backpack present in every checked frame; no readable text/logo in generated image; mouth visible and moving; hero big/centered.

Voice test lines: the five pilot lines below.

---

## Agent 08 — Pilot script (exact lines)

Hook options: 1) "What if your phone battery was your life bar?" ✅ (rule + stakes in 8 words) 2) "My battery is my health bar." 3) "At 20%, I start lagging."
Title for Agent 09: "What If Your Phone Battery Was Your Life Bar? 🔋"

| Scene | Time | Visual | Exact line (Milo, US English) | HUD |
|---|---|---|---|---|
| 1 | 0–10s | Bedroom morning, smiling → worried at phone | "What if your phone battery was your life bar? I woke up at one hundred percent. Then I opened my phone..." | 100% |
| 2 | 10–20s | Scrolling fast, energy draining, eyelids drooping | "Every scroll drained me. Ten videos later, I was at sixty percent... and I could barely keep my eyes open." | 60% |
| 3 | 20–30s | Sidewalk, lagging walk, lunges at wall outlet | "At thirty percent, my legs went slow. At twenty, my voice started lagging. I needed a charger. Fast." | 20% red |
| 4 | 30–40s | Plugged in, glowing relief → yanked back by short cable | "I plugged in and felt amazing. Ninety percent! Then I saw the problem... the cable was three feet long." | 90% |
| 5 | 40–50s | Sunny park, jogging, points at camera | "Airplane mode on. Battery saved. Energy back. So tell me... what rule should hit me next?" | 100% |

On-screen text: subtitles of the exact lines + top HUD only. Nothing else.

---

## Production log (honest)

- Videos generated: **6 of 6 allowed** (5 scenes + 1 redo). Scene 4 first take **rejected before editing**: hair changed to straight brown, lighter skin, backpack missing — off-model. Redone with reinforced identity prompt; redo passed frame check.
- Frame checks (1s/5s/9s per scene, contact sheets in `pilot/frames/`): Scenes 1, 2, 5 hero on-model, big/centered, mouth moving. Scene 3 hero on-model; background street signs contain small gibberish writing and background people appear — noted for Agent 10. Scene 2 background poster shows a partial studio-like word at top edge — noted. Scene 5 opens on plain background for ~1s before park appears — noted.
- Voice is the in-scene generated voice; exact-line delivery could not be independently transcribed in this environment (no local speech-to-text), so word-perfect delivery is **unverified** — subtitles carry the script lines. This caps the voice/audio score.
- Edit: FFmpeg concat of 5 scenes scaled to 1080×1920, per-scene battery HUD, ASS English subtitles timed per beat, loudnorm. Final file checked with ffprobe + frames (see verdict).

## Agent 10 — Master Chief verdict

Judged on the finished MP4 (`pilot/what-if-phone-battery-life-bar-pilot.mp4`, 50.0s, 1080×1920, 30fps, mean volume -16.5 dB, max -1.4 dB), frames checked at 2s/15s/25s/35s/47s plus per-scene contact sheets.

| Category | Score | Evidence |
|---|---|---|
| Hook (first 1s) | 8 | Rule question + BATTERY 100% HUD immediately; hero full-body rather than close-up costs a point |
| Retention / pacing | 7 | Five clear beats, HUD drops keep the loop open; scene 5 opens ~1s on plain background before the park |
| Story clarity | 9 | Rule, cost, hunt, false solution, payoff all readable without sound |
| Character consistency | 8 | Milo on-model in all 5 final scenes after scene 4 redo; minor lighting/style shift in scene 2 |
| Voice / audio | 6 | In-scene generated US voice, loudness normalized; exact-line delivery unverified (no transcription available) and voice not yet locked via dedicated TTS |
| Subtitles / on-screen text | 7 | Edit-added subtitles exact and clear of the mouth, beat-synced not word-synced; generated background writing in scene 3 (street signs/posters) and a partial poster word in scene 2 |
| Visual quality | 8 | Polished 3D cartoon, big centered hero, expressive acting; background text flaws above |
| Originality / copyright safety | 9 | Original rule, script, hero, HUD; no copied character/music/footage |
| Title / first-frame promise | 9 | Battery-as-life-bar delivered literally via HUD + story |
| Loop / next-episode pull | 8 | Closing question invites comments/next rule |
| **Average** | **7.9** | Below the 8.0 bar |

### Verdict: REJECTED ❌ (close — one fix round)
Fatal flaw under squad rules: gibberish background text on screen (scene 3 signs/posters, ~20–30s; scene 2 poster edge, ~10–20s). Average 7.9 also misses the ≥8.0 bar. Nothing posts. This pilot proves the pipeline and the hero; it is not yet the publishable episode 1.

### Exact redo list (next generation round; this mission's 6-video limit is exhausted)
- **Production / Agent 06:** regenerate scene 3 only — plain brick wall + outlet, no signs, no posters, no background people, same Milo prompt block. If scene 2 is regenerated in the same round, plain bedroom wall behind him, no posters.
- **Agent 06:** lock one dedicated US TTS voice for Milo before series production; re-voice or verify exact lines with transcription.
- **Agent 07:** word-level subtitle sync after transcription; trim scene 5's plain-background opening (~1s) or start it in the park; keep HUD/subtitle design as-is (approved).
- **Agent 08:** no script change. **Agent 04/03/05:** template, pipeline and stack approved as tested.
- Re-edit, then Agent 10 re-judges the new finished MP4 (round 2 of max 3).

---

## Round 2 — scene 3 redo + re-edit + re-verdict (2026-12-29, Paulo approved)

What was redone, exactly per the Master Chief's list:
- **Scene 3 regenerated (1 of max 3 generations used, accepted first take):** same script line, Milo identical to reference, big/centered, in front of a completely plain light-gray wall with one white outlet. No signs, posters, frames, screens, extra people, text or logos. Frame-checked at 1s/3s/5s/7s/9s: clean, on-model, mouth moving. File: `pilot/scenes/media-generation-scene03-charger-hunt-redo-v2-0-25e1e2b7-4d08-42b4-9c1e-23678670aab7.mp4`.
- **Scene 2 poster fixed in editing, no regeneration:** 1.14× bottom-aligned crop removes the poster band with the partial "PIXA" writing; hero gets bigger, hair top slightly cropped in the closest frames, no visible quality loss.
- **Scene 5 plain opening removed:** first 1.2s of video trimmed (park from frame one), remaining video slowed ×1.136 to fill the beat, audio untouched so no words were cut.
- **Subtitles word-by-word:** ASS karaoke highlight (words turn yellow as spoken), phrase timings taken from silencedetect speech segments of each scene, word timing distributed inside each phrase. Exact script text, clear of the mouth. Build: `pilot/edit/build_v2.py` + `edit/subs-v2.ass`.
- **Voice — honest limit:** no TTS and no speech-to-text available in this environment (checked: edge-tts/piper/espeak/whisper all absent), so Milo's dedicated US TTS voice could NOT be locked and exact-line delivery remains unverified. In-scene generated voice kept, loudnorm applied. This caps the voice score at 6 and remains the #1 item before series production.
- **Final v2:** `pilot/what-if-phone-battery-life-bar-pilot-v2.mp4` — 50.0s, 1080×1920, 30fps, mean -16.7 dB / max -1.4 dB, ffprobe + frames checked at 1/5/12/17/22/27/33/38/42/47s. V1 preserved.

### Agent 10 — Master Chief verdict, round 2 of 3

| Category | R1 | R2 | Evidence |
|---|---|---|---|
| Hook (first 1s) | 8 | 8 | Rule question + HUD immediate; still full-body opening |
| Retention / pacing | 7 | 8 | Plain scene-5 opening gone; karaoke subtitles pull the eye |
| Story clarity | 9 | 9 | Unchanged, readable muted |
| Character consistency | 8 | 8 | Milo on-model all 5 scenes; scene 3 hoodie reads slightly bluer |
| Voice / audio | 6 | 6 | Still unverified exact lines, no locked TTS voice — floor score, not below |
| Subtitles / on-screen text | 7 | 9 | Word-level karaoke, exact text; zero generated background writing now |
| Visual quality | 8 | 9 | Scene 3 plain wall clean; scene 2 crop removes poster text |
| Originality / copyright safety | 9 | 9 | Original rule/script/hero/HUD |
| Title / first-frame promise | 9 | 9 | Delivered literally |
| Loop / next-episode pull | 8 | 8 | Closing question to comments |
| **Average** | **7.9** | **8.3** | Above the 8.0 bar, no category below 6, zero fatal flaws |

### Verdict: APPROVED ✅ (round 2)
The pilot passes the squad bar. Approval is not posting: publishing still needs Paulo's explicit OK and Agent 09 packaging (title/first frame/description/pinned comment, AI labeling where required). Before series production: lock one dedicated US TTS voice for Milo and verify exact lines with transcription, so voice stops being the floor score.

# Style Decision — How Blocky? (Agent 02, with Agent 01/04 evidence)

Date: 2026-12-29. Ordered by Paulo: compare with what succeeds in the USA and decide.

## What is winning in the US right now (Dec 2026 evidence)
- The breakout wave is blocky story Shorts: "In this town / In this world" impossible-rule stories told by a blocky avatar, first line states the rule, fast cuts, word-by-word captions. Examples reported Nov–Dec 2026: Gelo Stories ~17M and ~12M views on rule stories; small accounts under 30k followers reaching 1–2M views in days; a 8,190-subscriber channel at 1.1M in nine days.
- The winning look is unmistakably BLOCK: square head, printed/simple face, chunky sculpted hair, rectangular torso, block arms/hands/legs, flat colors, simple sets. Viewers recognize the genre in the first frame, muted, on a phone.
- Measured pattern from top Roblox animation Shorts (100 Shorts, ~3B views reported): voice starts at 0.0s, danger/rule visible by 2s, ~200 words/minute, new shot ~every 1.5s, twist every 15–20s.
- Risk named by every source: YouTube inauthentic-content policy — templated storylines and characters stuck in the same situation. Original stories + distinct cast identity are the protection.

## Our current block references vs the winners
Our v1 block cast (cast/block-style/*-block.webp) is polished toy-cartoon: rounded heads, detailed fabric, realistic proportions softened. It is beautiful, but next to the winners it reads as "Pixar-style cartoon", not as the block genre the US audience is clicking. It is also harder to keep consistent in AI generation (detailed hair/face/fabric drift more).

## DECISION (Agent 02): go MORE square — "Block Level 2", still 100% our identity
- Head: big cube-like block with softly rounded corners, flat sides.
- Torso/arms/legs: clean rectangles with beveled edges; simple block hands.
- Face: OUR expressive face — big eyes, thick brows, moving mouth — never a copied face decal.
- Hair: sculpted solid piece in each character's locked style/color.
- Colors: flat signature color blocks (Milo teal/orange, Maya mustard/purple, Brooks navy/burgundy, Rosa coral/brown), matte toy finish, minimal fabric detail.
- Never: game logos, brand names, studs, copied avatar items/characters, baseplate sets copied from the game.
- Identity locks unchanged: weight/build differences stay readable in block form (Brooks broad/tall, Rosa short/round, Maya slim, Milo average-soft).

Why: instant genre recognition in frame 1 (what the winners have), easier consistency for Agent 11 (simple shapes drift less), and a look that is still ours — a viewer should say "that's Milo", not "that's a Roblox avatar".
Production note for episode 2: adopt the winners' pacing inside our format — rule in line 1, faster cuts, word captions already done; keep our 50s template but cut scenes into shorter beats.

## Enforcement Addendum (2026-12-29 — Episode 1 v1 Rejection)
Episode 1 v1 was **NOT APPROVED** by Muse because Milo drifted toward a rounded Pixar-like 3D look instead of strict Block Level 2 geometry. From Episode 1 v2 onward:
- **Mandatory prompt style lock (verbatim in every generation):** *"Strict Block Level 2 stylized blocky toy figure: square cube head with flat vertical sides and crisp beveled corners, flat-sided rectangular torso, rectangular blocky arms and legs, chunky simple block hands, flat matte signature colors, original expressive face. NOT rounded, NOT Pixar, NOT Disney, NOT realistic proportions."*
- **Side-by-side gate check:** Compare every generated frame against `cast/block-v2/milo-block-v2-cube-locked.webp` (`milo-block-v2-white-blue-eyes.webp` **RETIRED — DO NOT USE**) and `maya/mr-brooks/rosa-block-v2.webp`. **Rounded head/body = FATAL STYLE DRIFT → immediate reject, count the redo, regenerate that scene only.**


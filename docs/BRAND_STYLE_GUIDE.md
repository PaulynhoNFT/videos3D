# Quanta Labs — Official Brand Style Guide (v1.0.0)

> *"Big Science. Small Heroes. Zero Boring."*

**Status:** `APPROVED` by **MASTER SUPREME**  
**Exclusive Niche:** High-accuracy scientific storytelling via stylized 3D cartoon animation (English, US market).  
**Format Strategy (2027):** Serialized 3D Science Adventure Series with recurring cast & ongoing lab lore — **9:16 Shorts (~45s hook + cliffhanger)** funneling viewers via YouTube *Related Video* into **16:9 Long-Form Missions**.

---

## 1. Visual Signature: "Bevel-Vinyl Toy-Cinematic"

Broadly inspired by the warmth, geometric clarity, and accessibility of toy-cartoon 3D animations (like Roblox-style storytelling), while establishing a **100% original, proprietary studio universe**:

- **Geometry:** Chamfered/rounded capsule-hex silhouettes (`RoundedBoxGeometry`, `CapsuleGeometry`, beveled hex extrusions). **Strictly prohibited:** raw boxy R6 rigs, stud textures, or copied third-party avatars.
- **Materials:**
  - `MAT-001` **Vinyl Body:** Satin matte (`roughness 0.42`, `metalness 0.04`).
  - `MAT-002` **Anodized Metal:** Brushed accents (`roughness 0.28`, `metalness 0.78`).
  - `MAT-003` **Holo Emissive:** Translucent luminous cyan/mint/amber surfaces tuned for controlled bloom.
  - `MAT-004` **Lab Surface:** Clean architectural surfaces (`roughness 0.50`, `metalness 0.18`) that keep bright heroes instantly readable.
- **Lighting:** Mandatory 3-point + rim rig (`key`, `fill`, `rim`), `ACESFilmicToneMapping`, soft PCF shadows, gentle selective bloom (`strength: 0.38`, `threshold: 0.84`).

## 2. Official Color Palette

| Token | Hex | Usage |
| :--- | :--- | :--- |
| Alabaster | `#F4F7FB` | Lab coats, bright trims, captions |
| Deep Cobalt | `#1E40AF` | Nova's signature accent, emblem base |
| Quantum Cyan | `#00E5FF` | Primary energy, holograms, active subtitle highlight |
| Solar Amber | `#FF9F1C` | Kip's jumpsuit, secondary highlight |
| Signal Coral | `#FF4D6D` | Warning stripes, emergency buttons, callouts |
| Carbon Slate | `#252A34` | Undersuits, console frames |
| Titanium Silver | `#DCE3EC` | BIT-9 chassis, brushed trim |
| Mint Neon | `#00F5D4` | Quantum realm & bio/atom rings |
| Alert Magenta | `#FF2E63` | High-G alarm rim lighting |
| Cosmic Indigo | `#0B1026` | Space backdrop & caption pill backing |
| Nebula Violet | `#6D28D9` | Space horizon accents |

## 3. Permanent Cast

1. **Dr. Nova Vance (`CHAR-001`)** — Chief Physicist & Mission Commander (`en-US-AvaNeural`). Height `1.80m`, ratio `0.28`.
2. **Kip Spark (`CHAR-002`)** — Fearless Field Tester & Chaos Catalyst (`en-US-AndrewNeural`). Height `1.62m`, ratio `0.31`.
3. **BIT-9 (`CHAR-003`)** — Hovering Holographic Lab Assistant Drone (`en-US-ChristopherNeural`). Width `0.68m`, hexagonal titanium shell + animated LED waveform visor.

## 4. Reusable 3D Worlds

- **`ENV-001` Quanta Lab Deck** — Main modular research bay with Q-hex emblem, overhead light arches, test ring, and shrink-ray teaser shelf.
- **`ENV-002` Cosmic Gravity Arena** — Deep space observatory with Earth/Jupiter/Sun spheres and curved spacetime pit.
- **`ENV-003` Quantum Micro Realm** — Subatomic space for atomic shells, electron collapse, and future shrink-ray episodes.

## 5. Cinematic & Safe-Zone Standards

- **Zero Static Shots:** Max `4.5s` per shot in `9x16` Shorts, `6.5s` in `16x9` Long-form.
- **Shorts Hook:** Mandatory visual/narrative hook within `<= 2.5s`.
- **Shorts UI Safe Zones:** Top `10%`, bottom `22%`, right `16%`, left `6%` kept clear of critical titles/CTAs.
- **Scientific Accuracy:** Every episode embeds verified physics formulas and accuracy notes reviewed by the Creative Director and **MASTER SUPREME**.

## 6. Governance (Creative Director + MASTER SUPREME)

Run `npm run audit` at any time. Rendering scripts (`render:short`, `render:long`) automatically invoke `runMasterSupremeReview()` and **abort** if any asset is unapproved, off-brand, inconsistent, or violates pacing/originality standards.

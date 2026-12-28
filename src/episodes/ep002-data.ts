import type { EpisodeDefinition } from '../governance/types.ts';

const SHARED_EP002_ASSETS = [
  'CHAR-001',
  'CHAR-002',
  'CHAR-003',
  'ENV-001',
  'ENV-003',
  'PROP-002',
  'PROP-006',
  'PROP-007',
  'PROP-008',
  'MAT-001',
  'MAT-002',
  'MAT-003',
  'MAT-004',
  'LIGHT-001',
  'LIGHT-002',
  'LIGHT-004',
  'VFX-002'
];

export const EP002_SHORT: EpisodeDefinition = {
  id: 'EP-002-SHORT',
  slug: 'ep002-short',
  title: 'What If You Shrunk to the Size of an Atom?',
  format: '9x16',
  templateId: 'TMPL-001',
  relatedVideoId: 'EP-002-LONG',
  thumbnailTitle: 'SHRUNK TO AN ATOM!',
  thumbnailSubtitle: 'EPISODE 2 • QUANTA LABS',
  ctaSubtext: 'Quantum Tunneling Rescue Mission',
  referencedAssets: [...SHARED_EP002_ASSETS, 'TMPL-001'],
  scientificFacts: [
    {
      id: 'SCI-201',
      claim: 'A human red blood cell is roughly 7–8 micrometers wide (~7.5 × 10^-6 m), about 10× narrower than a human hair.',
      formula: 'd_RBC ≈ 7.5 × 10^-6 m ≈ 0.1 × d_hair',
      verificationNote: 'Standard human erythrocyte biconcave disc diameter (~7.2–8.0 µm) compared with typical scalp hair (~70–80 µm).'
    },
    {
      id: 'SCI-202',
      claim: 'A DNA double helix is ~2 nm wide (2 × 10^-9 m), nearly 4,000× narrower than a red blood cell.',
      formula: 'd_RBC / d_DNA ≈ (7.5 × 10^-6 m) / (2 × 10^-9 m) = 3,750',
      verificationNote: 'B-form DNA outer helix diameter is ~2.0 nm, roughly 3,750× (~4,000×) smaller than a 7.5 µm red blood cell.'
    },
    {
      id: 'SCI-203',
      claim: 'An atom (~0.1–0.3 nm) is ~100,000× wider than its nucleus (~1–10 fm), leaving >99.9999999999% empty space (stadium vs marble analogy).',
      formula: 'V_nuc / V_atom = (r_nuc / r_atom)^3 ≈ (10^-5)^3 = 10^-15',
      verificationNote: 'Carbon covalent diameter ~0.14 nm vs nuclear diameter ~1–10 fm; 1 − 10^-15 gives >99.9999999999% non-nuclear volume.'
    },
    {
      id: 'SCI-204',
      claim: 'Electrons behave as quantum probability clouds (|psi(r)|^2) rather than classical orbiting balls, and can cross classically forbidden barriers via quantum tunneling.',
      formula: 'P(r) = |psi(r)|^2 ; T ≈ exp(-2 * kappa * L)',
      verificationNote: 'Born rule probability density from the Schrödinger equation and WKB tunneling transmission factor across a finite barrier of width L.'
    }
  ],
  lines: [
    {
      id: 's1',
      speaker: 'kip',
      emotion: 'happy',
      text: 'Hey Nova, what does this button do?',
      sfxAfter: 'shrink_zap',
      pauseAfterSec: 0.14
    },
    {
      id: 's2',
      speaker: 'nova',
      emotion: 'panic',
      text: 'Kip, wait! That is the Quantum Shrink Ray!',
      sfxAfter: 'whoosh',
      pauseAfterSec: 0.14
    },
    {
      id: 's3',
      speaker: 'bit9',
      emotion: 'scan',
      text: 'Shrink complete! Past an eight-micrometer blood cell and two-nanometer DNA!',
      sfxAfter: 'whoosh',
      pauseAfterSec: 0.14
    },
    {
      id: 's4',
      speaker: 'kip',
      emotion: 'amazed',
      text: 'Whoa! This glowing atom is huge—where is the nucleus?!',
      pauseAfterSec: 0.12
    },
    {
      id: 's5',
      speaker: 'nova',
      emotion: 'focused',
      text: 'Welcome inside one carbon atom: zero point one four nanometers across.',
      pauseAfterSec: 0.14
    },
    {
      id: 's6',
      speaker: 'nova',
      emotion: 'amazed',
      text: 'Scale it up to a football stadium, and the nucleus is one marble in the center.',
      pauseAfterSec: 0.14
    },
    {
      id: 's7',
      speaker: 'bit9',
      emotion: 'deadpan',
      text: 'Atoms are over ninety-nine point nine nine nine nine percent empty space. Mostly vibes.',
      pauseAfterSec: 0.14
    },
    {
      id: 's8',
      speaker: 'kip',
      emotion: 'worried',
      text: 'Whoa! I leaned on this energy wall and phased halfway through!',
      sfxAfter: 'whoosh',
      pauseAfterSec: 0.12
    },
    {
      id: 's9',
      speaker: 'bit9',
      emotion: 'alarm',
      text: 'Warning! Quantum tunneling detected. Kip is stuck in the barrier!',
      sfxAfter: 'alarm_pulse',
      pauseAfterSec: 0.12
    },
    {
      id: 's10',
      speaker: 'nova',
      emotion: 'amazed',
      text: 'Can we pull Kip out using real wave physics? Tap the related video for the Quantum Tunneling Rescue Mission!',
      pauseAfterSec: 0.35
    }
  ],
  shots: [
    {
      id: 'short-01',
      lineIds: ['s1'],
      targetDurationSec: 2.2,
      environment: 'quanta_lab',
      lighting: 'lab_default',
      cameraPreset: 'hero_dolly',
      cameraFrom: [0.65, 1.55, 3.25],
      cameraTo: [0.85, 1.48, 2.35],
      cameraTarget: [0.62, 1.25, 0.2],
      fov: 40,
      gravityG: 1,
      gravityLabel: '1.0 G',
      showShrinkRayProp: true,
      showShrinkRayGlow: true,
      isHook: true,
      calloutBadge: 'EXPERIMENT #002',
      calloutSub: 'QUANTUM SHRINK RAY',
      purpose: 'Immediate visual hook showing Kip grabbing and triggering the blinking Quantum Shrink Ray.',
      cast: {
        nova: { position: [-1.05, 0, -0.1], rotationY: 0.55, anim: 'idle_breathe', emotion: 'worried' },
        kip: { position: [0.58, 0, 0.2], rotationY: -0.28, anim: 'press_button', emotion: 'happy', lookAtCamera: true },
        bit9: { position: [0.02, 0, -0.35], rotationY: 0.1, anim: 'drone_hover', emotion: 'normal' }
      }
    },
    {
      id: 'short-02',
      lineIds: ['s2'],
      targetDurationSec: 2.9,
      environment: 'quanta_lab',
      lighting: 'lab_alert',
      cameraPreset: 'impact_shake',
      cameraFrom: [-0.3, 1.52, 3.8],
      cameraTo: [-0.05, 1.42, 2.9],
      cameraTarget: [0.05, 1.32, 0.1],
      fov: 44,
      gravityG: 1,
      gravityLabel: 'SHRINKING!',
      showShrinkRayProp: true,
      showShrinkRayGlow: true,
      alertPulse: 0.9,
      calloutBadge: 'SCALE OVERRIDE!',
      calloutSub: 'SUBATOMIC DROP ARMED',
      purpose: 'High-energy shrink flash and conflict escalation as Nova warns Kip.',
      cast: {
        nova: { position: [-0.95, 0, 0.18], rotationY: 0.45, anim: 'panic_flail', emotion: 'panic' },
        kip: { position: [0.6, 0, 0.15], rotationY: -0.4, anim: 'excited_bounce', emotion: 'amazed' },
        bit9: { position: [0.02, 0, -0.2], rotationY: 0, anim: 'drone_alarm_spin', emotion: 'alarm' }
      }
    },
    {
      id: 'short-03',
      lineIds: ['s3'],
      targetDurationSec: 3.8,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'orbit_reveal',
      cameraFrom: [-0.6, 2.25, 4.9],
      cameraTo: [0.5, 1.95, 3.9],
      cameraTarget: [0.0, 1.55, -0.4],
      fov: 42,
      gravityG: 0.2,
      gravityLabel: '2 nm SCALE',
      showMicroScaleProp: true,
      showHoloDisplay: true,
      holoCustom: {
        title: 'SCALE LADDER',
        headline: 'MICRO -> NANO',
        metrics: [
          { label: 'BLOOD CELL', value: '8 µm', color: '#FF4D6D' },
          { label: 'DNA HELIX', value: '2 nm', color: '#00F5D4' },
          { label: 'RATIO', value: '~3,750×', color: '#FF9F1C' }
        ]
      },
      calloutBadge: 'RBC 8 µm • DNA 2 nm',
      calloutSub: '3,750× SCALE JUMP',
      purpose: 'Showcase team shrinking past the giant red blood cell and spinning DNA double helix.',
      cast: {
        nova: { position: [-1.25, 0, 0.72], rotationY: 0.4, anim: 'zero_g_float', emotion: 'focused' },
        kip: { position: [1.25, 0, 0.72], rotationY: -0.4, anim: 'zero_g_float', emotion: 'amazed' },
        bit9: { position: [0.0, 0, 0.95], rotationY: 0, anim: 'drone_project_holo', emotion: 'scan' }
      }
    },
    {
      id: 'short-04',
      lineIds: ['s4'],
      targetDurationSec: 3.4,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'closeup_react',
      cameraFrom: [0.55, 1.68, 3.5],
      cameraTo: [0.15, 1.78, 2.95],
      cameraTarget: [0.1, 1.65, -0.35],
      fov: 40,
      gravityG: 0.1,
      gravityLabel: '0.14 nm',
      showQuantumAtom: true,
      showHoloDisplay: true,
      atomCollapse: 0,
      holoCustom: {
        title: 'ATOMIC TELEMETRY',
        headline: 'CARBON-12',
        metrics: [
          { label: 'DIAMETER', value: '0.14 nm', color: '#00E5FF' },
          { label: 'NUCLEUS', value: '~5 fm', color: '#FF9F1C' },
          { label: 'EMPTY SPACE', value: '>99.9999%', color: '#00F5D4' }
        ]
      },
      calloutBadge: 'INSIDE ONE ATOM',
      calloutSub: 'SEARCHING FOR NUCLEUS',
      purpose: 'Capture Kip amazed inside the towering carbon atom orbital chamber.',
      cast: {
        nova: { position: [-1.3, 0, 0.75], rotationY: 0.42, anim: 'idle_breathe', emotion: 'happy' },
        kip: { position: [1.18, 0, 0.65], rotationY: -0.35, anim: 'zero_g_float', emotion: 'amazed', lookAtCamera: true },
        bit9: { position: [0.0, 0, 0.95], rotationY: 0, anim: 'drone_project_holo', emotion: 'scan' }
      }
    },
    {
      id: 'short-05',
      lineIds: ['s5'],
      targetDurationSec: 3.6,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'hero_dolly',
      cameraFrom: [-1.45, 1.85, 3.9],
      cameraTo: [-0.85, 1.72, 3.1],
      cameraTarget: [-0.3, 1.62, -0.45],
      fov: 40,
      gravityG: 0.1,
      gravityLabel: 'CARBON-12',
      showQuantumAtom: true,
      showHoloDisplay: true,
      atomCollapse: 0,
      holoCustom: {
        title: 'CARBON ATOM',
        headline: '0.14 nm WIDE',
        metrics: [
          { label: 'PROTONS', value: '6 p+', color: '#FF4D6D' },
          { label: 'ELECTRONS', value: '6 e-', color: '#00E5FF' },
          { label: 'ORBITAL', value: '|psi(r)|²', color: '#00F5D4' }
        ]
      },
      calloutBadge: 'CARBON: 0.14 nm',
      calloutSub: '14× SMALLER THAN DNA',
      purpose: 'Deliver carbon atom diameter telemetry with Nova addressing viewers directly.',
      cast: {
        nova: { position: [-1.1, 0, 0.68], rotationY: 0.2, anim: 'talk_explain', emotion: 'focused', lookAtCamera: true },
        kip: { position: [1.28, 0, 0.7], rotationY: -0.42, anim: 'zero_g_float', emotion: 'amazed' },
        bit9: { position: [0.18, 0, 0.85], rotationY: -0.1, anim: 'drone_project_holo', emotion: 'normal' }
      }
    },
    {
      id: 'short-06',
      lineIds: ['s6'],
      targetDurationSec: 4.0,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'wide_establish',
      cameraFrom: [0.0, 2.35, 5.1],
      cameraTo: [-0.55, 2.05, 4.1],
      cameraTarget: [0.0, 1.72, -0.55],
      fov: 44,
      gravityG: 0.1,
      gravityLabel: '100,000×',
      showQuantumAtom: true,
      showHoloDisplay: true,
      atomCollapse: 0,
      holoCustom: {
        title: 'SCALE ANALOGY',
        headline: 'STADIUM vs MARBLE',
        metrics: [
          { label: 'ATOM SHELL', value: 'STADIUM', color: '#00E5FF' },
          { label: 'NUCLEUS', value: '1 MARBLE', color: '#FF9F1C' },
          { label: 'DIAMETER', value: '~100,000×', color: '#00F5D4' }
        ]
      },
      calloutBadge: 'STADIUM vs MARBLE',
      calloutSub: 'NUCLEUS AT THE 50-YD LINE',
      purpose: 'Visualize the iconic football stadium versus center marble nuclear scale ratio.',
      cast: {
        nova: { position: [-1.32, 0, 0.65], rotationY: 0.3, anim: 'talk_explain', emotion: 'amazed', lookAtCamera: true },
        kip: { position: [1.32, 0, 0.65], rotationY: -0.35, anim: 'eureka_jump', emotion: 'amazed' },
        bit9: { position: [0.0, 0, 1.05], rotationY: 0, anim: 'drone_hover', emotion: 'happy' }
      }
    },
    {
      id: 'short-07',
      lineIds: ['s7'],
      targetDurationSec: 4.1,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'orbit_reveal',
      cameraFrom: [1.2, 2.0, 4.4],
      cameraTo: [0.15, 1.88, 3.6],
      cameraTarget: [0.0, 1.68, -0.4],
      fov: 40,
      gravityG: 0.1,
      gravityLabel: 'EMPTY!',
      showQuantumAtom: true,
      showHoloDisplay: true,
      atomCollapse: 0,
      holoCustom: {
        title: 'VOLUME BREAKDOWN',
        headline: '>99.9999% EMPTY',
        metrics: [
          { label: 'NUCLEUS VOL', value: '~10⁻¹⁵', color: '#FF9F1C' },
          { label: 'PROB CLOUD', value: '|psi|²', color: '#00E5FF' },
          { label: 'EMPTY SPACE', value: '99.999999%', color: '#00F5D4' }
        ]
      },
      calloutBadge: '99.9999% EMPTY SPACE',
      calloutSub: 'PROBABILITY CLOUD ONLY',
      purpose: 'Deliver BIT-9 dry comedic punchline paired with empty-space math breakdown.',
      cast: {
        nova: { position: [-1.3, 0, 0.72], rotationY: 0.4, anim: 'idle_breathe', emotion: 'happy' },
        kip: { position: [1.3, 0, 0.72], rotationY: -0.4, anim: 'zero_g_float', emotion: 'worried' },
        bit9: { position: [0.0, 0, 0.92], rotationY: 0, anim: 'drone_project_holo', emotion: 'deadpan', lookAtCamera: true }
      }
    },
    {
      id: 'short-08',
      lineIds: ['s8'],
      targetDurationSec: 3.6,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'dramatic_low',
      cameraFrom: [1.35, 0.95, 3.8],
      cameraTo: [0.72, 1.25, 2.95],
      cameraTarget: [0.65, 1.25, 0.05],
      fov: 42,
      gravityG: 0.1,
      gravityLabel: 'PHASE!',
      showTunnelBarrier: true,
      showHoloDisplay: true,
      holoCustom: {
        title: 'BARRIER SENSOR',
        headline: 'WALL BREACH',
        danger: true,
        metrics: [
          { label: 'STATE', value: 'PHASED', color: '#FF2E63' },
          { label: 'EFFECT', value: 'TUNNELING', color: '#FF9F1C' },
          { label: 'BARRIER', value: 'V > E', color: '#00E5FF' }
        ]
      },
      calloutBadge: 'PHASING THROUGH!',
      calloutSub: 'QUANTUM ENERGY BARRIER',
      purpose: 'Introduce the glowing tunnel barrier as Kip phases halfway through on contact.',
      cast: {
        nova: { position: [-1.18, 0, 0.45], rotationY: 0.52, anim: 'panic_flail', emotion: 'panic' },
        kip: { position: [0.85, 0, 0.0], rotationY: -0.25, anim: 'panic_flail', emotion: 'worried', lookAtCamera: true },
        bit9: { position: [-0.25, 0, 0.55], rotationY: 0.35, anim: 'drone_project_holo', emotion: 'scan' }
      }
    },
    {
      id: 'short-09',
      lineIds: ['s9'],
      targetDurationSec: 3.1,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'impact_shake',
      cameraFrom: [-0.55, 1.65, 3.9],
      cameraTo: [0.25, 1.55, 3.15],
      cameraTarget: [0.2, 1.38, 0.0],
      fov: 42,
      gravityG: 0.1,
      gravityLabel: 'TUNNEL!',
      showTunnelBarrier: true,
      alertPulse: 0.95,
      calloutBadge: 'TUNNELING ALERT!',
      calloutSub: 'KIP TRAPPED IN BARRIER',
      purpose: 'Raise cliffhanger urgency with BIT-9 alarm spin and pulsing magenta energy ring.',
      cast: {
        nova: { position: [-1.15, 0, 0.48], rotationY: 0.48, anim: 'panic_flail', emotion: 'panic' },
        kip: { position: [0.85, 0, 0.0], rotationY: -0.3, anim: 'panic_flail', emotion: 'panic' },
        bit9: { position: [-0.15, 0, 0.6], rotationY: 0, anim: 'drone_alarm_spin', emotion: 'alarm' }
      }
    },
    {
      id: 'short-10',
      lineIds: ['s10'],
      targetDurationSec: 4.3,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'closeup_react',
      cameraFrom: [-0.85, 1.62, 3.2],
      cameraTo: [-0.5, 1.54, 2.55],
      cameraTarget: [-0.4, 1.4, 0.15],
      fov: 40,
      gravityG: 0.1,
      gravityLabel: 'RESCUE',
      showTunnelBarrier: true,
      alertPulse: 0.7,
      isRelatedVideoCta: true,
      calloutBadge: 'RESCUE MISSION READY',
      calloutSub: 'TAP RELATED VIDEO BELOW',
      purpose: 'Direct viewer funnel CTA inviting viewers to watch the full EP-002-LONG rescue mission.',
      cast: {
        nova: { position: [-0.58, 0, 0.45], rotationY: 0.08, anim: 'talk_explain', emotion: 'amazed', lookAtCamera: true },
        kip: { position: [0.9, 0, -0.05], rotationY: -0.35, anim: 'panic_flail', emotion: 'panic' },
        bit9: { position: [-1.2, 0, 0.25], rotationY: 0.35, anim: 'drone_project_holo', emotion: 'alarm' }
      }
    }
  ]
};

export const EP002_LONG: EpisodeDefinition = {
  id: 'EP-002-LONG',
  slug: 'ep002-long',
  title: 'Inside One Atom: The Quantum Tunneling Rescue',
  format: '16x9',
  templateId: 'TMPL-002',
  thumbnailTitle: 'INSIDE ONE ATOM',
  thumbnailSubtitle: 'FULL MISSION • EPISODE 2',
  referencedAssets: [...SHARED_EP002_ASSETS, 'TMPL-002'],
  scientificFacts: [...EP002_SHORT.scientificFacts],
  lines: [
    {
      id: 'l1',
      speaker: 'nova',
      emotion: 'focused',
      text: 'Wave stabilizer locked! Hold still, Kip—you are literally existing on both sides of that barrier at once!',
      sfxAfter: 'shield_up',
      pauseAfterSec: 0.22
    },
    {
      id: 'l2',
      speaker: 'kip',
      emotion: 'worried',
      text: 'My boots feel fuzzy! Is this what happens when you skip the lab manual?',
      pauseAfterSec: 0.18
    },
    {
      id: 'l3',
      speaker: 'bit9',
      emotion: 'deadpan',
      text: 'Correction. You ignored the manual, the blinking light, and me.',
      pauseAfterSec: 0.24
    },
    {
      id: 'l4',
      speaker: 'nova',
      emotion: 'focused',
      text: 'To pull Kip home, let us rewind down the scale ladder. First stop: a human red blood cell, about seven to eight micrometers wide.',
      pauseAfterSec: 0.22
    },
    {
      id: 'l5',
      speaker: 'kip',
      emotion: 'amazed',
      text: 'Wait, that is roughly ten times narrower than a single strand of my hair!',
      pauseAfterSec: 0.18
    },
    {
      id: 'l6',
      speaker: 'nova',
      emotion: 'happy',
      text: 'Spot on! And zoom in nearly four thousand times closer to find this glowing helix.',
      pauseAfterSec: 0.2
    },
    {
      id: 'l7',
      speaker: 'nova',
      emotion: 'focused',
      text: 'A DNA double helix—just two nanometers wide, carrying the blueprint for every cell in your body.',
      sfxAfter: 'whoosh',
      pauseAfterSec: 0.24
    },
    {
      id: 'l8',
      speaker: 'nova',
      emotion: 'amazed',
      text: 'Zoom in another fourteen times and you enter one carbon atom, zero point one four nanometers across.',
      pauseAfterSec: 0.18
    },
    {
      id: 'l9',
      speaker: 'bit9',
      emotion: 'scan',
      text: 'Nuclear diameter detected: only a few femtometers wide.',
      pauseAfterSec: 0.22
    },
    {
      id: 'l10',
      speaker: 'nova',
      emotion: 'focused',
      text: 'Picture this atom as a giant football stadium. Its dense nucleus would be one tiny marble sitting right on the fifty-yard line.',
      pauseAfterSec: 0.24
    },
    {
      id: 'l11',
      speaker: 'kip',
      emotion: 'amazed',
      text: 'Wait—if atoms are over ninety-nine point nine nine nine nine percent empty space, why do I not fall through the floor?',
      pauseAfterSec: 0.18
    },
    {
      id: 'l12',
      speaker: 'nova',
      emotion: 'happy',
      text: 'Electromagnetic repulsion between electron clouds keeps matter solid!',
      pauseAfterSec: 0.22
    },
    {
      id: 'l13',
      speaker: 'nova',
      emotion: 'focused',
      text: 'Electrons are not tiny balls circling on tracks. Quantum mechanics shows fuzzy probability clouds described by psi squared.',
      sfxAfter: 'pulsar_hum',
      pauseAfterSec: 0.25
    },
    {
      id: 'l14',
      speaker: 'bit9',
      emotion: 'scan',
      text: 'Wavefunction overlap peaking! Barrier width is thin enough for controlled quantum tunneling.',
      pauseAfterSec: 0.18
    },
    {
      id: 'l15',
      speaker: 'nova',
      emotion: 'focused',
      text: 'Because Kip’s wave leaks inside the forbidden wall, a tiny fraction reaches the other side. Sync phase and pull—now!',
      sfxAfter: 'shield_up',
      pauseAfterSec: 0.24
    },
    {
      id: 'l16',
      speaker: 'kip',
      emotion: 'happy',
      text: 'We are back at full size! Okay, maybe I will lock the Shrink Ray in a drawer this time.',
      sfxAfter: 'victory_chime',
      pauseAfterSec: 0.18
    },
    {
      id: 'l17',
      speaker: 'bit9',
      emotion: 'deadpan',
      text: 'Probability of a drawer stopping Kip: zero point zero zero one percent.',
      pauseAfterSec: 0.22
    },
    {
      id: 'l18',
      speaker: 'nova',
      emotion: 'happy',
      text: 'Experiment two logged in the Quanta archive! Wait—BIT-9, why is the spacetime sensor bending off the chart?',
      pauseAfterSec: 0.18
    },
    {
      id: 'l19',
      speaker: 'nova',
      emotion: 'amazed',
      text: 'Subscribe so you do not miss Episode Three: What If You Fell Into a Black Hole?',
      sfxAfter: 'alarm_pulse',
      pauseAfterSec: 0.6
    }
  ],
  shots: [
    {
      id: 'long-01',
      lineIds: ['l1'],
      targetDurationSec: 5.8,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'hero_dolly',
      cameraFrom: [-0.45, 1.8, 4.9],
      cameraTo: [-0.25, 1.65, 3.6],
      cameraTarget: [0.1, 1.38, 0.05],
      fov: 42,
      gravityG: 0.1,
      gravityLabel: 'STABILIZED',
      showTunnelBarrier: true,
      alertPulse: 0.6,
      calloutBadge: 'CONTINUED FROM SHORT',
      calloutSub: 'WAVE STABILIZER ACTIVE',
      purpose: 'Seamless bridge continuing directly from the EP-002-SHORT tunneling cliffhanger.',
      cast: {
        nova: { position: [-1.15, 0, 0.52], rotationY: 0.35, anim: 'point_console', emotion: 'focused', lookAtCamera: true },
        kip: { position: [0.9, 0, 0.0], rotationY: -0.35, anim: 'panic_flail', emotion: 'worried' },
        bit9: { position: [-0.12, 0, 0.65], rotationY: 0.15, anim: 'drone_project_holo', emotion: 'scan' }
      }
    },
    {
      id: 'long-02',
      lineIds: ['l2', 'l3'],
      targetDurationSec: 6.1,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'closeup_react',
      cameraFrom: [0.55, 1.65, 3.85],
      cameraTo: [-0.1, 1.58, 3.25],
      cameraTarget: [0.25, 1.4, 0.15],
      fov: 38,
      gravityG: 0.1,
      gravityLabel: 'PHASE LOCK',
      showTunnelBarrier: true,
      calloutBadge: 'QUANTUM CHECKLIST',
      calloutSub: 'MANUAL: UNREAD',
      purpose: 'Character banter contrasting Kip optimism with BIT-9 deadpan logic.',
      cast: {
        nova: { position: [-1.25, 0, 0.55], rotationY: 0.42, anim: 'idle_breathe', emotion: 'happy' },
        kip: { position: [0.85, 0, 0.05], rotationY: -0.35, anim: 'zero_g_float', emotion: 'worried' },
        bit9: { position: [-0.08, 0, 0.72], rotationY: 0.05, anim: 'drone_hover', emotion: 'deadpan', lookAtCamera: true }
      }
    },
    {
      id: 'long-03',
      lineIds: ['l4'],
      targetDurationSec: 6.1,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'wide_establish',
      cameraFrom: [-2.1, 2.25, 5.2],
      cameraTo: [-0.95, 1.95, 4.1],
      cameraTarget: [0.0, 1.5, -0.35],
      fov: 42,
      gravityG: 0.2,
      gravityLabel: '7.5 µm',
      showMicroScaleProp: true,
      showHoloDisplay: true,
      holoCustom: {
        title: 'ACT 1: SCALE LADDER',
        headline: 'RED BLOOD CELL',
        metrics: [
          { label: 'DIAMETER', value: '7–8 µm', color: '#FF4D6D' },
          { label: 'METERS', value: '7.5×10⁻⁶', color: '#00E5FF' },
          { label: 'VS HAIR', value: '1/10 WIDTH', color: '#FF9F1C' }
        ]
      },
      calloutBadge: 'ACT 1: SCALE LADDER',
      calloutSub: 'RED BLOOD CELL: 7–8 µm',
      purpose: 'Establish the microscopic reference scale starting with a red blood cell in ENV-003.',
      cast: {
        nova: { position: [-1.35, 0, 0.78], rotationY: 0.25, anim: 'talk_explain', emotion: 'focused', lookAtCamera: true },
        kip: { position: [1.35, 0, 0.72], rotationY: -0.38, anim: 'zero_g_float', emotion: 'amazed' },
        bit9: { position: [0.05, 0, 0.98], rotationY: 0, anim: 'drone_project_holo', emotion: 'normal' }
      }
    },
    {
      id: 'long-04',
      lineIds: ['l5', 'l6'],
      targetDurationSec: 6.2,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'orbit_reveal',
      cameraFrom: [1.65, 2.0, 4.5],
      cameraTo: [0.2, 1.85, 3.8],
      cameraTarget: [0.0, 1.52, -0.4],
      fov: 40,
      gravityG: 0.2,
      gravityLabel: '3,750×',
      showMicroScaleProp: true,
      showHoloDisplay: true,
      holoCustom: {
        title: 'SCALE RATIO',
        headline: 'HAIR -> RBC -> DNA',
        metrics: [
          { label: 'HUMAN HAIR', value: '~75 µm', color: '#F4F7FB' },
          { label: 'BLOOD CELL', value: '~7.5 µm', color: '#FF4D6D' },
          { label: 'RBC / DNA', value: '~3,750×', color: '#00F5D4' }
        ]
      },
      calloutBadge: '10× < HAIR • 4,000× > DNA',
      calloutSub: 'BIOLOGICAL SCALE STEP',
      purpose: 'Visualize the dramatic magnification ratio linking human hair, blood cells, and DNA.',
      cast: {
        nova: { position: [-1.25, 0, 0.72], rotationY: 0.28, anim: 'talk_explain', emotion: 'happy', lookAtCamera: true },
        kip: { position: [1.22, 0, 0.72], rotationY: -0.32, anim: 'eureka_jump', emotion: 'amazed' },
        bit9: { position: [0.0, 0, 0.95], rotationY: 0, anim: 'drone_project_holo', emotion: 'scan' }
      }
    },
    {
      id: 'long-05',
      lineIds: ['l7'],
      targetDurationSec: 5.9,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'hero_dolly',
      cameraFrom: [0.0, 1.85, 4.4],
      cameraTo: [-0.45, 1.68, 3.15],
      cameraTarget: [0.0, 1.55, -0.45],
      fov: 40,
      gravityG: 0.15,
      gravityLabel: '2.0 nm',
      showMicroScaleProp: true,
      showHoloDisplay: true,
      holoCustom: {
        title: 'MOLECULAR BLUEPRINT',
        headline: 'B-FORM DNA HELIX',
        metrics: [
          { label: 'HELIX WIDTH', value: '2.0 nm', color: '#00F5D4' },
          { label: 'METERS', value: '2×10⁻⁹ m', color: '#00E5FF' },
          { label: 'PROP ID', value: 'PROP-008', color: '#FF9F1C' }
        ]
      },
      calloutBadge: 'DNA HELIX: 2 nm WIDE',
      calloutSub: 'LIFE’S NANOSCALE CODE',
      purpose: 'Feature hero close-up of the spinning DNA double helix inside PROP-008.',
      cast: {
        nova: { position: [-1.18, 0, 0.65], rotationY: 0.25, anim: 'talk_explain', emotion: 'focused', lookAtCamera: true },
        kip: { position: [1.28, 0, 0.68], rotationY: -0.4, anim: 'zero_g_float', emotion: 'amazed' },
        bit9: { position: [0.08, 0, 0.92], rotationY: 0, anim: 'drone_hover', emotion: 'happy' }
      }
    },
    {
      id: 'long-06',
      lineIds: ['l8', 'l9'],
      targetDurationSec: 6.0,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'orbit_reveal',
      cameraFrom: [-2.2, 2.3, 5.1],
      cameraTo: [0.4, 2.05, 4.1],
      cameraTarget: [0.0, 1.72, -0.55],
      fov: 42,
      gravityG: 0.1,
      gravityLabel: '0.14 nm',
      showQuantumAtom: true,
      showHoloDisplay: true,
      atomCollapse: 0,
      holoCustom: {
        title: 'ACT 2: ATOMIC CORE',
        headline: 'CARBON-12 ATOM',
        metrics: [
          { label: 'ATOM WIDTH', value: '0.14 nm', color: '#00E5FF' },
          { label: 'NUCLEUS', value: '~5 fm', color: '#FF9F1C' },
          { label: 'ZOOM STEP', value: '14× < DNA', color: '#00F5D4' }
        ]
      },
      calloutBadge: 'ACT 2: CARBON ATOM',
      calloutSub: '0.14 nm • NUCLEUS ~5 fm',
      purpose: 'Transition from DNA to the carbon atom model (PROP-006) with femtometer telemetry.',
      cast: {
        nova: { position: [-1.42, 0, 0.72], rotationY: 0.35, anim: 'talk_explain', emotion: 'amazed', lookAtCamera: true },
        kip: { position: [1.42, 0, 0.72], rotationY: -0.42, anim: 'zero_g_float', emotion: 'amazed' },
        bit9: { position: [0.0, 0, 1.05], rotationY: 0, anim: 'drone_project_holo', emotion: 'scan' }
      }
    },
    {
      id: 'long-07',
      lineIds: ['l10'],
      targetDurationSec: 6.2,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'wide_establish',
      cameraFrom: [0.0, 2.5, 5.8],
      cameraTo: [-0.8, 2.1, 4.4],
      cameraTarget: [0.0, 1.78, -0.55],
      fov: 44,
      gravityG: 0.1,
      gravityLabel: '100,000×',
      showQuantumAtom: true,
      showHoloDisplay: true,
      atomCollapse: 0,
      holoCustom: {
        title: 'NUCLEAR SCALE',
        headline: 'STADIUM vs MARBLE',
        metrics: [
          { label: 'ATOM SHELL', value: 'STADIUM', color: '#00E5FF' },
          { label: 'NUCLEUS', value: '1 MARBLE', color: '#FF9F1C' },
          { label: 'RATIO', value: '~100,000×', color: '#00F5D4' }
        ]
      },
      calloutBadge: 'STADIUM vs MARBLE',
      calloutSub: '100,000× DIAMETER GAP',
      purpose: 'Deliver wide cinematic framing highlighting how minuscule the nucleus sits inside the orbital field.',
      cast: {
        nova: { position: [-1.4, 0, 0.75], rotationY: 0.25, anim: 'talk_explain', emotion: 'focused', lookAtCamera: true },
        kip: { position: [1.38, 0, 0.75], rotationY: -0.35, anim: 'idle_breathe', emotion: 'amazed' },
        bit9: { position: [0.0, 0, 1.12], rotationY: 0, anim: 'drone_hover', emotion: 'normal' }
      }
    },
    {
      id: 'long-08',
      lineIds: ['l11', 'l12'],
      targetDurationSec: 5.9,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'closeup_react',
      cameraFrom: [1.45, 1.72, 3.65],
      cameraTo: [0.0, 1.68, 3.35],
      cameraTarget: [0.0, 1.55, 0.3],
      fov: 40,
      gravityG: 0.1,
      gravityLabel: 'EMPTY!',
      showQuantumAtom: true,
      showHoloDisplay: true,
      atomCollapse: 0,
      holoCustom: {
        title: 'WHY MATTER IS SOLID',
        headline: 'EM REPULSION',
        metrics: [
          { label: 'EMPTY VOL', value: '>99.9999%', color: '#00F5D4' },
          { label: 'BARRIER', value: 'e⁻ REPULSE', color: '#FF9F1C' },
          { label: 'NUC VOL', value: '~10⁻¹⁵', color: '#FF4D6D' }
        ]
      },
      calloutBadge: '99.9999% EMPTY SPACE',
      calloutSub: 'ELECTRON REPULSION HOLDS YOU UP',
      purpose: 'Answer why macroscopic objects feel solid despite mostly empty atomic volume.',
      cast: {
        nova: { position: [-1.2, 0, 0.72], rotationY: 0.32, anim: 'talk_explain', emotion: 'happy', lookAtCamera: true },
        kip: { position: [1.15, 0, 0.65], rotationY: -0.22, anim: 'excited_bounce', emotion: 'amazed', lookAtCamera: true },
        bit9: { position: [-0.02, 0, 0.92], rotationY: 0, anim: 'drone_project_holo', emotion: 'normal' }
      }
    },
    {
      id: 'long-09',
      lineIds: ['l13'],
      targetDurationSec: 6.3,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'hero_dolly',
      cameraFrom: [0.9, 2.05, 4.4],
      cameraTo: [-0.35, 1.88, 3.1],
      cameraTarget: [0.0, 1.72, -0.55],
      fov: 40,
      gravityG: 0.1,
      gravityLabel: '|psi(r)|²',
      showQuantumAtom: true,
      showHoloDisplay: true,
      atomCollapse: 0,
      holoCustom: {
        title: 'QUANTUM MECHANICS',
        headline: 'PROBABILITY CLOUD',
        metrics: [
          { label: 'DENSITY', value: '|psi(r)|²', color: '#00E5FF' },
          { label: 'MODEL', value: 'WAVECLOUD', color: '#00F5D4' },
          { label: 'ORBITS', value: 'NOT RINGS', color: '#FF9F1C' }
        ]
      },
      calloutBadge: 'ELECTRON PROBABILITY CLOUD',
      calloutSub: 'P(r) = |ψ(r)|²',
      purpose: 'Dispel the classical billiard-ball orbit myth using Born rule probability density telemetry.',
      cast: {
        nova: { position: [-1.32, 0, 0.68], rotationY: 0.3, anim: 'talk_explain', emotion: 'focused', lookAtCamera: true },
        kip: { position: [1.32, 0, 0.68], rotationY: -0.35, anim: 'zero_g_float', emotion: 'amazed' },
        bit9: { position: [-0.15, 0, 0.95], rotationY: 0.15, anim: 'drone_project_holo', emotion: 'scan' }
      }
    },
    {
      id: 'long-10',
      lineIds: ['l14', 'l15'],
      targetDurationSec: 6.3,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'dramatic_low',
      cameraFrom: [-1.2, 1.15, 4.1],
      cameraTo: [0.25, 1.5, 3.2],
      cameraTarget: [0.25, 1.35, 0.05],
      fov: 42,
      gravityG: 0.1,
      gravityLabel: 'RESCUE!',
      showTunnelBarrier: true,
      showHoloDisplay: true,
      alertPulse: 0.5,
      holoCustom: {
        title: 'ACT 3: TUNNEL RESCUE',
        headline: 'PHASE SYNC ACTIVE',
        danger: true,
        metrics: [
          { label: 'TRANSMIT', value: 'e⁻²ᵏᴸ', color: '#00F5D4' },
          { label: 'BARRIER', value: 'THIN WALL', color: '#FF9F1C' },
          { label: 'STATUS', value: 'EXTRACTING', color: '#FF2E63' }
        ]
      },
      calloutBadge: 'ACT 3: QUANTUM TUNNELING',
      calloutSub: 'WAVEFUNCTION EXTRACTION',
      purpose: 'Climactic rescue payoff synchronizing Kip wavefunction through the barrier back to the lab.',
      cast: {
        nova: { position: [-1.18, 0, 0.52], rotationY: 0.35, anim: 'point_console', emotion: 'focused', lookAtCamera: true },
        kip: { position: [0.85, 0, 0.0], rotationY: -0.35, anim: 'eureka_jump', emotion: 'amazed' },
        bit9: { position: [-0.12, 0, 0.68], rotationY: 0.15, anim: 'drone_project_holo', emotion: 'scan' }
      }
    },
    {
      id: 'long-11',
      lineIds: ['l16', 'l17'],
      targetDurationSec: 6.0,
      environment: 'quanta_lab',
      lighting: 'lab_default',
      cameraPreset: 'wide_establish',
      cameraFrom: [0.65, 1.8, 4.6],
      cameraTo: [0.1, 1.68, 3.7],
      cameraTarget: [0.15, 1.35, 0.0],
      fov: 42,
      gravityG: 1,
      gravityLabel: '1.0 G',
      showShrinkRayProp: true,
      showShrinkRayGlow: true,
      showHoloDisplay: true,
      holoCustom: {
        title: 'QUANTA LAB DECK',
        headline: 'MISSION COMPLETE',
        metrics: [
          { label: 'SCALE', value: '1.0× NORMAL', color: '#00F5D4' },
          { label: 'KIP STATUS', value: 'SAFE', color: '#00E5FF' },
          { label: 'DRAWER ODDS', value: '0.001%', color: '#FF9F1C' }
        ]
      },
      calloutBadge: 'RESCUE COMPLETE',
      calloutSub: 'FULL SCALE RESTORED',
      purpose: 'Return triumphantly to Quanta Lab Deck with Shrink Ray comedic callback.',
      cast: {
        nova: { position: [-0.95, 0, 0.15], rotationY: 0.25, anim: 'idle_breathe', emotion: 'happy' },
        kip: { position: [0.72, 0, 0.15], rotationY: -0.25, anim: 'eureka_jump', emotion: 'happy', lookAtCamera: true },
        bit9: { position: [0.0, 0, -0.25], rotationY: 0, anim: 'drone_hover', emotion: 'deadpan', lookAtCamera: true }
      }
    },
    {
      id: 'long-12',
      lineIds: ['l18', 'l19'],
      targetDurationSec: 6.4,
      environment: 'quanta_lab',
      lighting: 'lab_alert',
      cameraPreset: 'hero_dolly',
      cameraFrom: [-0.55, 1.78, 4.5],
      cameraTo: [-0.15, 1.65, 3.45],
      cameraTarget: [0.0, 1.4, -0.15],
      fov: 42,
      gravityG: 1,
      gravityLabel: 'LOGGED #002',
      showHoloDisplay: true,
      alertPulse: 0.35,
      holoCustom: {
        title: 'EXPERIMENT #002 LOGGED',
        headline: 'ANOMALY DETECTED',
        danger: true,
        metrics: [
          { label: 'NEXT EP', value: 'EP-003', color: '#FF9F1C' },
          { label: 'TARGET', value: 'BLACK HOLE', color: '#FF2E63' },
          { label: 'HORIZON', value: 'INCOMING', color: '#00E5FF' }
        ]
      },
      calloutBadge: 'NEXT: EPISODE #003',
      calloutSub: 'BLACK HOLE HORIZON!',
      purpose: 'Log Experiment #002 in Season 1 continuity and tease Episode 3 Black Hole mission.',
      cast: {
        nova: { position: [-0.88, 0, 0.18], rotationY: 0.14, anim: 'talk_explain', emotion: 'amazed', lookAtCamera: true },
        kip: { position: [0.88, 0, 0.1], rotationY: -0.28, anim: 'excited_bounce', emotion: 'happy', lookAtCamera: true },
        bit9: { position: [0.05, 0, -0.25], rotationY: 0, anim: 'drone_alarm_spin', emotion: 'alarm' }
      }
    }
  ]
};

export const EP002_EPISODES: EpisodeDefinition[] = [EP002_SHORT, EP002_LONG];

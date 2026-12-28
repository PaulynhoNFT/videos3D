import type { EpisodeDefinition } from '../governance/types.ts';

const SHARED_ASSETS = [
  'CHAR-001',
  'CHAR-002',
  'CHAR-003',
  'ENV-001',
  'ENV-002',
  'PROP-001',
  'PROP-002',
  'PROP-003',
  'PROP-004',
  'MAT-001',
  'MAT-002',
  'MAT-003',
  'MAT-004',
  'LIGHT-001',
  'LIGHT-002',
  'LIGHT-003',
  'VFX-001',
  'VFX-002'
];

export const EP001_SHORT: EpisodeDefinition = {
  id: 'EP-001-SHORT',
  slug: 'ep001-short',
  title: 'What If Earth Had 10x Gravity?',
  format: '9x16',
  templateId: 'TMPL-001',
  relatedVideoId: 'EP-001-LONG',
  thumbnailTitle: '10X EARTH GRAVITY?!',
  thumbnailSubtitle: 'EPISODE 1 • QUANTA LABS',
  referencedAssets: [...SHARED_ASSETS, 'TMPL-001'],
  scientificFacts: [
    {
      id: 'SCI-001',
      claim: 'At 10G, a 70 kg human experiences an apparent weight of 700 kg (6,867 N).',
      formula: 'W = m * g = 70 * (10 * 9.81 m/s^2)',
      verificationNote: 'Direct application of Newton’s second law using standard gravity g0 = 9.80665 m/s^2.'
    },
    {
      id: 'SCI-002',
      claim: 'Vertical human jump height shrinks roughly inversely with gravity (50 cm at 1G -> 5 cm at 10G).',
      formula: 'h = v0^2 / (2 * g)',
      verificationNote: 'Assuming equal takeoff velocity v0, jump height scales as 1/g.'
    },
    {
      id: 'SCI-003',
      claim: 'Sustained vertical acceleration above 4-5G causes G-LOC (blood pools away from the brain).',
      formula: 'deltaP = rho * g * h_heart_brain',
      verificationNote: 'Aerospace physiology standard for unprotected human vertical (+Gz) tolerance.'
    }
  ],
  lines: [
    {
      id: 's1',
      speaker: 'kip',
      emotion: 'happy',
      text: 'Ten G gravity! Easy!',
      sfxAfter: 'button_click',
      pauseAfterSec: 0.12
    },
    {
      id: 's2',
      speaker: 'nova',
      emotion: 'panic',
      text: 'Kip, no! Stop turning that dial!',
      sfxAfter: 'gravity_drop',
      pauseAfterSec: 0.18
    },
    {
      id: 's3',
      speaker: 'bit9',
      emotion: 'deadpan',
      text: 'Warning. Survival odds falling faster than that apple.',
      pauseAfterSec: 0.15
    },
    {
      id: 's4',
      speaker: 'nova',
      emotion: 'focused',
      text: 'At just five G, your heart cannot pump blood to your brain. You black out in seconds.',
      sfxAfter: 'gravity_drop',
      pauseAfterSec: 0.15
    },
    {
      id: 's5',
      speaker: 'kip',
      emotion: 'worried',
      text: 'Wait... why do my boots feel like two tiny buses?!',
      pauseAfterSec: 0.12
    },
    {
      id: 's6',
      speaker: 'nova',
      emotion: 'focused',
      text: 'Welcome to ten G! If you weigh seventy kilograms, your body now feels like seven hundred.',
      pauseAfterSec: 0.14
    },
    {
      id: 's7',
      speaker: 'bit9',
      emotion: 'normal',
      text: 'Max jump height dropped from fifty centimeters to five.',
      sfxAfter: 'whoosh',
      pauseAfterSec: 0.16
    },
    {
      id: 's8',
      speaker: 'kip',
      emotion: 'panic',
      text: 'Oops! My elbow hit the Neutron Star preset!',
      sfxAfter: 'alarm_pulse',
      pauseAfterSec: 0.12
    },
    {
      id: 's9',
      speaker: 'bit9',
      emotion: 'alarm',
      text: 'Two hundred billion G incoming!',
      sfxAfter: 'alarm_pulse',
      pauseAfterSec: 0.1
    },
    {
      id: 's10',
      speaker: 'nova',
      emotion: 'amazed',
      text: 'Ten G was just the warm up. Want to see what a Neutron Star does to your atoms? Tap the related video below!',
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
      cameraFrom: [0.45, 1.55, 3.2],
      cameraTo: [0.75, 1.48, 2.35],
      cameraTarget: [0.72, 1.22, 0.25],
      fov: 40,
      gravityG: 1,
      gravityLabel: '1.0 G',
      showHoloDisplay: true,
      showAppleTest: true,
      isHook: true,
      calloutBadge: 'EXPERIMENT #001',
      calloutSub: 'GRAVITY OVERRIDE',
      purpose: 'Immediate visual hook showing Kip recklessly engaging the red gravity dial.',
      cast: {
        nova: { position: [-1.05, 0, -0.15], rotationY: 0.55, anim: 'idle_breathe', emotion: 'worried' },
        kip: { position: [0.62, 0, 0.15], rotationY: -0.35, anim: 'press_button', emotion: 'happy' },
        bit9: { position: [0.05, 0, -0.4], rotationY: 0.1, anim: 'drone_hover', emotion: 'normal' }
      }
    },
    {
      id: 'short-02',
      lineIds: ['s2'],
      targetDurationSec: 2.6,
      environment: 'quanta_lab',
      lighting: 'lab_alert',
      cameraPreset: 'impact_shake',
      cameraFrom: [-0.25, 1.5, 3.9],
      cameraTo: [-0.1, 1.4, 3.45],
      cameraTarget: [-0.1, 1.35, 0.0],
      fov: 42,
      gravityG: 3,
      gravityLabel: '3.0 G',
      showHoloDisplay: true,
      showAppleTest: true,
      alertPulse: 0.9,
      calloutBadge: 'CHAMBER ARMED',
      calloutSub: 'G-FORCE SPIKING',
      purpose: 'Alarm flash and conflict escalation as Nova tries to stop Kip.',
      cast: {
        nova: { position: [-0.95, 0, 0.15], rotationY: 0.45, anim: 'panic_flail', emotion: 'panic' },
        kip: { position: [0.62, 0, 0.1], rotationY: -0.45, anim: 'excited_bounce', emotion: 'amazed' },
        bit9: { position: [0.05, 0, -0.25], rotationY: 0, anim: 'drone_alarm_spin', emotion: 'alarm' }
      }
    },
    {
      id: 'short-03',
      lineIds: ['s3'],
      targetDurationSec: 3.1,
      environment: 'quanta_lab',
      lighting: 'lab_default',
      cameraPreset: 'closeup_react',
      cameraFrom: [-0.6, 1.85, 2.55],
      cameraTo: [0.15, 1.72, 2.2],
      cameraTarget: [-0.1, 1.42, 0.25],
      fov: 38,
      gravityG: 3.5,
      gravityLabel: '3.5 G',
      showHoloDisplay: true,
      showAppleTest: true,
      calloutBadge: 'CALIBRATION DROP',
      calloutSub: 'FALL SPEED UP',
      purpose: 'BIT-9 comedic dry warning synchronized with the accelerated apple drop prop.',
      cast: {
        nova: { position: [-1.05, 0, 0.1], rotationY: 0.35, anim: 'idle_breathe', emotion: 'worried' },
        kip: { position: [0.7, 0, 0.1], rotationY: -0.35, anim: 'heavy_g_squash', emotion: 'amazed', intensity: 0.45 },
        bit9: { position: [-0.1, 0, 0.0], rotationY: 0.1, anim: 'drone_project_holo', emotion: 'deadpan' }
      }
    },
    {
      id: 'short-04',
      lineIds: ['s4'],
      targetDurationSec: 4.1,
      environment: 'quanta_lab',
      lighting: 'lab_default',
      cameraPreset: 'hero_dolly',
      cameraFrom: [-1.65, 1.68, 3.1],
      cameraTo: [-0.95, 1.62, 2.4],
      cameraTarget: [-0.85, 1.45, 0.0],
      fov: 38,
      gravityG: 5,
      gravityLabel: '5.0 G',
      showHoloDisplay: true,
      showAppleTest: true,
      calloutBadge: '5G THRESHOLD',
      calloutSub: 'G-LOC BLACKOUT RISK',
      purpose: 'Explain real human cardiac blood pressure limit at 5G.',
      cast: {
        nova: { position: [-0.95, 0, 0.15], rotationY: 0.22, anim: 'talk_explain', emotion: 'focused', lookAtCamera: true },
        kip: { position: [0.72, 0, 0.05], rotationY: -0.4, anim: 'heavy_g_squash', emotion: 'worried', intensity: 0.72 },
        bit9: { position: [0.15, 0, -0.3], rotationY: 0.2, anim: 'drone_project_holo', emotion: 'normal' }
      }
    },
    {
      id: 'short-05',
      lineIds: ['s5'],
      targetDurationSec: 2.9,
      environment: 'quanta_lab',
      lighting: 'lab_default',
      cameraPreset: 'dramatic_low',
      cameraFrom: [1.35, 0.72, 2.6],
      cameraTo: [0.85, 0.85, 2.15],
      cameraTarget: [0.6, 0.9, 0.15],
      fov: 40,
      gravityG: 8,
      gravityLabel: '8.0 G',
      showHoloDisplay: true,
      showAppleTest: true,
      calloutBadge: '8G LOAD',
      calloutSub: 'KNEE BUCKLE LIMIT',
      purpose: 'Low-angle cartoon squash showing physical weight amplification on Kip.',
      cast: {
        nova: { position: [-1.05, 0, 0.0], rotationY: 0.45, anim: 'point_console', emotion: 'focused' },
        kip: { position: [0.58, 0, 0.2], rotationY: -0.15, anim: 'heavy_g_squash', emotion: 'worried', intensity: 1.0, lookAtCamera: true },
        bit9: { position: [-0.15, 0, -0.25], rotationY: 0.15, anim: 'drone_hover', emotion: 'scan' }
      }
    },
    {
      id: 'short-06',
      lineIds: ['s6'],
      targetDurationSec: 4.1,
      environment: 'quanta_lab',
      lighting: 'lab_alert',
      cameraPreset: 'wide_establish',
      cameraFrom: [-0.2, 2.2, 4.9],
      cameraTo: [0.2, 1.85, 4.1],
      cameraTarget: [-0.05, 1.45, -0.2],
      fov: 42,
      gravityG: 10,
      gravityLabel: '10.0 G',
      showHoloDisplay: true,
      showAppleTest: true,
      calloutBadge: '10G = 700 KG',
      calloutSub: 'FOR A 70 KG HUMAN',
      purpose: 'Deliver the core 10x gravity math reveal with full holo display visibility.',
      cast: {
        nova: { position: [-0.92, 0, 0.12], rotationY: 0.18, anim: 'talk_explain', emotion: 'focused', lookAtCamera: true },
        kip: { position: [0.65, 0, 0.15], rotationY: -0.2, anim: 'heavy_g_squash', emotion: 'panic', intensity: 1.25 },
        bit9: { position: [0.02, 0, -0.35], rotationY: 0, anim: 'drone_project_holo', emotion: 'normal' }
      }
    },
    {
      id: 'short-07',
      lineIds: ['s7'],
      targetDurationSec: 3.1,
      environment: 'quanta_lab',
      lighting: 'lab_default',
      cameraPreset: 'orbit_reveal',
      cameraFrom: [0.0, 2.3, 4.2],
      cameraTo: [-0.6, 2.1, 3.6],
      cameraTarget: [0.0, 1.4, -0.3],
      fov: 42,
      gravityG: 10,
      gravityLabel: '10.0 G',
      showHoloDisplay: true,
      showSpacetimeGrid: true,
      calloutBadge: 'MAX JUMP: 5 CM',
      calloutSub: 'DOWN FROM 50 CM',
      purpose: 'Visualize spacetime dip and inverse jump scaling formula.',
      cast: {
        nova: { position: [-1.05, 0, 0.15], rotationY: 0.35, anim: 'idle_breathe', emotion: 'focused' },
        kip: { position: [0.65, 0, 0.18], rotationY: -0.25, anim: 'heavy_g_squash', emotion: 'worried', intensity: 1.1 },
        bit9: { position: [0.0, 0, -0.15], rotationY: 0, anim: 'drone_project_holo', emotion: 'happy', lookAtCamera: true }
      }
    },
    {
      id: 'short-08',
      lineIds: ['s8'],
      targetDurationSec: 2.9,
      environment: 'quanta_lab',
      lighting: 'lab_alert',
      cameraPreset: 'impact_shake',
      cameraFrom: [1.1, 1.5, 3.0],
      cameraTo: [0.4, 1.65, 3.4],
      cameraTarget: [0.55, 1.15, 0.25],
      fov: 42,
      gravityG: 100,
      gravityLabel: '100 G',
      showHoloDisplay: true,
      alertPulse: 1.0,
      calloutBadge: 'CRITICAL ERROR!',
      calloutSub: 'PRESET: NEUTRON STAR',
      purpose: 'Trigger the cliffhanger accident connecting into the long-form mission.',
      cast: {
        nova: { position: [-1.0, 0, 0.05], rotationY: 0.55, anim: 'panic_flail', emotion: 'panic' },
        kip: { position: [0.55, 0, 0.22], rotationY: -0.25, anim: 'panic_flail', emotion: 'panic', lookAtCamera: true },
        bit9: { position: [0.02, 0, -0.2], rotationY: 0, anim: 'drone_alarm_spin', emotion: 'alarm' }
      }
    },
    {
      id: 'short-09',
      lineIds: ['s9'],
      targetDurationSec: 2.4,
      environment: 'space_arena',
      lighting: 'space_cosmic',
      cameraPreset: 'dramatic_low',
      cameraFrom: [0.4, 1.2, 5.2],
      cameraTo: [-0.4, 1.85, 3.8],
      cameraTarget: [0.0, 2.25, -3.2],
      fov: 46,
      gravityG: 200000000000,
      gravityLabel: '200B G',
      showNeutronStar: true,
      showSpacetimeGrid: true,
      alertPulse: 1.0,
      calloutBadge: '200 BILLION G',
      calloutSub: 'NEUTRON STAR TEASER',
      purpose: 'Tease the cosmic scale spectacle waiting inside the full 16:9 episode.',
      cast: {
        nova: { position: [-1.05, 0, 0.6], rotationY: 0.4, anim: 'idle_breathe', emotion: 'amazed' },
        kip: { position: [1.05, 0, 0.6], rotationY: -0.4, anim: 'panic_flail', emotion: 'panic' },
        bit9: { position: [0.0, 0, 0.3], rotationY: 0, anim: 'drone_alarm_spin', emotion: 'alarm' }
      }
    },
    {
      id: 'short-10',
      lineIds: ['s10'],
      targetDurationSec: 4.3,
      environment: 'quanta_lab',
      lighting: 'lab_alert',
      cameraPreset: 'closeup_react',
      cameraFrom: [-0.75, 1.55, 2.7],
      cameraTo: [-0.45, 1.5, 2.25],
      cameraTarget: [-0.45, 1.38, 0.1],
      fov: 40,
      gravityG: 200000000000,
      gravityLabel: '200B G',
      showHoloDisplay: true,
      alertPulse: 0.85,
      isRelatedVideoCta: true,
      calloutBadge: 'FULL MISSION READY',
      calloutSub: 'TAP RELATED VIDEO BELOW',
      purpose: 'Direct viewer funnel CTA to the full 16:9 Long-Form continuation.',
      cast: {
        nova: { position: [-0.52, 0, 0.25], rotationY: 0.05, anim: 'talk_explain', emotion: 'amazed', lookAtCamera: true },
        kip: { position: [0.75, 0, -0.3], rotationY: -0.35, anim: 'panic_flail', emotion: 'panic' },
        bit9: { position: [-1.15, 0, -0.15], rotationY: 0.35, anim: 'drone_project_holo', emotion: 'alarm' }
      }
    }
  ]
};

export const EP001_LONG: EpisodeDefinition = {
  id: 'EP-001-LONG',
  slug: 'ep001-long',
  title: 'Surviving 1G to a Neutron Star: The Gravity Mission',
  format: '16x9',
  templateId: 'TMPL-002',
  thumbnailTitle: '1G TO 200B G',
  thumbnailSubtitle: 'FULL MISSION • EPISODE 1',
  referencedAssets: [...SHARED_ASSETS, 'ENV-003', 'PROP-005', 'PROP-006', 'LIGHT-004', 'TMPL-002'],
  scientificFacts: [
    ...EP001_SHORT.scientificFacts,
    {
      id: 'SCI-004',
      claim: 'Surface gravity values: Earth ~1G, Jupiter ~2.5G, Sun ~28G, Neutron Star ~2e11 G.',
      formula: 'g = G * M / R^2',
      verificationNote: 'Standard NASA planetary & astrophysics fact sheets (rounded to 1-2 significant figures).'
    },
    {
      id: 'SCI-005',
      claim: 'Ordinary atoms are over 99.9999% empty space; neutron star gravity overcomes electron degeneracy.',
      formula: 'P_deg ~ (hbar^2 / m_e) * n_e^(5/3)',
      verificationNote: 'A teaspoon (~5 mL) of neutron-degenerate matter has mass on the order of 10^9 tons.'
    }
  ],
  lines: [
    {
      id: 'l1',
      speaker: 'nova',
      emotion: 'focused',
      text: 'Holo shield engaged! Good thing I built a panic override before you joined the lab, Kip.',
      sfxAfter: 'shield_up',
      pauseAfterSec: 0.22
    },
    {
      id: 'l2',
      speaker: 'kip',
      emotion: 'happy',
      text: 'Wait, so I am safe? Awesome! Let us crank gravity all the way up!',
      pauseAfterSec: 0.2
    },
    {
      id: 'l3',
      speaker: 'bit9',
      emotion: 'deadpan',
      text: 'Correction. Your ego is safe. Your skeleton still strongly objects.',
      pauseAfterSec: 0.25
    },
    {
      id: 'l4',
      speaker: 'nova',
      emotion: 'focused',
      text: 'Let us climb the gravity ladder properly. At one G, Earth pulls every kilogram downward at nine point eight one meters per second squared.',
      pauseAfterSec: 0.2
    },
    {
      id: 'l5',
      speaker: 'nova',
      emotion: 'focused',
      text: 'At five G, your blood becomes five times heavier. Without a fighter pilot G suit, your heart cannot keep oxygen flowing to your brain.',
      sfxAfter: 'gravity_drop',
      pauseAfterSec: 0.22
    },
    {
      id: 'l6',
      speaker: 'kip',
      emotion: 'worried',
      text: 'And at ten G, a seventy kilogram person feels like seven hundred kilograms! Even raising my arms feels impossible.',
      pauseAfterSec: 0.24
    },
    {
      id: 'l7',
      speaker: 'nova',
      emotion: 'amazed',
      text: 'Now jump past the lab limits. BIT-9, switch us to the Cosmic Gravity Arena!',
      sfxAfter: 'whoosh',
      pauseAfterSec: 0.25
    },
    {
      id: 'l8',
      speaker: 'bit9',
      emotion: 'happy',
      text: 'Observatory online. Comparing planetary gravity wells now.',
      pauseAfterSec: 0.2
    },
    {
      id: 'l9',
      speaker: 'nova',
      emotion: 'focused',
      text: 'Mass bends spacetime like a heavy marble on a stretched sheet. Jupiter hits two point five G. The Sun crushes down at twenty eight G.',
      pauseAfterSec: 0.24
    },
    {
      id: 'l10',
      speaker: 'kip',
      emotion: 'amazed',
      text: 'Twenty eight G on the Sun? Wait... what is that giant spinning cyan lighthouse behind us?!',
      sfxAfter: 'pulsar_hum',
      pauseAfterSec: 0.24
    },
    {
      id: 'l11',
      speaker: 'bit9',
      emotion: 'alarm',
      text: 'Neutron star detected. Surface gravity: two hundred billion G.',
      pauseAfterSec: 0.22
    },
    {
      id: 'l12',
      speaker: 'nova',
      emotion: 'focused',
      text: 'It packs more mass than our Sun into a sphere only twenty kilometers wide. To understand what happens next, we need to go subatomic!',
      sfxAfter: 'whoosh',
      pauseAfterSec: 0.25
    },
    {
      id: 'l13',
      speaker: 'nova',
      emotion: 'focused',
      text: 'Normal atoms are ninety nine point nine nine nine nine percent empty space between electrons and the nucleus.',
      pauseAfterSec: 0.2
    },
    {
      id: 'l14',
      speaker: 'bit9',
      emotion: 'scan',
      text: 'Simulating neutron star degeneracy collapse. Empty space approaching zero.',
      sfxAfter: 'gravity_drop',
      pauseAfterSec: 0.24
    },
    {
      id: 'l15',
      speaker: 'nova',
      emotion: 'amazed',
      text: 'Gravity squeezes electrons straight into protons, creating solid nuclear matter. One single teaspoon would weigh around a billion tons on Earth!',
      pauseAfterSec: 0.26
    },
    {
      id: 'l16',
      speaker: 'kip',
      emotion: 'happy',
      text: 'Okay, gravity wins! Wait a second, Nova... why is that Shrink Ray on the shelf blinking?',
      sfxAfter: 'victory_chime',
      pauseAfterSec: 0.2
    },
    {
      id: 'l17',
      speaker: 'nova',
      emotion: 'happy',
      text: 'Experiment one logged in the Quanta archive. And Kip? Do not touch that! Subscribe so you do not miss Episode Two: Shrunk to an Atom!',
      pauseAfterSec: 0.6
    }
  ],
  shots: [
    {
      id: 'long-01',
      lineIds: ['l1'],
      targetDurationSec: 5.2,
      environment: 'quanta_lab',
      lighting: 'lab_alert',
      cameraPreset: 'hero_dolly',
      cameraFrom: [-0.2, 1.75, 4.9],
      cameraTo: [-0.45, 1.65, 3.65],
      cameraTarget: [-0.15, 1.35, 0.1],
      fov: 40,
      gravityG: 100,
      gravityLabel: 'SHIELD ON',
      showHoloDisplay: true,
      showHoloShield: true,
      alertPulse: 0.4,
      calloutBadge: 'CONTINUED FROM SHORT',
      calloutSub: 'EMERGENCY HOLO-SHIELD',
      purpose: 'Seamless bridge continuing directly from EP-001-SHORT cliffhanger.',
      cast: {
        nova: { position: [-0.95, 0, 0.15], rotationY: 0.25, anim: 'point_console', emotion: 'focused', lookAtCamera: true },
        kip: { position: [0.68, 0, 0.18], rotationY: -0.35, anim: 'panic_flail', emotion: 'amazed' },
        bit9: { position: [0.0, 0, -0.25], rotationY: 0, anim: 'drone_project_holo', emotion: 'normal' }
      }
    },
    {
      id: 'long-02',
      lineIds: ['l2', 'l3'],
      targetDurationSec: 6.2,
      environment: 'quanta_lab',
      lighting: 'lab_default',
      cameraPreset: 'closeup_react',
      cameraFrom: [0.45, 1.55, 3.45],
      cameraTo: [-0.05, 1.58, 3.1],
      cameraTarget: [0.22, 1.4, 0.1],
      fov: 38,
      gravityG: 1,
      gravityLabel: '1.0 G',
      showHoloDisplay: true,
      showHoloShield: true,
      calloutBadge: 'ACT 1: LAB MISSION',
      calloutSub: 'QUANTA CALIBRATION BAY',
      purpose: 'Character banter reinforcing Kip impulse vs BIT-9 dry personality.',
      cast: {
        nova: { position: [-1.05, 0, 0.12], rotationY: 0.42, anim: 'idle_breathe', emotion: 'happy' },
        kip: { position: [0.68, 0, 0.2], rotationY: -0.3, anim: 'excited_bounce', emotion: 'happy' },
        bit9: { position: [0.0, 0, -0.1], rotationY: 0.12, anim: 'drone_hover', emotion: 'deadpan', lookAtCamera: true }
      }
    },
    {
      id: 'long-03',
      lineIds: ['l4'],
      targetDurationSec: 6.0,
      environment: 'quanta_lab',
      lighting: 'lab_default',
      cameraPreset: 'wide_establish',
      cameraFrom: [-2.1, 1.95, 4.6],
      cameraTo: [-1.15, 1.75, 3.7],
      cameraTarget: [-0.25, 1.38, -0.15],
      fov: 40,
      gravityG: 1,
      gravityLabel: '1.0 G',
      showHoloDisplay: true,
      showAppleTest: true,
      calloutBadge: 'EARTH STANDARD',
      calloutSub: 'g = 9.81 m/s²',
      purpose: 'Establish 1G scientific baseline with live calibration apple drop.',
      cast: {
        nova: { position: [-0.98, 0, 0.18], rotationY: 0.2, anim: 'talk_explain', emotion: 'focused', lookAtCamera: true },
        kip: { position: [0.78, 0, 0.12], rotationY: -0.35, anim: 'idle_breathe', emotion: 'happy' },
        bit9: { position: [0.1, 0, -0.3], rotationY: 0.1, anim: 'drone_project_holo', emotion: 'normal' }
      }
    },
    {
      id: 'long-04',
      lineIds: ['l5'],
      targetDurationSec: 6.2,
      environment: 'quanta_lab',
      lighting: 'lab_default',
      cameraPreset: 'hero_dolly',
      cameraFrom: [0.1, 1.65, 4.35],
      cameraTo: [-0.55, 1.58, 3.35],
      cameraTarget: [-0.2, 1.35, 0.05],
      fov: 38,
      gravityG: 5,
      gravityLabel: '5.0 G',
      showHoloDisplay: true,
      showAppleTest: true,
      calloutBadge: '5G CARDIAC LOAD',
      calloutSub: 'G-SUIT REQUIRED',
      purpose: 'Deep dive into blood pooling and fighter pilot G-tolerance physiology.',
      cast: {
        nova: { position: [-0.92, 0, 0.15], rotationY: 0.22, anim: 'talk_explain', emotion: 'focused', lookAtCamera: true },
        kip: { position: [0.72, 0, 0.18], rotationY: -0.3, anim: 'heavy_g_squash', emotion: 'worried', intensity: 0.7 },
        bit9: { position: [0.02, 0, -0.25], rotationY: 0, anim: 'drone_project_holo', emotion: 'scan' }
      }
    },
    {
      id: 'long-05',
      lineIds: ['l6'],
      targetDurationSec: 5.8,
      environment: 'quanta_lab',
      lighting: 'lab_alert',
      cameraPreset: 'dramatic_low',
      cameraFrom: [1.85, 0.88, 3.25],
      cameraTo: [0.95, 1.05, 2.7],
      cameraTarget: [0.35, 1.05, 0.15],
      fov: 40,
      gravityG: 10,
      gravityLabel: '10.0 G',
      showHoloDisplay: true,
      showAppleTest: true,
      calloutBadge: '10G = 700 KG',
      calloutSub: 'SKELETAL OVERLOAD',
      purpose: 'Dramatic demonstration of 10G weight multiplication on Kip.',
      cast: {
        nova: { position: [-1.02, 0, 0.05], rotationY: 0.42, anim: 'point_console', emotion: 'focused' },
        kip: { position: [0.58, 0, 0.22], rotationY: -0.18, anim: 'heavy_g_squash', emotion: 'worried', intensity: 1.25, lookAtCamera: true },
        bit9: { position: [-0.15, 0, -0.2], rotationY: 0.15, anim: 'drone_hover', emotion: 'normal' }
      }
    },
    {
      id: 'long-06',
      lineIds: ['l7', 'l8'],
      targetDurationSec: 6.0,
      environment: 'space_arena',
      lighting: 'space_cosmic',
      cameraPreset: 'orbit_reveal',
      cameraFrom: [0.0, 2.7, 6.2],
      cameraTo: [1.1, 2.2, 4.9],
      cameraTarget: [0.0, 1.3, -0.6],
      fov: 44,
      gravityG: 2.5,
      gravityLabel: '2.5 G',
      showSpacetimeGrid: true,
      calloutBadge: 'ACT 2: COSMIC ARENA',
      calloutSub: 'PLANETARY GRAVITY WELLS',
      purpose: 'Transition from lab to Cosmic Gravity Arena for planetary scale comparison.',
      cast: {
        nova: { position: [-1.15, 0, 0.65], rotationY: 0.28, anim: 'eureka_jump', emotion: 'amazed' },
        kip: { position: [1.15, 0, 0.65], rotationY: -0.28, anim: 'zero_g_float', emotion: 'happy' },
        bit9: { position: [0.0, 0, 0.45], rotationY: 0, anim: 'drone_project_holo', emotion: 'happy' }
      }
    },
    {
      id: 'long-07',
      lineIds: ['l9'],
      targetDurationSec: 6.3,
      environment: 'space_arena',
      lighting: 'space_cosmic',
      cameraPreset: 'orbit_reveal',
      cameraFrom: [-2.4, 2.35, 5.2],
      cameraTo: [0.6, 2.15, 4.8],
      cameraTarget: [0.0, 0.9, -0.6],
      fov: 44,
      gravityG: 28,
      gravityLabel: '28 G SUN',
      showSpacetimeGrid: true,
      showHoloDisplay: true,
      calloutBadge: 'JUPITER 2.5G • SUN 28G',
      calloutSub: 'SPACETIME CURVATURE',
      purpose: 'Visually warp spacetime grid comparing Earth, Jupiter, and the Sun.',
      cast: {
        nova: { position: [-1.25, 0, 0.85], rotationY: 0.35, anim: 'talk_explain', emotion: 'focused', lookAtCamera: true },
        kip: { position: [1.25, 0, 0.85], rotationY: -0.35, anim: 'heavy_g_squash', emotion: 'amazed', intensity: 0.55 },
        bit9: { position: [0.0, 0, 0.2], rotationY: 0, anim: 'drone_project_holo', emotion: 'normal' }
      }
    },
    {
      id: 'long-08',
      lineIds: ['l10', 'l11'],
      targetDurationSec: 6.4,
      environment: 'space_arena',
      lighting: 'space_cosmic',
      cameraPreset: 'dramatic_low',
      cameraFrom: [0.8, 1.35, 5.8],
      cameraTo: [-0.6, 1.9, 4.5],
      cameraTarget: [0.0, 2.15, -3.0],
      fov: 46,
      gravityG: 200000000000,
      gravityLabel: '200B G',
      showNeutronStar: true,
      showSpacetimeGrid: true,
      alertPulse: 0.8,
      calloutBadge: 'NEUTRON STAR PULSAR',
      calloutSub: '200,000,000,000 G',
      purpose: 'Hero cosmic reveal of the spinning Neutron Star pulsar and magnetic jets.',
      cast: {
        nova: { position: [-1.2, 0, 1.0], rotationY: 0.55, anim: 'idle_breathe', emotion: 'amazed' },
        kip: { position: [1.2, 0, 1.0], rotationY: -0.55, anim: 'panic_flail', emotion: 'amazed' },
        bit9: { position: [0.0, 0, 0.55], rotationY: 0, anim: 'drone_alarm_spin', emotion: 'alarm' }
      }
    },
    {
      id: 'long-09',
      lineIds: ['l12'],
      targetDurationSec: 5.8,
      environment: 'space_arena',
      lighting: 'space_cosmic',
      cameraPreset: 'hero_dolly',
      cameraFrom: [-1.6, 1.75, 4.2],
      cameraTo: [-0.45, 1.85, 3.1],
      cameraTarget: [0.0, 1.9, -1.8],
      fov: 42,
      gravityG: 200000000000,
      gravityLabel: '200B G',
      showNeutronStar: true,
      calloutBadge: 'ACT 3: QUANTUM DIVE',
      calloutSub: '20 KM WIDE • SOLAR MASS',
      purpose: 'Bridge from macro neutron star into subatomic atomic structure.',
      cast: {
        nova: { position: [-0.95, 0, 0.85], rotationY: 0.2, anim: 'talk_explain', emotion: 'focused', lookAtCamera: true },
        kip: { position: [1.05, 0, 0.75], rotationY: -0.45, anim: 'idle_breathe', emotion: 'amazed' },
        bit9: { position: [0.05, 0, 0.35], rotationY: 0, anim: 'drone_project_holo', emotion: 'scan' }
      }
    },
    {
      id: 'long-10',
      lineIds: ['l13'],
      targetDurationSec: 5.6,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'orbit_reveal',
      cameraFrom: [0.0, 2.2, 4.8],
      cameraTo: [1.2, 2.1, 3.9],
      cameraTarget: [0.0, 1.85, -0.6],
      fov: 42,
      gravityG: 1,
      gravityLabel: 'NORMAL ATOM',
      showQuantumAtom: true,
      atomCollapse: 0.0,
      calloutBadge: '99.9999% EMPTY SPACE',
      calloutSub: 'STANDARD ATOMIC SHELL',
      purpose: 'Show healthy glowing quantum atom orbitals in ENV-003.',
      cast: {
        nova: { position: [-1.45, 0, 0.75], rotationY: 0.45, anim: 'talk_explain', emotion: 'focused' },
        kip: { position: [1.45, 0, 0.75], rotationY: -0.45, anim: 'zero_g_float', emotion: 'amazed' },
        bit9: { position: [0.0, 0, 1.15], rotationY: 0, anim: 'drone_hover', emotion: 'normal' }
      }
    },
    {
      id: 'long-11',
      lineIds: ['l14', 'l15'],
      targetDurationSec: 6.4,
      environment: 'micro_realm',
      lighting: 'micro_luminous',
      cameraPreset: 'hero_dolly',
      cameraFrom: [0.55, 2.05, 4.25],
      cameraTo: [-0.25, 1.9, 2.85],
      cameraTarget: [0.0, 1.85, -0.65],
      fov: 40,
      gravityG: 200000000000,
      gravityLabel: 'COLLAPSE!',
      showQuantumAtom: true,
      atomCollapse: 0.96,
      alertPulse: 0.55,
      calloutBadge: '1 TSP ≈ 1 BILLION TONS',
      calloutSub: 'DEGENERATE MATTER',
      purpose: 'Visual payoff showing electron shells collapsing onto the nucleus.',
      cast: {
        nova: { position: [-1.35, 0, 0.65], rotationY: 0.42, anim: 'talk_explain', emotion: 'amazed', lookAtCamera: true },
        kip: { position: [1.35, 0, 0.65], rotationY: -0.42, anim: 'panic_flail', emotion: 'amazed' },
        bit9: { position: [-0.55, 0, 0.85], rotationY: 0.35, anim: 'drone_project_holo', emotion: 'scan' }
      }
    },
    {
      id: 'long-12',
      lineIds: ['l16', 'l17'],
      targetDurationSec: 6.3,
      environment: 'quanta_lab',
      lighting: 'lab_default',
      cameraPreset: 'wide_establish',
      cameraFrom: [0.85, 1.85, 4.75],
      cameraTo: [0.25, 1.72, 3.85],
      cameraTarget: [0.35, 1.45, -0.3],
      fov: 42,
      gravityG: 1,
      gravityLabel: 'LOGGED #001',
      showHoloDisplay: true,
      showShrinkRayGlow: true,
      calloutBadge: 'NEXT: EPISODE #002',
      calloutSub: 'SHRUNK TO AN ATOM!',
      purpose: 'Season 1 lore continuity wrap and visual teaser for Episode 2.',
      cast: {
        nova: { position: [-0.85, 0, 0.15], rotationY: 0.15, anim: 'talk_explain', emotion: 'happy', lookAtCamera: true },
        kip: { position: [0.85, 0, 0.05], rotationY: -0.25, anim: 'eureka_jump', emotion: 'happy', lookAtCamera: true },
        bit9: { position: [0.05, 0, -0.25], rotationY: 0, anim: 'drone_hover', emotion: 'happy' }
      }
    }
  ]
};

export const EP001_EPISODES: EpisodeDefinition[] = [EP001_SHORT, EP001_LONG];

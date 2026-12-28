export type ApprovalStatus = 'approved' | 'pending' | 'rejected' | 'draft';
export type VideoFormat = '9x16' | '16x9';
export type EnvironmentId = 'quanta_lab' | 'space_arena' | 'micro_realm';
export type LightingPresetId = 'lab_default' | 'lab_alert' | 'space_cosmic' | 'micro_luminous';
export type CameraPresetId =
  | 'hero_dolly'
  | 'closeup_react'
  | 'wide_establish'
  | 'orbit_reveal'
  | 'dramatic_low'
  | 'impact_shake';

export type CharacterSlug = 'nova' | 'kip' | 'bit9';

export type EmotionName =
  | 'neutral'
  | 'happy'
  | 'amazed'
  | 'worried'
  | 'focused'
  | 'panic'
  | 'deadpan'
  | 'alarm'
  | 'scan'
  | 'normal';

export type AnimationClipName =
  | 'idle_breathe'
  | 'talk_explain'
  | 'excited_bounce'
  | 'point_console'
  | 'press_button'
  | 'heavy_g_squash'
  | 'zero_g_float'
  | 'panic_flail'
  | 'eureka_jump'
  | 'drone_hover'
  | 'drone_alarm_spin'
  | 'drone_project_holo';

export interface StyleGuide {
  studio: {
    name: string;
    tagline: string;
    niche: string;
    language: string;
    formatStrategy: string;
    version: string;
    masterSupremeStatus: string;
    approvedAt: string;
  };
  visualSignature: {
    styleName: string;
    inspiration: string;
    proprietaryRules: string[];
    forbiddenPatterns: string[];
  };
  officialPalette: Record<string, string>;
  characterStandards: {
    humanoidHeadToBodyRatio: { min: number; max: number };
    droneClassExemptFromRatio: boolean;
    mandatoryBeveledEdges: boolean;
    mandatoryFacialCapabilities: string[];
    mandatoryUniqueSilhouetteMarker: boolean;
    requiredRigBones: string[];
    droneRigBones: string[];
  };
  materialStandards: Record<
    string,
    {
      roughness: { min: number; max: number };
      metalness: { min: number; max: number };
      emissiveIntensity?: { min: number; max: number };
      defaultRoughness?: number;
      defaultMetalness?: number;
      defaultEmissiveIntensity?: number;
    }
  >;
  lightingStandards: {
    requiredLights: string[];
    toneMapping: string;
    exposureRange: { min: number; max: number };
    shadowsEnabled: boolean;
    bloom: { strength: number; threshold: number; radius: number };
  };
  cinematicStandards: {
    maxStaticShotSec: Record<VideoFormat, number>;
    shortsHookDeadlineSec: number;
    shortsSafeZones: { topPct: number; bottomPct: number; rightPct: number; leftPct: number };
    mandatoryShotPurpose: boolean;
    requireScienceAccuracyNotes: boolean;
  };
  typographyAndThumbnails: {
    displayFontStack: string;
    captionStyle: {
      activeWordColors: string[];
      backgroundColor: string;
      textColor: string;
      maxWordsPerPhrase: number;
    };
    thumbnailRules: {
      maxTitleWords: number;
      requiredElements: string[];
    };
    brandEmblem: {
      shape: string;
      letter: string;
      primaryColor: string;
      secondaryColor: string;
    };
  };
}

export interface CharacterSpec {
  id: string;
  slug: CharacterSlug;
  name: string;
  role: string;
  characterClass: 'humanoid' | 'drone';
  geometryStyle: string;
  bodyProportions: {
    heightMeters: number;
    headToBodyRatio: number;
    shoulderWidthMeters: number;
    beveledEdges: boolean;
  };
  silhouetteMarker: string;
  faceDesign: {
    resolution: number;
    irisColor: string;
    eyebrowStyle: string;
    capabilities: string[];
  };
  personality: string;
  colorPalette: string[];
  clothing: string;
  voice: {
    provider: string;
    voiceId: string;
    characteristics: string;
  };
  animationStyle: string;
  typicalExpressions: string[];
  storytellingRole: string;
  approvalStatus: ApprovalStatus;
  version: string;
}

export interface CharacterRegistry {
  version: string;
  masterSupremeStatus: string;
  characters: CharacterSpec[];
}

export interface AssetEntry {
  id: string;
  version: string;
  name: string;
  category:
    | 'character'
    | 'environment'
    | 'prop'
    | 'material'
    | 'lighting'
    | 'camera'
    | 'vfx'
    | 'template';
  description: string;
  compatibility: string[];
  previewPath: string;
  approvalStatus: ApprovalStatus;
  approvedBy: string;
  approvedAt: string;
  specHash: string;
}

export interface AssetLibrary {
  schemaVersion: string;
  studio: string;
  updatedAt: string;
  assets: AssetEntry[];
}

export interface DialogueLine {
  id: string;
  speaker: CharacterSlug;
  emotion: EmotionName;
  text: string;
  sfxAfter?: string;
  pauseAfterSec?: number;
}

export interface CharacterShotState {
  position: [number, number, number];
  rotationY: number;
  anim: AnimationClipName;
  emotion: EmotionName;
  intensity?: number;
  lookAtCamera?: boolean;
}

export interface EpisodeShot {
  id: string;
  lineIds: string[];
  /** Optional explicit fallback duration before audio manifest is generated */
  targetDurationSec: number;
  environment: EnvironmentId;
  lighting: LightingPresetId;
  cameraPreset: CameraPresetId;
  cameraTarget: [number, number, number];
  cameraFrom: [number, number, number];
  cameraTo: [number, number, number];
  fov?: number;
  gravityG: number;
  gravityLabel: string;
  showHoloDisplay?: boolean;
  showSpacetimeGrid?: boolean;
  showNeutronStar?: boolean;
  showQuantumAtom?: boolean;
  atomCollapse?: number;
  showAppleTest?: boolean;
  showHoloShield?: boolean;
  showShrinkRayGlow?: boolean;
  showShrinkRayProp?: boolean;
  showMicroScaleProp?: boolean;
  showTunnelBarrier?: boolean;
  holoCustom?: {
    title: string;
    headline: string;
    danger?: boolean;
    metrics: Array<{ label: string; value: string; color: string }>;
  };
  alertPulse?: number;
  calloutBadge?: string;
  calloutSub?: string;
  isHook?: boolean;
  isRelatedVideoCta?: boolean;
  purpose: string;
  cast: Record<CharacterSlug, CharacterShotState>;
}

export interface ScientificFact {
  id: string;
  claim: string;
  formula: string;
  verificationNote: string;
}

export interface EpisodeDefinition {
  id: string;
  slug: string;
  title: string;
  format: VideoFormat;
  templateId: string;
  relatedVideoId?: string;
  ctaSubtext?: string;
  thumbnailTitle: string;
  thumbnailSubtitle: string;
  referencedAssets: string[];
  scientificFacts: ScientificFact[];
  lines: DialogueLine[];
  shots: EpisodeShot[];
}

export interface WordTimestamp {
  word: string;
  start: number;
  end: number;
}

export interface AudioLineTiming {
  id: string;
  speaker: CharacterSlug;
  text: string;
  start: number;
  end: number;
  duration: number;
  words: WordTimestamp[];
}

export interface EpisodeAudioManifest {
  episodeSlug: string;
  audioFile: string;
  totalDuration: number;
  ttsMode: 'edge-tts' | 'fallback-synth';
  lines: AudioLineTiming[];
  sfxEvents: Array<{ type: string; time: number }>;
}

export interface AuditCheck {
  id: string;
  category:
    | 'brand_identity'
    | 'characters'
    | 'materials_lighting'
    | 'asset_library'
    | 'episode_pacing'
    | 'science_accuracy'
    | 'originality';
  name: string;
  passed: boolean;
  severity: 'critical' | 'warning';
  details: string;
}

export interface GovernanceReport {
  timestamp: string;
  studio: string;
  authority: 'MASTER_SUPREME';
  status: 'APPROVED' | 'REJECTED';
  score: number;
  totalChecks: number;
  passedChecks: number;
  checks: AuditCheck[];
  rejections: string[];
  reuseMetrics: {
    totalAssets: number;
    approvedAssets: number;
    permanentCharacters: number;
    reusableEnvironments: number;
  };
}

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import styleGuide from '../../brand/style-guide.json' with { type: 'json' };
import { buildAllCharacters, type CharacterRig } from '../assets/characters/index.ts';
import { buildAllEnvironments, type EnvironmentHandle } from '../assets/environments/index.ts';
import { buildLightingRig, type LightingRig } from '../assets/lighting-presets.ts';
import { buildStudioProps, type StudioProps } from '../assets/props.ts';
import { CameraRig } from './camera-rig.ts';
import { HudOverlay } from './hud-overlay.ts';
import { buildStudioVFX, type StudioVFX } from './vfx.ts';
import { ALL_EPISODES, getEpisodeBySlug } from '../episodes/index.ts';
import type {
  AnimationClipName,
  AudioLineTiming,
  CharacterSlug,
  EmotionName,
  EnvironmentId,
  EpisodeAudioManifest,
  EpisodeDefinition,
  EpisodeShot,
  VideoFormat
} from '../governance/types.ts';

interface ResolvedShot {
  shot: EpisodeShot;
  start: number;
  end: number;
}

export interface StudioWindowAPI {
  isReady: boolean;
  loadEpisode: (slug: string, format?: VideoFormat) => void;
  getDuration: () => number;
  seekTo: (timeSec: number) => void;
  loadPreview: (assetId: string) => void;
  loadThumbnail: (slug: string) => void;
  getActiveInfo: () => { episodeSlug: string; format: VideoFormat; duration: number; webglOk: boolean };
}

declare global {
  interface Window {
    __STUDIO__?: StudioWindowAPI;
  }
}

export class StudioEngine {
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly composer: EffectComposer;
  private readonly bloomPass: UnrealBloomPass;
  private readonly characters: Record<CharacterSlug, CharacterRig>;
  private readonly environments: Record<EnvironmentId, EnvironmentHandle>;
  private readonly lighting: LightingRig;
  private readonly props: StudioProps;
  private readonly vfx: StudioVFX;
  private readonly cameraRig: CameraRig;
  private readonly hud: HudOverlay;

  private audioManifests: Record<string, EpisodeAudioManifest> = {};
  private currentEpisode: EpisodeDefinition = ALL_EPISODES[0];
  private currentFormat: VideoFormat = '9x16';
  private resolvedShots: ResolvedShot[] = [];
  private totalDuration = 30;
  private mode: 'episode' | 'preview' | 'thumbnail' | 'vault' = 'episode';
  private readonly enableBloom: boolean;
  private vaultTarget: {
    charSlug?: CharacterSlug;
    anim?: AnimationClipName;
    emotion?: EmotionName;
    envId?: EnvironmentId;
  } = { envId: 'quanta_lab' };

  constructor(
    private readonly mountEl: HTMLElement,
    private readonly renderMode: boolean,
    opts?: { enableBloom?: boolean; fastShadows?: boolean }
  ) {
    this.enableBloom = opts?.enableBloom ?? true;
    const fastShadows = opts?.fastShadows ?? false;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#131D38');

    const w = mountEl.clientWidth || 1080;
    const h = mountEl.clientHeight || 1920;

    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 120);
    this.camera.position.set(0, 1.8, 5.2);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !fastShadows,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance'
    });
    const gl = this.renderer.getContext();
    if (!gl) {
      throw new Error('WebGL context initialization failed. Ensure SwiftShader/WebGL flags are enabled.');
    }

    this.renderer.setPixelRatio(renderMode ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = fastShadows ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = this.enableBloom ? 1.08 : 1.15;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    mountEl.appendChild(this.renderer.domElement);

    // Controlled selective bloom per Quanta Labs style guide
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(w, h),
      styleGuide.lightingStandards.bloom.strength,
      styleGuide.lightingStandards.bloom.radius,
      styleGuide.lightingStandards.bloom.threshold
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    this.lighting = buildLightingRig(fastShadows ? 512 : 1024);
    this.scene.add(this.lighting.group);

    this.environments = buildAllEnvironments();
    Object.values(this.environments).forEach((env) => this.scene.add(env.group));

    this.props = buildStudioProps();
    this.scene.add(this.props.consoleGroup);
    this.scene.add(this.props.holoDisplayGroup);
    this.scene.add(this.props.appleGroup);
    this.scene.add(this.props.spacetimeGroup);
    this.scene.add(this.props.neutronStarGroup);
    this.scene.add(this.props.quantumAtomGroup);
    this.scene.add(this.props.holoShieldMesh);
    this.scene.add(this.props.shrinkRayGroup);
    this.scene.add(this.props.microScaleGroup);
    this.scene.add(this.props.tunnelBarrierMesh);

    this.characters = buildAllCharacters();
    Object.values(this.characters).forEach((ch) => this.scene.add(ch.group));

    this.vfx = buildStudioVFX();
    this.scene.add(this.vfx.group);

    this.cameraRig = new CameraRig(this.camera);
    this.hud = new HudOverlay(mountEl);

    this.loadEpisode('ep001-short', '9x16');
    this.exposeWindowAPI();
  }

  public setAudioManifests(manifests: Record<string, EpisodeAudioManifest>): void {
    this.audioManifests = manifests;
    if (this.mode === 'episode') {
      this.rebuildTimeline();
    }
  }

  public resize(width: number, height: number): void {
    if (width <= 0 || height <= 0) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.composer.setSize(width, height);
    this.bloomPass.setSize(width, height);
  }

  public getDuration(): number {
    return this.totalDuration;
  }

  public getCurrentEpisode(): EpisodeDefinition {
    return this.currentEpisode;
  }

  public getAudioFile(): string | null {
    return this.audioManifests[this.currentEpisode.slug]?.audioFile ?? null;
  }

  public loadEpisode(slug: string, format?: VideoFormat): void {
    const found = getEpisodeBySlug(slug);
    this.mode = 'episode';
    this.currentEpisode = found;
    this.currentFormat = format ?? found.format;
    this.hud.setFormat(this.currentFormat);
    this.rebuildTimeline();
    this.seekTo(0);
  }

  public loadVaultView(opts: {
    charSlug?: CharacterSlug;
    anim?: AnimationClipName;
    emotion?: EmotionName;
    envId?: EnvironmentId;
  }): void {
    this.mode = 'vault';
    this.vaultTarget = opts;
    this.hud.hideAll();
    this.renderVault(0);
  }

  public loadPreview(assetId: string): void {
    this.mode = 'preview';
    this.hud.hideAll();
    const t = 0.7;

    if (assetId === 'CHAR-001') {
      this.showOnlyEnvironment('quanta_lab');
      this.lighting.applyPreset('lab_default', t, 0, this.scene);
      this.hideAllProps();
      this.showOnlyCharacter('nova');
      this.characters.nova.group.position.set(0, 0, 0);
      this.characters.nova.group.rotation.y = 0.22;
      this.characters.nova.applyPose('talk_explain', t, 0.85);
      this.characters.nova.setExpression('happy', 0.15, t);
      this.camera.fov = 38;
      this.camera.position.set(0.35, 1.32, 3.65);
      this.camera.lookAt(0, 1.0, 0);
    } else if (assetId === 'CHAR-002') {
      this.showOnlyEnvironment('quanta_lab');
      this.lighting.applyPreset('lab_default', t, 0, this.scene);
      this.hideAllProps();
      this.showOnlyCharacter('kip');
      this.characters.kip.group.position.set(0, 0, 0);
      this.characters.kip.group.rotation.y = -0.2;
      this.characters.kip.applyPose('excited_bounce', 0.08, 0.55);
      this.characters.kip.setExpression('amazed', 0.25, t);
      this.camera.fov = 38;
      this.camera.position.set(-0.32, 1.24, 3.45);
      this.camera.lookAt(0, 0.94, 0);
    } else if (assetId === 'CHAR-003') {
      this.showOnlyEnvironment('quanta_lab');
      this.lighting.applyPreset('lab_default', t, 0, this.scene);
      this.hideAllProps();
      this.showOnlyCharacter('bit9');
      this.characters.bit9.group.position.set(0, 1.45, 0);
      this.characters.bit9.group.rotation.y = 0.2;
      this.characters.bit9.applyPose('drone_project_holo', t, 1, 1.45);
      this.characters.bit9.setExpression('happy', 0.5, t);
      this.characters.bit9.setHoloBeam?.(true, false);
      this.camera.fov = 36;
      this.camera.position.set(0.38, 1.56, 2.0);
      this.camera.lookAt(0, 1.36, 0);
    } else if (assetId === 'ENV-001') {
      this.showOnlyEnvironment('quanta_lab');
      this.lighting.applyPreset('lab_default', t, 0, this.scene);
      this.showAllCharacters();
      this.props.updateProps({
        timeSec: t, gravityG: 10, gravityLabel: '10.0 G',
        showHoloDisplay: true, showSpacetimeGrid: false, showNeutronStar: false,
        showQuantumAtom: false, atomCollapse: 0, showAppleTest: true, showHoloShield: false
      });
      this.props.consoleGroup.visible = true;
      this.characters.nova.group.position.set(-1.12, 0, 0.22);
      this.characters.nova.group.rotation.y = 0.35;
      this.characters.nova.applyPose('talk_explain', t, 1);
      this.characters.nova.setExpression('focused', 0, t);
      this.characters.kip.group.position.set(0.65, 0, 0.12);
      this.characters.kip.group.rotation.y = -0.32;
      this.characters.kip.applyPose('press_button', t, 1);
      this.characters.kip.setExpression('happy', 0, t);
      this.characters.bit9.group.position.set(-0.08, 1.42, -0.05);
      this.characters.bit9.group.rotation.y = 0;
      this.characters.bit9.applyPose('drone_hover', t, 1, 1.42);
      this.characters.bit9.setExpression('normal', 0, t);
      this.characters.bit9.setHoloBeam?.(true, false);
      this.camera.fov = 45;
      this.camera.position.set(0.15, 1.98, 5.45);
      this.camera.lookAt(0, 1.48, -0.35);
    } else if (assetId === 'ENV-002') {
      this.showOnlyEnvironment('space_arena');
      this.lighting.applyPreset('space_cosmic', t, 0, this.scene);
      this.showAllCharacters();
      this.props.consoleGroup.visible = false;
      this.props.updateProps({
        timeSec: t, gravityG: 200000000000, gravityLabel: '200B G',
        showHoloDisplay: false, showSpacetimeGrid: true, showNeutronStar: true,
        showQuantumAtom: false, atomCollapse: 0, showAppleTest: false, showHoloShield: false
      });
      this.characters.nova.group.position.set(-1.25, 0, 1.0);
      this.characters.nova.group.rotation.y = 0.45;
      this.characters.nova.applyPose('idle_breathe', t, 1);
      this.characters.nova.setExpression('amazed', 0, t);
      this.characters.kip.group.position.set(1.25, 0, 1.0);
      this.characters.kip.group.rotation.y = -0.45;
      this.characters.kip.applyPose('panic_flail', t, 1);
      this.characters.kip.setExpression('amazed', 0, t);
      this.characters.bit9.group.position.set(0, 1.55, 0.45);
      this.characters.bit9.applyPose('drone_hover', t, 1, 1.55);
      this.characters.bit9.setExpression('alarm', 0, t);
      this.characters.bit9.setHoloBeam?.(false, true);
      this.camera.fov = 46;
      this.camera.position.set(0.35, 2.0, 5.65);
      this.camera.lookAt(0, 1.7, -1.6);
    } else if (assetId === 'ENV-003') {
      this.showOnlyEnvironment('micro_realm');
      this.lighting.applyPreset('micro_luminous', t, 0, this.scene);
      this.showAllCharacters();
      this.props.consoleGroup.visible = false;
      this.props.updateProps({
        timeSec: t, gravityG: 1, gravityLabel: 'ATOM',
        showHoloDisplay: false, showSpacetimeGrid: false, showNeutronStar: false,
        showQuantumAtom: true, atomCollapse: 0.12, showAppleTest: false, showHoloShield: false
      });
      this.characters.nova.group.position.set(-1.45, 0, 0.8);
      this.characters.nova.group.rotation.y = 0.45;
      this.characters.nova.applyPose('talk_explain', t, 1);
      this.characters.nova.setExpression('focused', 0, t);
      this.characters.kip.group.position.set(1.45, 0, 0.8);
      this.characters.kip.group.rotation.y = -0.45;
      this.characters.kip.applyPose('zero_g_float', t, 1);
      this.characters.kip.setExpression('amazed', 0, t);
      this.characters.bit9.group.position.set(0, 1.1, 1.3);
      this.characters.bit9.applyPose('drone_hover', t, 1, 1.1);
      this.characters.bit9.setExpression('scan', 0, t);
      this.characters.bit9.setHoloBeam?.(false, false);
      this.camera.fov = 45;
      this.camera.position.set(0.35, 2.1, 5.2);
      this.camera.lookAt(0, 1.7, -0.5);
    }

    this.vfx.update(t, 1, 0);
    this.camera.updateProjectionMatrix();
    this.renderFrame();
  }

  public loadThumbnail(slug: string): void {
    const ep = getEpisodeBySlug(slug);
    this.mode = 'thumbnail';
    this.currentEpisode = ep;
    this.currentFormat = ep.format;
    const t = 0.6;

    if (ep.slug === 'ep001-short') {
      this.showOnlyEnvironment('quanta_lab');
      this.lighting.applyPreset('lab_alert', t, 0.6, this.scene);
      this.showAllCharacters();
      this.props.consoleGroup.visible = false;
      this.props.updateProps({
        timeSec: t, gravityG: 10, gravityLabel: '10.0 G',
        showHoloDisplay: true, showSpacetimeGrid: false, showNeutronStar: false,
        showQuantumAtom: false, atomCollapse: 0, showAppleTest: true, showHoloShield: false
      });
      this.characters.kip.group.position.set(0.58, 0, 0.3);
      this.characters.kip.group.rotation.y = -0.18;
      this.characters.kip.applyPose('heavy_g_squash', t, 1.0);
      this.characters.kip.setExpression('panic', 0.85, t);
      this.characters.nova.group.position.set(-0.62, 0, 0.15);
      this.characters.nova.group.rotation.y = 0.2;
      this.characters.nova.applyPose('panic_flail', t, 0.75);
      this.characters.nova.setExpression('amazed', 0.35, t);
      this.characters.bit9.group.position.set(0.0, 1.65, -0.1);
      this.characters.bit9.applyPose('drone_hover', t, 1, 1.65);
      this.characters.bit9.setExpression('alarm', 0.9, t);
      this.characters.bit9.setHoloBeam?.(true, true);
      this.vfx.update(t, 1, 0);
      this.camera.fov = 48;
      this.camera.position.set(0.0, 1.65, 5.25);
      this.camera.lookAt(0, 1.48, 0);
    } else if (ep.slug === 'ep002-short') {
      this.showOnlyEnvironment('micro_realm');
      this.lighting.applyPreset('micro_luminous', t, 0.2, this.scene);
      this.showAllCharacters();
      this.props.consoleGroup.visible = false;
      this.props.updateProps({
        timeSec: t, gravityG: 1, gravityLabel: '0.14 NM',
        showHoloDisplay: false, showSpacetimeGrid: false, showNeutronStar: false,
        showQuantumAtom: true, atomCollapse: 0.05, showAppleTest: false, showHoloShield: false,
        showShrinkRayProp: false, showMicroScaleProp: true, showTunnelBarrier: false
      });
      this.characters.nova.group.position.set(-0.78, 0, 0.45);
      this.characters.nova.group.rotation.y = 0.26;
      this.characters.nova.applyPose('talk_explain', t, 0.85);
      this.characters.nova.setExpression('amazed', 0.3, t);
      this.characters.kip.group.position.set(0.75, 0, 0.45);
      this.characters.kip.group.rotation.y = -0.26;
      this.characters.kip.applyPose('zero_g_float', t, 0.7);
      this.characters.kip.setExpression('panic', 0.8, t);
      this.characters.bit9.group.position.set(0.0, 1.15, 0.95);
      this.characters.bit9.applyPose('drone_hover', t, 1, 1.15);
      this.characters.bit9.setExpression('scan', 0.5, t);
      this.characters.bit9.setHoloBeam?.(true, false);
      this.vfx.update(t, 1, 0);
      this.camera.fov = 50;
      this.camera.position.set(0.0, 1.85, 5.5);
      this.camera.lookAt(0, 1.55, -0.3);
    } else if (ep.slug === 'ep002-long') {
      this.showOnlyEnvironment('micro_realm');
      this.lighting.applyPreset('micro_luminous', t, 0.15, this.scene);
      this.showAllCharacters();
      this.props.consoleGroup.visible = false;
      this.props.updateProps({
        timeSec: t, gravityG: 1, gravityLabel: '0.14 NM',
        showHoloDisplay: false, showSpacetimeGrid: false, showNeutronStar: false,
        showQuantumAtom: true, atomCollapse: 0.08, showAppleTest: false, showHoloShield: false,
        showShrinkRayProp: false, showMicroScaleProp: true, showTunnelBarrier: true
      });
      this.characters.nova.group.position.set(-1.55, 0.1, 0.85);
      this.characters.nova.group.rotation.y = 0.32;
      this.characters.nova.applyPose('talk_explain', t, 1, 0.1);
      this.characters.nova.setExpression('amazed', 0.35, t);
      this.characters.kip.group.position.set(1.5, 0.1, 0.85);
      this.characters.kip.group.rotation.y = -0.32;
      this.characters.kip.applyPose('zero_g_float', t, 0.8, 0.1);
      this.characters.kip.setExpression('amazed', 0.6, t);
      this.characters.bit9.group.position.set(0.0, 1.32, 0.85);
      this.characters.bit9.applyPose('drone_hover', t, 1, 1.32);
      this.characters.bit9.setExpression('happy', 0.4, t);
      this.characters.bit9.setHoloBeam?.(false, false);
      this.vfx.update(t, 1, 0);
      this.camera.fov = 46;
      this.camera.position.set(0.0, 1.95, 5.25);
      this.camera.lookAt(0, 1.62, -0.75);
    } else {
      this.showOnlyEnvironment('space_arena');
      this.lighting.applyPreset('space_cosmic', t, 0.3, this.scene);
      this.showAllCharacters();
      this.props.consoleGroup.visible = false;
      this.props.updateProps({
        timeSec: t, gravityG: 200000000000, gravityLabel: '200B G',
        showHoloDisplay: false, showSpacetimeGrid: true, showNeutronStar: true,
        showQuantumAtom: false, atomCollapse: 0, showAppleTest: false, showHoloShield: false
      });
      this.characters.nova.group.position.set(-1.65, 0.18, 0.85);
      this.characters.nova.group.rotation.y = 0.28;
      this.characters.nova.applyPose('talk_explain', t, 1, 0.18);
      this.characters.nova.setExpression('amazed', 0.35, t);
      this.characters.kip.group.position.set(1.55, 0.18, 0.85);
      this.characters.kip.group.rotation.y = -0.28;
      this.characters.kip.applyPose('panic_flail', t, 0.85, 0.18);
      this.characters.kip.setExpression('panic', 0.75, t);
      this.characters.bit9.group.position.set(0, 1.82, 0.35);
      this.characters.bit9.applyPose('drone_hover', t, 1, 1.82);
      this.characters.bit9.setExpression('alarm', 0.9, t);
      this.vfx.update(t, 1, 0);
      this.camera.fov = 46;
      this.camera.position.set(0.0, 1.95, 5.4);
      this.camera.lookAt(0, 1.55, -1.6);
    }

    this.camera.updateProjectionMatrix();
    this.hud.showThumbnail(ep.thumbnailTitle, ep.thumbnailSubtitle, ep.format);
    this.renderFrame();
  }

  public seekTo(timeSec: number): void {
    if (this.mode === 'vault') {
      this.renderVault(timeSec);
      return;
    }
    if (this.mode !== 'episode' || this.resolvedShots.length === 0) return;

    const t = Math.min(this.totalDuration, Math.max(0, timeSec));
    const activeShotEntry =
      this.resolvedShots.find((s) => t >= s.start && t < s.end) ??
      this.resolvedShots[this.resolvedShots.length - 1];
    const { shot, start, end } = activeShotEntry;
    const progress = (t - start) / Math.max(0.01, end - start);

    // Find active audio line for exact lip-sync & captions
    const manifest = this.audioManifests[this.currentEpisode.slug];
    const activeLine: AudioLineTiming | null =
      manifest?.lines.find((l) => t >= l.start - 0.04 && t <= l.end + 0.08) ?? null;

    // 1. Environment & lighting
    this.showOnlyEnvironment(shot.environment);
    this.environments[shot.environment].update(t, shot.alertPulse ?? 0, Boolean(shot.showShrinkRayGlow));
    this.lighting.applyPreset(shot.lighting, t, shot.alertPulse ?? 0, this.scene);

    // 2. Props
    this.props.consoleGroup.visible = shot.environment === 'quanta_lab';
    this.props.updateProps({
      timeSec: t,
      gravityG: shot.gravityG,
      gravityLabel: shot.gravityLabel,
      showHoloDisplay: Boolean(shot.showHoloDisplay),
      showSpacetimeGrid: Boolean(shot.showSpacetimeGrid),
      showNeutronStar: Boolean(shot.showNeutronStar),
      showQuantumAtom: Boolean(shot.showQuantumAtom),
      atomCollapse: shot.atomCollapse ?? 0,
      showAppleTest: Boolean(shot.showAppleTest),
      showHoloShield: Boolean(shot.showHoloShield),
      showShrinkRayProp: Boolean(shot.showShrinkRayProp),
      showMicroScaleProp: Boolean(shot.showMicroScaleProp),
      showTunnelBarrier: Boolean(shot.showTunnelBarrier),
      holoCustom: shot.holoCustom
    });

    // 3. Characters with deterministic poses, look target, and synchronized lip-sync!
    this.showAllCharacters();
    (['nova', 'kip', 'bit9'] as CharacterSlug[]).forEach((slug) => {
      const rig = this.characters[slug];
      const st = shot.cast[slug];
      const baseY = slug === 'bit9' ? 1.68 : st.position[1];
      rig.group.position.set(st.position[0], baseY, st.position[2]);
      rig.group.rotation.y = st.rotationY;
      rig.applyPose(st.anim, t, st.intensity ?? 1, baseY);

      const isSpeaking = activeLine?.speaker === slug;
      const talkAmp = isSpeaking ? 0.35 + 0.65 * Math.abs(Math.sin(t * 17.5)) : 0;
      const lookX = st.lookAtCamera ? 0 : Math.sin(t * 0.8 + (slug === 'kip' ? 1.5 : 0)) * 0.25;
      rig.setExpression(st.emotion, talkAmp, t, lookX, 0);

      if (slug === 'bit9') {
        rig.setHoloBeam?.(st.anim === 'drone_project_holo' || Boolean(shot.showHoloDisplay), (shot.alertPulse ?? 0) > 0.5);
      }
    });

    // 4. VFX
    this.vfx.update(t, shot.gravityG, shot.alertPulse ?? 0);

    // 5. Camera rig with 9:16 / 16:9 automatic aspect framing
    this.cameraRig.apply({
      from: shot.cameraFrom,
      to: shot.cameraTo,
      target: shot.cameraTarget,
      fov: shot.fov ?? 42,
      preset: shot.cameraPreset,
      progress,
      timeSec: t,
      format: this.currentFormat,
      gravityG: shot.gravityG,
      alertPulse: shot.alertPulse ?? 0
    });

    // 6. HUD Overlay
    this.hud.updateFrame({
      format: this.currentFormat,
      shot,
      activeLine,
      timeSec: t,
      ctaSubtext: this.currentEpisode.ctaSubtext
    });

    this.renderFrame();
  }

  private renderVault(timeSec: number): void {
    const envId = this.vaultTarget.envId ?? 'quanta_lab';
    this.showOnlyEnvironment(envId);
    this.environments[envId].update(timeSec, 0, envId === 'quanta_lab');
    this.lighting.applyPreset(
      envId === 'space_arena' ? 'space_cosmic' : envId === 'micro_realm' ? 'micro_luminous' : 'lab_default',
      timeSec,
      0,
      this.scene
    );

    if (this.vaultTarget.charSlug) {
      this.hideAllProps();
      this.showOnlyCharacter(this.vaultTarget.charSlug);
      const rig = this.characters[this.vaultTarget.charSlug];
      const baseY = this.vaultTarget.charSlug === 'bit9' ? 1.55 : 0;
      rig.group.position.set(0, baseY, 0);
      rig.group.rotation.y = Math.sin(timeSec * 0.6) * 0.45;
      rig.applyPose(
        this.vaultTarget.anim ?? (this.vaultTarget.charSlug === 'bit9' ? 'drone_hover' : 'talk_explain'),
        timeSec,
        1,
        baseY
      );
      rig.setExpression(this.vaultTarget.emotion ?? 'happy', 0.25 + 0.25 * Math.sin(timeSec * 12), timeSec);
      this.camera.fov = 38;
      this.camera.position.set(0, baseY + 1.18, this.vaultTarget.charSlug === 'bit9' ? 2.1 : 3.2);
      this.camera.lookAt(0, baseY + 0.92, 0);
    } else {
      this.showAllCharacters();
      this.props.consoleGroup.visible = envId === 'quanta_lab';
      this.props.updateProps({
        timeSec,
        gravityG: envId === 'space_arena' ? 200000000000 : 10,
        gravityLabel: envId === 'space_arena' ? '200B G' : '10.0 G',
        showHoloDisplay: envId === 'quanta_lab',
        showSpacetimeGrid: envId === 'space_arena',
        showNeutronStar: envId === 'space_arena',
        showQuantumAtom: envId === 'micro_realm',
        atomCollapse: 0.2,
        showAppleTest: envId === 'quanta_lab',
        showHoloShield: false
      });
      this.characters.nova.group.position.set(-1.1, 0, 0.25);
      this.characters.nova.applyPose('idle_breathe', timeSec);
      this.characters.nova.setExpression('happy', 0, timeSec);
      this.characters.kip.group.position.set(1.0, 0, 0.25);
      this.characters.kip.applyPose('excited_bounce', timeSec, 0.4);
      this.characters.kip.setExpression('amazed', 0, timeSec);
      this.characters.bit9.group.position.set(0, 1.72, -0.2);
      this.characters.bit9.applyPose('drone_hover', timeSec, 1, 1.72);
      this.characters.bit9.setExpression('normal', 0, timeSec);
      this.camera.fov = 44;
      this.camera.position.set(Math.sin(timeSec * 0.25) * 1.4, 2.05, 5.4);
      this.camera.lookAt(0, 1.4, -0.3);
    }

    this.vfx.update(timeSec, 1, 0);
    this.camera.updateProjectionMatrix();
    this.renderFrame();
  }

  private rebuildTimeline(): void {
    const manifest = this.audioManifests[this.currentEpisode.slug];
    const resolved: ResolvedShot[] = [];

    if (manifest && manifest.lines.length > 0) {
      const lineMap = new Map(manifest.lines.map((l) => [l.id, l]));
      let prevEnd = 0;

      this.currentEpisode.shots.forEach((shot, idx) => {
        const timings = shot.lineIds.map((id) => lineMap.get(id)).filter(Boolean) as AudioLineTiming[];
        const start = idx === 0 ? 0 : prevEnd;
        let end: number;
        if (timings.length > 0) {
          end = Math.max(start + 1.2, timings[timings.length - 1].end + 0.14);
        } else {
          end = start + shot.targetDurationSec;
        }
        if (idx === this.currentEpisode.shots.length - 1) {
          end = Math.max(end, manifest.totalDuration);
        }
        resolved.push({ shot, start, end });
        prevEnd = end;
      });
      this.totalDuration = Math.max(manifest.totalDuration, prevEnd);
    } else {
      let cursor = 0;
      for (const shot of this.currentEpisode.shots) {
        resolved.push({ shot, start: cursor, end: cursor + shot.targetDurationSec });
        cursor += shot.targetDurationSec;
      }
      this.totalDuration = cursor;
    }

    this.resolvedShots = resolved;
  }

  private showOnlyEnvironment(id: EnvironmentId): void {
    (Object.keys(this.environments) as EnvironmentId[]).forEach((k) => {
      this.environments[k].group.visible = k === id;
    });
  }

  private showOnlyCharacter(slug: CharacterSlug): void {
    (Object.keys(this.characters) as CharacterSlug[]).forEach((k) => {
      this.characters[k].group.visible = k === slug;
    });
  }

  private showAllCharacters(): void {
    (Object.keys(this.characters) as CharacterSlug[]).forEach((k) => {
      this.characters[k].group.visible = true;
    });
  }

  private hideAllProps(): void {
    this.props.consoleGroup.visible = false;
    this.props.holoDisplayGroup.visible = false;
    this.props.appleGroup.visible = false;
    this.props.spacetimeGroup.visible = false;
    this.props.neutronStarGroup.visible = false;
    this.props.quantumAtomGroup.visible = false;
    this.props.holoShieldMesh.visible = false;
    this.props.shrinkRayGroup.visible = false;
    this.props.microScaleGroup.visible = false;
    this.props.tunnelBarrierMesh.visible = false;
  }

  private renderFrame(): void {
    if (this.enableBloom) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private exposeWindowAPI(): void {
    window.__STUDIO__ = {
      isReady: true,
      loadEpisode: (slug, format) => this.loadEpisode(slug, format),
      getDuration: () => this.getDuration(),
      seekTo: (t) => this.seekTo(t),
      loadPreview: (assetId) => this.loadPreview(assetId),
      loadThumbnail: (slug) => this.loadThumbnail(slug),
      getActiveInfo: () => ({
        episodeSlug: this.currentEpisode.slug,
        format: this.currentFormat,
        duration: this.totalDuration,
        webglOk: Boolean(this.renderer.getContext())
      })
    };
  }
}

import './style.css';
import { StudioEngine } from './engine/scene-director.ts';
import { StudioUI } from './studio/StudioUI.ts';
import type { EpisodeAudioManifest, VideoFormat } from './governance/types.ts';

const params = new URLSearchParams(window.location.search);
const renderMode = params.get('render') === '1';
const enableBloom = params.get('bloom') !== '0';
const fastShadows = params.get('shadows') === 'fast';
const episodeParam = params.get('episode') ?? 'ep001-short';
const formatParam = (params.get('format') as VideoFormat | null) ?? undefined;

if (renderMode) {
  document.body.classList.add('render-mode');
}

const app = document.getElementById('app')!;
const shell = document.createElement('div');
shell.className = 'ql-app-shell';

const stageWrap = document.createElement('main');
stageWrap.className = 'ql-stage-wrap';

const viewport = document.createElement('div');
viewport.className = 'ql-viewport';
viewport.dataset.format = formatParam ?? (episodeParam.includes('long') ? '16x9' : '9x16');

stageWrap.appendChild(viewport);
shell.appendChild(stageWrap);
app.appendChild(shell);

const engine = new StudioEngine(viewport, renderMode, { enableBloom, fastShadows });

// Safely load all generated episode audio manifests if present (ep001, ep002, ...)
const manifestModules = import.meta.glob('./episodes/*-audio-manifest.json', { eager: true }) as Record<
  string,
  { default: Record<string, EpisodeAudioManifest> }
>;
const mergedManifests: Record<string, EpisodeAudioManifest> = {};
for (const mod of Object.values(manifestModules)) {
  if (mod?.default) {
    Object.assign(mergedManifests, mod.default);
  }
}
if (Object.keys(mergedManifests).length > 0) {
  engine.setAudioManifests(mergedManifests);
}

engine.loadEpisode(episodeParam, formatParam);

if (!renderMode) {
  new StudioUI(shell, viewport, engine);
}

window.addEventListener('resize', () => {
  engine.resize(viewport.clientWidth, viewport.clientHeight);
  engine.seekTo(0);
});

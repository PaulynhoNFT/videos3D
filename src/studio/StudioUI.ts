import styleGuide from '../../brand/style-guide.json' with { type: 'json' };
import charactersData from '../../brand/characters.json' with { type: 'json' };
import assetLibrary from '../../registry/asset-library.json' with { type: 'json' };
import type { StudioEngine } from '../engine/scene-director.ts';
import type { AnimationClipName, CharacterSlug, EmotionName, EnvironmentId, VideoFormat } from '../governance/types.ts';

export class StudioUI {
  private isPlaying = false;
  private playTime = 0;
  private lastTick = 0;
  private rafId = 0;
  private audioEl: HTMLAudioElement | null = null;
  private activeTab: 'episodes' | 'cast' | 'worlds' | 'brand' = 'episodes';
  private activeSlug = 'ep001-short';
  private activeFormat: VideoFormat = '9x16';

  private readonly panel: HTMLElement;
  private readonly timeSlider: HTMLInputElement;
  private readonly timeLabel: HTMLElement;
  private readonly playBtn: HTMLButtonElement;
  private readonly bodyEl: HTMLElement;

  constructor(
    container: HTMLElement,
    private readonly viewportHost: HTMLElement,
    private readonly engine: StudioEngine
  ) {
    this.panel = document.createElement('aside');
    this.panel.className = 'ql-studio-panel';
    this.panel.innerHTML = `
      <header class="ql-studio-header">
        <div class="ql-brand-row">
          <span class="ql-hex-q">Q</span>
          <div>
            <h1>${styleGuide.studio.name}</h1>
            <p>${styleGuide.studio.tagline}</p>
          </div>
        </div>
        <div class="ql-status-pill">MASTER SUPREME: ${styleGuide.studio.masterSupremeStatus}</div>
      </header>
      <nav class="ql-tabs">
        <button data-tab="episodes" class="active">Episodes</button>
        <button data-tab="cast">Cast</button>
        <button data-tab="worlds">Worlds</button>
        <button data-tab="brand">Brand</button>
      </nav>
      <div class="ql-studio-body"></div>
      <footer class="ql-player-bar">
        <button class="ql-play-btn">Play</button>
        <input class="ql-scrubber" type="range" min="0" max="1000" value="0" />
        <span class="ql-time">0.0s</span>
      </footer>
    `;
    container.appendChild(this.panel);

    this.bodyEl = this.panel.querySelector('.ql-studio-body')!;
    this.timeSlider = this.panel.querySelector('.ql-scrubber')!;
    this.timeLabel = this.panel.querySelector('.ql-time')!;
    this.playBtn = this.panel.querySelector('.ql-play-btn')!;

    this.panel.querySelectorAll('.ql-tabs button').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = (btn as HTMLButtonElement).dataset.tab as typeof this.activeTab;
        this.panel.querySelectorAll('.ql-tabs button').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.renderTab();
      });
    });

    this.playBtn.addEventListener('click', () => this.togglePlay());
    this.timeSlider.addEventListener('input', () => {
      const frac = Number(this.timeSlider.value) / 1000;
      this.playTime = frac * this.engine.getDuration();
      if (this.audioEl && Math.abs(this.audioEl.currentTime - this.playTime) > 0.15) {
        this.audioEl.currentTime = this.playTime;
      }
      this.engine.seekTo(this.playTime);
      this.updateTimeUI();
    });

    this.renderTab();
    this.applyViewportAspect('9x16');
    this.startLoop();
  }

  private renderTab(): void {
    if (this.activeTab === 'episodes') {
      this.bodyEl.innerHTML = `
        <div class="ql-section">
          <h3>EP-001 • Gravity Mission</h3>
          <button class="ql-card-btn ${this.activeSlug === 'ep001-short' ? 'selected' : ''}" data-ep="ep001-short" data-fmt="9x16">
            <strong>EP-001 Short (9:16 Vertical)</strong>
            <span>What If Earth Had 10x Gravity? → Related Video CTA</span>
          </button>
          <button class="ql-card-btn ${this.activeSlug === 'ep001-long' ? 'selected' : ''}" data-ep="ep001-long" data-fmt="16x9">
            <strong>EP-001 Long Mission (16:9 Widescreen)</strong>
            <span>Surviving 1G to a Neutron Star (3 Acts)</span>
          </button>
        </div>
        <div class="ql-section">
          <h3>EP-002 • Atom Shrink Mission</h3>
          <button class="ql-card-btn ${this.activeSlug === 'ep002-short' ? 'selected' : ''}" data-ep="ep002-short" data-fmt="9x16">
            <strong>EP-002 Short (9:16 Vertical)</strong>
            <span>What If You Shrunk to the Size of an Atom?</span>
          </button>
          <button class="ql-card-btn ${this.activeSlug === 'ep002-long' ? 'selected' : ''}" data-ep="ep002-long" data-fmt="16x9">
            <strong>EP-002 Long Mission (16:9 Widescreen)</strong>
            <span>Inside One Atom &amp; Quantum Tunneling (3 Acts)</span>
          </button>
        </div>
        <div class="ql-section">
          <h3>Thumbnail Composition Preview</h3>
          <div class="ql-btn-row">
            <button class="ql-mini-btn" data-thumb="ep001-short">EP1 Short</button>
            <button class="ql-mini-btn" data-thumb="ep001-long">EP1 Long</button>
            <button class="ql-mini-btn" data-thumb="ep002-short">EP2 Short</button>
            <button class="ql-mini-btn" data-thumb="ep002-long">EP2 Long</button>
          </div>
        </div>
      `;
      this.bodyEl.querySelectorAll('[data-ep]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const el = btn as HTMLButtonElement;
          this.activeSlug = el.dataset.ep!;
          this.activeFormat = el.dataset.fmt as VideoFormat;
          this.pause();
          this.playTime = 0;
          this.applyViewportAspect(this.activeFormat);
          this.engine.loadEpisode(this.activeSlug, this.activeFormat);
          this.syncAudioElement();
          this.renderTab();
        });
      });
      this.bodyEl.querySelectorAll('[data-thumb]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.pause();
          const slug = (btn as HTMLButtonElement).dataset.thumb!;
          this.applyViewportAspect(slug.includes('short') ? '9x16' : '16x9');
          this.engine.loadThumbnail(slug);
        });
      });
    } else if (this.activeTab === 'cast') {
      const cards = charactersData.characters
        .map(
          (c) => `
        <button class="ql-card-btn" data-char="${c.slug}">
          <strong>${c.name} (${c.id})</strong>
          <span>${c.role} • ${c.voice.voiceId}</span>
        </button>`
        )
        .join('');
      this.bodyEl.innerHTML = `
        <div class="ql-section">
          <h3>Permanent Character Vault</h3>
          ${cards}
        </div>
        <div class="ql-section">
          <h3>Test Pose &amp; Expression</h3>
          <div class="ql-btn-row">
            <button class="ql-mini-btn" data-anim="talk_explain" data-emo="happy">Explain</button>
            <button class="ql-mini-btn" data-anim="heavy_g_squash" data-emo="panic">10G Squash</button>
            <button class="ql-mini-btn" data-anim="excited_bounce" data-emo="amazed">Bounce</button>
            <button class="ql-mini-btn" data-anim="drone_alarm_spin" data-emo="alarm">Alarm</button>
          </div>
        </div>
      `;
      let selectedChar: CharacterSlug = 'nova';
      this.bodyEl.querySelectorAll('[data-char]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.pause();
          selectedChar = (btn as HTMLButtonElement).dataset.char as CharacterSlug;
          this.applyViewportAspect('16x9');
          this.engine.loadVaultView({ charSlug: selectedChar, envId: 'quanta_lab' });
        });
      });
      this.bodyEl.querySelectorAll('[data-anim]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.pause();
          const el = btn as HTMLButtonElement;
          this.engine.loadVaultView({
            charSlug: selectedChar,
            anim: el.dataset.anim as AnimationClipName,
            emotion: el.dataset.emo as EmotionName,
            envId: 'quanta_lab'
          });
        });
      });
    } else if (this.activeTab === 'worlds') {
      this.bodyEl.innerHTML = `
        <div class="ql-section">
          <h3>Reusable 3D Environments</h3>
          <button class="ql-card-btn" data-env="quanta_lab"><strong>ENV-001 • Quanta Lab Deck</strong><span>Main research bay + gravity console</span></button>
          <button class="ql-card-btn" data-env="space_arena"><strong>ENV-002 • Cosmic Gravity Arena</strong><span>Spacetime grid + Neutron Star pulsar</span></button>
          <button class="ql-card-btn" data-env="micro_realm"><strong>ENV-003 • Quantum Micro Realm</strong><span>Subatomic shells + atom collapse</span></button>
        </div>
      `;
      this.bodyEl.querySelectorAll('[data-env]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.pause();
          this.applyViewportAspect('16x9');
          this.engine.loadVaultView({ envId: (btn as HTMLButtonElement).dataset.env as EnvironmentId });
        });
      });
    } else {
      const swatches = Object.entries(styleGuide.officialPalette)
        .slice(0, 12)
        .map(
          ([k, hex]) => `
          <div class="ql-swatch">
            <span style="background:${hex}"></span>
            <small>${k}<br/>${hex}</small>
          </div>`
        )
        .join('');
      const approvedCount = assetLibrary.assets.filter((a) => a.approvalStatus === 'approved').length;
      this.bodyEl.innerHTML = `
        <div class="ql-section">
          <h3>Visual Identity: ${styleGuide.visualSignature.styleName}</h3>
          <p class="ql-muted">Registry: <strong>${approvedCount}/${assetLibrary.assets.length}</strong> assets approved by MASTER SUPREME.</p>
          <div class="ql-swatch-grid">${swatches}</div>
        </div>
      `;
    }
  }

  private applyViewportAspect(fmt: VideoFormat): void {
    this.viewportHost.dataset.format = fmt;
    requestAnimationFrame(() => {
      this.engine.resize(this.viewportHost.clientWidth, this.viewportHost.clientHeight);
      this.engine.seekTo(this.playTime);
    });
  }

  private syncAudioElement(): void {
    const file = this.engine.getAudioFile();
    if (!file) {
      this.audioEl = null;
      return;
    }
    this.audioEl = new Audio(file);
    this.audioEl.preload = 'auto';
  }

  private togglePlay(): void {
    if (this.isPlaying) this.pause();
    else this.play();
  }

  private play(): void {
    if (!this.audioEl) this.syncAudioElement();
    this.isPlaying = true;
    this.playBtn.textContent = 'Pause';
    this.lastTick = performance.now();
    if (this.audioEl) {
      this.audioEl.currentTime = this.playTime;
      this.audioEl.play().catch(() => {});
    }
  }

  private pause(): void {
    this.isPlaying = false;
    this.playBtn.textContent = 'Play';
    this.audioEl?.pause();
  }

  private updateTimeUI(): void {
    const dur = Math.max(0.1, this.engine.getDuration());
    this.timeSlider.value = String(Math.round((this.playTime / dur) * 1000));
    this.timeLabel.textContent = `${this.playTime.toFixed(1)}s / ${dur.toFixed(1)}s`;
  }

  private startLoop(): void {
    const tick = (now: number) => {
      this.rafId = requestAnimationFrame(tick);
      if (this.isPlaying) {
        const dt = (now - this.lastTick) / 1000;
        this.lastTick = now;
        this.playTime += dt;
        const dur = this.engine.getDuration();
        if (this.playTime >= dur) {
          this.playTime = 0;
          this.audioEl?.pause();
          if (this.audioEl) {
            this.audioEl.currentTime = 0;
            this.audioEl.play().catch(() => {});
          }
        }
        this.engine.seekTo(this.playTime);
        this.updateTimeUI();
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }
}

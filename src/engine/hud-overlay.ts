import type { AudioLineTiming, CharacterSlug, EpisodeShot, VideoFormat } from '../governance/types.ts';

const SPEAKER_META: Record<CharacterSlug, { name: string; color: string }> = {
  nova: { name: 'DR. NOVA', color: '#00E5FF' },
  kip: { name: 'KIP', color: '#FF9F1C' },
  bit9: { name: 'BIT-9', color: '#00F5D4' }
};

/**
 * Crisp DOM-layered HUD overlay for:
 * - Quanta Labs brand micro-badge
 * - Live scientific callout pills
 * - Bold active-word synchronized US English captions (safe-zone aware!)
 * - Shorts -> Long-Form Related Video CTA card
 * - YouTube Thumbnail title composition
 */
export class HudOverlay {
  private readonly root: HTMLElement;
  private readonly brandBadge: HTMLElement;
  private readonly calloutCard: HTMLElement;
  private readonly captionBox: HTMLElement;
  private readonly ctaCard: HTMLElement;
  private readonly ctaSub: HTMLElement;
  private readonly thumbOverlay: HTMLElement;

  constructor(container: HTMLElement) {
    this.root = document.createElement('div');
    this.root.className = 'ql-hud-root';

    this.brandBadge = document.createElement('div');
    this.brandBadge.className = 'ql-brand-badge';
    this.brandBadge.innerHTML = `<span class="ql-hex-q">Q</span><span>QUANTA LABS</span>`;

    this.calloutCard = document.createElement('div');
    this.calloutCard.className = 'ql-callout';

    this.captionBox = document.createElement('div');
    this.captionBox.className = 'ql-caption-box';

    this.ctaCard = document.createElement('div');
    this.ctaCard.className = 'ql-cta-card';
    this.ctaCard.innerHTML = `
      <div class="ql-cta-kicker">FULL 16:9 MISSION READY</div>
      <div class="ql-cta-main">WATCH RELATED VIDEO ↓</div>
      <div class="ql-cta-sub">Neutron Stars &amp; Atom Collapse</div>
    `;
    this.ctaSub = this.ctaCard.querySelector('.ql-cta-sub') as HTMLElement;

    this.thumbOverlay = document.createElement('div');
    this.thumbOverlay.className = 'ql-thumb-overlay';

    this.root.appendChild(this.brandBadge);
    this.root.appendChild(this.calloutCard);
    this.root.appendChild(this.captionBox);
    this.root.appendChild(this.ctaCard);
    this.root.appendChild(this.thumbOverlay);
    container.appendChild(this.root);
  }

  public setFormat(format: VideoFormat): void {
    this.root.dataset.format = format;
  }

  public hideAll(): void {
    this.brandBadge.style.display = 'none';
    this.calloutCard.style.display = 'none';
    this.captionBox.style.display = 'none';
    this.ctaCard.style.display = 'none';
    this.thumbOverlay.style.display = 'none';
  }

  public showThumbnail(title: string, subtitle: string, format: VideoFormat): void {
    this.setFormat(format);
    this.hideAll();
    this.thumbOverlay.style.display = 'flex';
    this.thumbOverlay.innerHTML = `
      <div class="ql-thumb-badge"><span class="ql-hex-q">Q</span> QUANTA LABS</div>
      <div class="ql-thumb-title">${title}</div>
      <div class="ql-thumb-sub">${subtitle}</div>
    `;
  }

  public updateFrame(opts: {
    format: VideoFormat;
    shot: EpisodeShot;
    activeLine: AudioLineTiming | null;
    timeSec: number;
    ctaSubtext?: string;
  }): void {
    this.setFormat(opts.format);
    this.thumbOverlay.style.display = 'none';
    this.brandBadge.style.display = 'inline-flex';

    // Scientific callout pill
    if (opts.shot.calloutBadge) {
      this.calloutCard.style.display = 'flex';
      const isAlert = (opts.shot.alertPulse ?? 0) > 0.3 || opts.shot.gravityG >= 100;
      this.calloutCard.classList.toggle('is-alert', isAlert);
      this.calloutCard.innerHTML = `
        <div class="ql-callout-main">${opts.shot.calloutBadge}</div>
        ${opts.shot.calloutSub ? `<div class="ql-callout-sub">${opts.shot.calloutSub}</div>` : ''}
      `;
    } else {
      this.calloutCard.style.display = 'none';
    }

    // Related video funnel CTA on Shorts climax!
    if (opts.shot.isRelatedVideoCta && opts.format === '9x16') {
      this.ctaSub.innerHTML = escapeHtml(opts.ctaSubtext ?? 'Neutron Stars & Atom Collapse');
      this.ctaCard.style.display = 'flex';
      const bob = Math.sin(opts.timeSec * 8) * 5;
      this.ctaCard.style.transform = `translate(-50%, ${bob}px)`;
    } else {
      this.ctaCard.style.display = 'none';
    }

    // Word-by-word active subtitle chunking (max 6 words per phrase per Brand Style Guide)
    const line = opts.activeLine;
    if (!line || !line.words || line.words.length === 0) {
      this.captionBox.style.display = 'none';
      return;
    }

    const spk = SPEAKER_META[line.speaker];
    const chunkSize = opts.format === '9x16' ? 4 : 6;
    let activeIdx = line.words.findIndex((w) => opts.timeSec >= w.start && opts.timeSec <= w.end + 0.08);
    if (activeIdx === -1) {
      activeIdx = line.words.reduce((best, w, i) => (opts.timeSec >= w.start ? i : best), 0);
    }

    const chunkStart = Math.floor(activeIdx / chunkSize) * chunkSize;
    const chunk = line.words.slice(chunkStart, chunkStart + chunkSize);

    const wordsHtml = chunk
      .map((w, localIdx) => {
        const idx = chunkStart + localIdx;
        const isCurrent = idx === activeIdx;
        const activeColor = spk.color;
        return `<span class="ql-cap-word ${isCurrent ? 'is-active' : ''}" style="${
          isCurrent ? `color:${activeColor}` : ''
        }">${escapeHtml(w.word)}</span>`;
      })
      .join(' ');

    this.captionBox.style.display = 'flex';
    this.captionBox.innerHTML = `
      <div class="ql-cap-speaker" style="color:${spk.color}">${spk.name}</div>
      <div class="ql-cap-line">${wordsHtml}</div>
    `;
  }
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

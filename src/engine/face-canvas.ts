import * as THREE from 'three';
import type { EmotionName } from '../governance/types.ts';

export interface FaceOptions {
  skinColor: string;
  irisColor: string;
  browColor: string;
  freckles?: boolean;
  hasLipTint?: boolean;
  blushColor?: string;
}

/**
 * 512x512 dynamic CanvasTexture cartoon face renderer for humanoid characters.
 * Deterministic per (emotion, talkIntensity, timeSec) so headless frame capture is exact.
 */
export class CartoonFaceRenderer {
  public readonly canvas: HTMLCanvasElement;
  public readonly texture: THREE.CanvasTexture;
  private readonly ctx: CanvasRenderingContext2D;
  private lastKey = '';

  constructor(private readonly opts: FaceOptions) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 512;
    this.canvas.height = 512;
    this.ctx = this.canvas.getContext('2d')!;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 4;
    this.render('happy', 0, 0);
  }

  public render(emotion: EmotionName, talkIntensity: number, timeSec: number, lookX = 0, lookY = 0): void {
    // Natural deterministic blink cycle (~every 3.4s)
    const blinkCycle = (timeSec + (this.opts.freckles ? 1.3 : 0.2)) % 3.6;
    const blink =
      emotion === 'panic' || emotion === 'amazed'
        ? 0
        : blinkCycle > 3.42
          ? Math.sin(((blinkCycle - 3.42) / 0.18) * Math.PI)
          : 0;

    const mouthOpen = Math.min(1, Math.max(0, Math.round(talkIntensity * 8) / 8));
    const blinkQ = Math.round(blink * 6) / 6;
    const lookQ = `${Math.round(lookX * 10)}:${Math.round(lookY * 10)}`;
    const key = `${emotion}|${mouthOpen}|${blinkQ}|${lookQ}`;
    if (key === this.lastKey) return;
    this.lastKey = key;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, 512, 512);

    // Soft cheeks / blush (transparent alpha blend over 3D vinyl skin)
    const blush = this.opts.blushColor ?? 'rgba(255, 95, 120, 0.28)';
    for (const bx of [130, 382]) {
      const grad = ctx.createRadialGradient(bx, 315, 8, bx, 315, 48);
      grad.addColorStop(0, blush);
      grad.addColorStop(1, 'rgba(255,95,120,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bx, 315, 48, 0, Math.PI * 2);
      ctx.fill();
    }

    // Optional cute subtle freckles for Kip
    if (this.opts.freckles) {
      ctx.fillStyle = 'rgba(130, 68, 38, 0.42)';
      const dots = [
        [118, 304], [134, 298], [146, 310],
        [368, 310], [380, 298], [394, 304]
      ];
      for (const [fx, fy] of dots) {
        ctx.beginPath();
        ctx.arc(fx, fy, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Eyes
    const eyeScaleY =
      emotion === 'amazed' ? 1.15 : emotion === 'panic' ? 1.22 : emotion === 'focused' ? 0.86 : 1.0;
    const pupilScale = emotion === 'panic' ? 0.72 : emotion === 'amazed' ? 1.12 : 1.0;
    const leftEyeX = 176;
    const rightEyeX = 336;
    const eyeY = 238;

    this.drawEye(ctx, leftEyeX, eyeY, eyeScaleY, blinkQ, pupilScale, lookX, lookY, emotion);
    this.drawEye(ctx, rightEyeX, eyeY, eyeScaleY, blinkQ, pupilScale, lookX, lookY, emotion);

    // Expressive eyebrows
    this.drawBrows(ctx, emotion);

    // Subtle cartoon nose highlight
    ctx.strokeStyle = 'rgba(120, 72, 48, 0.25)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(256, 292, 11, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();

    // Mouth with emotion + lip sync
    this.drawMouth(ctx, emotion, mouthOpen);

    this.texture.needsUpdate = true;
  }

  private drawEye(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    scaleY: number,
    blink: number,
    pupilScale: number,
    lookX: number,
    lookY: number,
    emotion: EmotionName
  ): void {
    const rx = 44;
    const ry = 52 * scaleY * Math.max(0.08, 1 - blink * 0.92);

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#1D2230';
    ctx.stroke();
    ctx.clip();

    if (blink < 0.82) {
      const px = cx + lookX * 12;
      const py = cy + lookY * 10 + (emotion === 'happy' ? -2 : 0);

      // Iris gradient
      const irisR = 29 * pupilScale;
      const grad = ctx.createRadialGradient(px, py - 6, 4, px, py, irisR);
      grad.addColorStop(0, this.opts.irisColor);
      grad.addColorStop(0.7, this.opts.irisColor);
      grad.addColorStop(1, '#10203E');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, irisR, 0, Math.PI * 2);
      ctx.fill();

      // Pupil
      ctx.fillStyle = '#0D1321';
      ctx.beginPath();
      ctx.arc(px, py, 15.5 * pupilScale, 0, Math.PI * 2);
      ctx.fill();

      // Dual anime/toy catchlights
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(px - 10, py - 11, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px + 9, py + 8, 4.2, 0, Math.PI * 2);
      ctx.fill();

      // Top lash shadow
      ctx.strokeStyle = '#1D2230';
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.ellipse(cx, cy - 4, rx + 2, ry + 2, 0, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawBrows(ctx: CanvasRenderingContext2D, emotion: EmotionName): void {
    ctx.save();
    ctx.strokeStyle = this.opts.browColor;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';

    let leftY = 166;
    let rightY = 166;
    let leftTilt = 0;
    let rightTilt = 0;
    let arch = -8;

    switch (emotion) {
      case 'happy':
        leftY = 158;
        rightY = 158;
        arch = -16;
        break;
      case 'amazed':
      case 'panic':
        leftY = 146;
        rightY = 146;
        arch = -22;
        leftTilt = -8;
        rightTilt = 8;
        break;
      case 'worried':
        leftY = 158;
        rightY = 158;
        leftTilt = -16;
        rightTilt = 16;
        arch = -10;
        break;
      case 'focused':
        leftY = 172;
        rightY = 172;
        leftTilt = 12;
        rightTilt = -12;
        arch = -4;
        break;
      default:
        break;
    }

    ctx.beginPath();
    ctx.moveTo(132, leftY - leftTilt);
    ctx.quadraticCurveTo(176, leftY + arch, 220, leftY + leftTilt);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(292, rightY + rightTilt);
    ctx.quadraticCurveTo(336, rightY + arch, 380, rightY - rightTilt);
    ctx.stroke();
    ctx.restore();
  }

  private drawMouth(ctx: CanvasRenderingContext2D, emotion: EmotionName, talk: number): void {
    ctx.save();
    const mx = 256;
    const my = 368;
    const open = emotion === 'panic' ? Math.max(0.85, talk) : emotion === 'amazed' ? Math.max(0.65, talk) : talk;

    if (open > 0.14) {
      const w = emotion === 'panic' ? 54 : emotion === 'amazed' ? 40 : 48 + open * 12;
      const h = 14 + open * (emotion === 'panic' ? 42 : emotion === 'amazed' ? 38 : 30);

      ctx.beginPath();
      if (emotion === 'happy' || emotion === 'neutral' || emotion === 'focused') {
        ctx.ellipse(mx, my + 2, w, h, 0, 0, Math.PI * 2);
      } else {
        ctx.ellipse(mx, my + 6, w, h, 0, 0, Math.PI * 2);
      }
      ctx.fillStyle = '#531B2B';
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#1D2230';
      ctx.stroke();

      // Clip interior for tongue & teeth
      ctx.save();
      ctx.clip();
      // Upper teeth highlight
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(mx - w, my - h + 4, w * 2, 16);
      // Warm cartoon tongue
      ctx.fillStyle = '#FF6B8A';
      ctx.beginPath();
      ctx.ellipse(mx, my + h - 2, w * 0.72, h * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      ctx.strokeStyle = this.opts.hasLipTint ? '#9E3D52' : '#3C1E26';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (emotion === 'worried') {
        ctx.moveTo(mx - 42, my + 12);
        ctx.quadraticCurveTo(mx, my - 12, mx + 42, my + 12);
      } else if (emotion === 'focused' || emotion === 'neutral') {
        ctx.moveTo(mx - 38, my + 4);
        ctx.quadraticCurveTo(mx, my + 12, mx + 38, my + 2);
      } else {
        ctx.moveTo(mx - 46, my - 2);
        ctx.quadraticCurveTo(mx, my + 32, mx + 46, my - 2);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
}

/**
 * 512x256 glowing LED expression visor for BIT-9 drone assistant.
 */
export class DroneVisorRenderer {
  public readonly canvas: HTMLCanvasElement;
  public readonly texture: THREE.CanvasTexture;
  private readonly ctx: CanvasRenderingContext2D;
  private lastKey = '';

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 512;
    this.canvas.height = 256;
    this.ctx = this.canvas.getContext('2d')!;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.render('normal', 0, 0);
  }

  public render(emotion: EmotionName, talkIntensity: number, timeSec: number): void {
    const wavePhase = Math.round(timeSec * 14);
    const talkQ = Math.round(talkIntensity * 6) / 6;
    const blink = (timeSec % 4.1) > 3.96 ? 1 : 0;
    const key = `${emotion}|${talkQ}|${blink}|${talkQ > 0.05 ? wavePhase : 0}`;
    if (key === this.lastKey) return;
    this.lastKey = key;

    const ctx = this.ctx;
    ctx.fillStyle = '#0A1224';
    ctx.fillRect(0, 0, 512, 256);

    // Subtle LED scanlines
    ctx.fillStyle = 'rgba(0, 229, 255, 0.05)';
    for (let y = 0; y < 256; y += 8) {
      ctx.fillRect(0, y, 512, 2);
    }

    const isAlarm = emotion === 'alarm' || emotion === 'panic';
    const color = isAlarm ? '#FF2E63' : emotion === 'happy' ? '#00F5D4' : '#00E5FF';

    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';

    const eyeY = 112;
    if (isAlarm) {
      // Flashing alert chevrons / exclamation eyes
      for (const ex of [162, 350]) {
        ctx.beginPath();
        ctx.moveTo(ex - 36, eyeY - 30);
        ctx.lineTo(ex + 36, eyeY + 30);
        ctx.moveTo(ex + 36, eyeY - 30);
        ctx.lineTo(ex - 36, eyeY + 30);
        ctx.stroke();
      }
    } else if (emotion === 'happy') {
      for (const ex of [162, 350]) {
        ctx.beginPath();
        ctx.arc(ex, eyeY + 14, 42, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }
    } else if (emotion === 'deadpan') {
      for (const ex of [162, 350]) {
        ctx.fillRect(ex - 42, eyeY - 8, 84, 18);
      }
    } else {
      const h = blink ? 10 : emotion === 'amazed' ? 88 : 66;
      const w = emotion === 'amazed' ? 68 : 60;
      for (const ex of [162, 350]) {
        ctx.beginPath();
        ctx.roundRect(ex - w / 2, eyeY - h / 2, w, h, 24);
        ctx.fill();
      }
    }

    // Reactive audio waveform bar across lower visor
    const barCount = 13;
    const startX = 136;
    const gap = 20;
    for (let i = 0; i < barCount; i++) {
      const amp =
        talkQ > 0.05
          ? 6 + Math.abs(Math.sin(timeSec * 16 + i * 0.9)) * 34 * talkQ
          : isAlarm
            ? 8 + Math.abs(Math.sin(timeSec * 12 + i)) * 24
            : 5 + Math.abs(Math.sin(timeSec * 2 + i * 0.5)) * 4;
      ctx.fillRect(startX + i * gap, 196 - amp / 2, 10, amp);
    }
    ctx.restore();

    this.texture.needsUpdate = true;
  }
}

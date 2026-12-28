import * as THREE from 'three';
import styleGuide from '../../brand/style-guide.json' with { type: 'json' };

export const PALETTE = styleGuide.officialPalette;

/**
 * MAT-001: Satin Vinyl Body Preset
 * Signature Quanta Labs toy-cinematic character surface (soft sheen, never harsh plastic).
 */
export function createVinylMaterial(
  color: string | number,
  options?: { roughness?: number; metalness?: number; emissive?: string | number; emissiveIntensity?: number }
): THREE.MeshStandardMaterial {
  const std = styleGuide.materialStandards.vinyl_body;
  return new THREE.MeshStandardMaterial({
    color,
    roughness: options?.roughness ?? std.defaultRoughness ?? 0.42,
    metalness: options?.metalness ?? std.defaultMetalness ?? 0.04,
    emissive: options?.emissive ?? 0x000000,
    emissiveIntensity: options?.emissiveIntensity ?? 0
  });
}

/**
 * MAT-002: Anodized Metal Preset
 * Brushed metal for glasses, goggles, drone chassis, console trim, and magnetic boots.
 */
export function createAnodizedMetalMaterial(
  color: string | number,
  options?: { roughness?: number; metalness?: number }
): THREE.MeshStandardMaterial {
  const std = styleGuide.materialStandards.anodized_metal;
  return new THREE.MeshStandardMaterial({
    color,
    roughness: options?.roughness ?? std.defaultRoughness ?? 0.28,
    metalness: options?.metalness ?? std.defaultMetalness ?? 0.78
  });
}

/**
 * MAT-003: Holo Emissive Preset
 * Luminous accents tuned for controlled selective ACES bloom without washing out faces.
 */
export function createHoloMaterial(
  color: string | number,
  options?: {
    emissiveIntensity?: number;
    opacity?: number;
    transparent?: boolean;
    side?: THREE.Side;
    depthWrite?: boolean;
    blending?: THREE.Blending;
  }
): THREE.MeshStandardMaterial {
  const std = styleGuide.materialStandards.holo_emissive;
  return new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: options?.emissiveIntensity ?? std.defaultEmissiveIntensity ?? 1.7,
    roughness: 0.16,
    metalness: 0.05,
    transparent: options?.transparent ?? false,
    opacity: options?.opacity ?? 1,
    side: options?.side ?? THREE.FrontSide,
    depthWrite: options?.depthWrite ?? true,
    blending: options?.blending ?? THREE.NormalBlending
  });
}

/**
 * MAT-004: Lab Architectural Surface Preset
 * Matte-satin structural decks and walls that cleanly frame vibrant vinyl characters.
 */
export function createLabSurfaceMaterial(
  color: string | number,
  options?: { roughness?: number; metalness?: number; map?: THREE.Texture }
): THREE.MeshStandardMaterial {
  const std = styleGuide.materialStandards.lab_surface;
  return new THREE.MeshStandardMaterial({
    color,
    roughness: options?.roughness ?? std.defaultRoughness ?? 0.5,
    metalness: options?.metalness ?? std.defaultMetalness ?? 0.18,
    map: options?.map ?? null
  });
}

/** Generates a reusable subtle hexagonal panel CanvasTexture for lab walls/floors. */
export function createHexGridTexture(
  bgHex: string,
  lineHex: string,
  repeatX = 6,
  repeatY = 6
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = lineHex;
  ctx.lineWidth = 3;
  const r = 42;
  const dx = r * 1.5;
  const dy = r * Math.sqrt(3);

  for (let row = -1; row < 12; row++) {
    for (let col = -1; col < 12; col++) {
      const cx = col * dx;
      const cy = row * dy + (col % 2 === 0 ? 0 : dy / 2);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const px = cx + r * Math.cos(angle);
        const py = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Generates the proprietary Quanta Labs hexagonal 'Q' emblem texture. */
export function createQuantaLogoTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 512);

  const cx = 256;
  const cy = 256;

  // Outer hex glow ring
  const drawHex = (radius: number) => {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      const x = cx + Math.cos(a) * radius;
      const y = cy + Math.sin(a) * radius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  };

  drawHex(210);
  const grad = ctx.createLinearGradient(60, 40, 450, 480);
  grad.addColorStop(0, PALETTE.deepCobalt);
  grad.addColorStop(1, '#0F1A3D');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 18;
  ctx.strokeStyle = PALETTE.quantumCyan;
  ctx.stroke();

  drawHex(172);
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.45)';
  ctx.stroke();

  // Stylized orbital Q
  ctx.save();
  ctx.translate(cx, cy - 8);
  ctx.beginPath();
  ctx.arc(0, 0, 86, 0, Math.PI * 2);
  ctx.lineWidth = 28;
  ctx.strokeStyle = PALETTE.alabaster;
  ctx.stroke();

  // Orbital tail slash
  ctx.beginPath();
  ctx.moveTo(32, 34);
  ctx.lineTo(98, 102);
  ctx.lineWidth = 28;
  ctx.lineCap = 'round';
  ctx.strokeStyle = PALETTE.quantumCyan;
  ctx.stroke();

  // Center quantum spark dot
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.solarAmber;
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

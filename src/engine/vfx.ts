import * as THREE from 'three';
import { PALETTE, createHoloMaterial } from '../assets/materials.ts';

export interface StudioVFX {
  group: THREE.Group;
  update: (timeSec: number, gravityG: number, alertPulse: number) => void;
}

/**
 * Reusable Quanta Labs VFX system:
 * - VFX-001: Gravity pulse shockwave rings & downward velocity streaks
 * - VFX-002: Floating ambient quantum motes
 */
export function buildStudioVFX(): StudioVFX {
  const group = new THREE.Group();
  group.name = 'QuantaVFX';

  // VFX-001: Expanding gravity pulse rings
  const rings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const mat = createHoloMaterial(PALETTE.quantumCyan, {
      emissiveIntensity: 1.9,
      transparent: true,
      opacity: 0.0,
      depthWrite: false
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.03, 8, 48), mat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0.05, 0.2);
    group.add(ring);
    rings.push(ring);
  }

  // Downward gravity streaks when G >= 5
  const streakCount = 18;
  const streaks: THREE.Mesh[] = [];
  const streakMat = createHoloMaterial(PALETTE.signalCoral, {
    emissiveIntensity: 1.8,
    transparent: true,
    opacity: 0.55,
    depthWrite: false
  });
  for (let i = 0; i < streakCount; i++) {
    const streak = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.55, 6), streakMat);
    const angle = i * 2.39996;
    const rad = 1.1 + (i % 4) * 0.65;
    streak.position.set(Math.cos(angle) * rad, 1.5, Math.sin(angle) * rad);
    group.add(streak);
    streaks.push(streak);
  }

  // VFX-002: Ambient floating quantum motes
  const moteCount = 90;
  const motePositions = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    const a = i * 2.39996;
    const r = 1.6 + (i % 7) * 0.72;
    motePositions[i * 3] = Math.cos(a) * r;
    motePositions[i * 3 + 1] = 0.4 + (i % 9) * 0.48;
    motePositions[i * 3 + 2] = Math.sin(a) * r - 0.8;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  const moteMat = new THREE.PointsMaterial({
    color: PALETTE.quantumCyan,
    size: 0.055,
    transparent: true,
    opacity: 0.72
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  group.add(motes);

  const update = (timeSec: number, gravityG: number, alertPulse: number) => {
    const showPulse = gravityG >= 4 || alertPulse > 0;
    rings.forEach((ring, i) => {
      const mat = ring.material as THREE.MeshStandardMaterial;
      if (!showPulse) {
        mat.opacity = 0;
        return;
      }
      const speed = alertPulse > 0 ? 1.5 : 0.9;
      const life = ((timeSec * speed + i / rings.length) % 1);
      const scale = 0.8 + life * 3.8;
      ring.scale.setScalar(scale);
      ring.position.y = 0.08 + life * 0.35;
      const col = alertPulse > 0 ? PALETTE.alertMagenta : gravityG >= 10 ? PALETTE.solarAmber : PALETTE.quantumCyan;
      mat.color.set(col);
      mat.emissive.set(col);
      mat.opacity = (1 - life) * 0.55;
    });

    const showStreaks = gravityG >= 5;
    const speed = Math.min(8.5, 2.2 + Math.log10(Math.max(1, gravityG)) * 1.4);
    streaks.forEach((s, i) => {
      s.visible = showStreaks;
      if (!showStreaks) return;
      const drop = (timeSec * speed + i * 0.37) % 4.5;
      s.position.y = 4.4 - drop;
    });

    motes.rotation.y = timeSec * 0.08;
    moteMat.color.set(alertPulse > 0 ? PALETTE.signalCoral : PALETTE.quantumCyan);
  };

  return { group, update };
}

import * as THREE from 'three';
import { PALETTE } from './materials.ts';
import type { LightingPresetId } from '../governance/types.ts';

export interface LightingRig {
  group: THREE.Group;
  applyPreset: (preset: LightingPresetId, timeSec: number, alertPulse?: number, scene?: THREE.Scene) => void;
}

/**
 * Mandatory Quanta Labs 3-Point + Rim cinematic lighting system (LIGHT-001 through LIGHT-004).
 */
export function buildLightingRig(shadowMapSize = 1024): LightingRig {
  const group = new THREE.Group();
  group.name = 'QuantaLightingRig';

  const hemi = new THREE.HemisphereLight('#DDF4FF', '#1E2942', 0.95);
  group.add(hemi);

  const key = new THREE.DirectionalLight('#FFF6EA', 2.1);
  key.position.set(4.5, 7.5, 5.5);
  key.castShadow = true;
  key.shadow.mapSize.set(shadowMapSize, shadowMapSize);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 24;
  key.shadow.camera.left = -7;
  key.shadow.camera.right = 7;
  key.shadow.camera.top = 7;
  key.shadow.camera.bottom = -7;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.05;
  group.add(key);

  const fill = new THREE.DirectionalLight('#7EB8FF', 0.95);
  fill.position.set(-5.5, 3.8, 3.0);
  group.add(fill);

  const rim = new THREE.DirectionalLight(PALETTE.quantumCyan, 1.45);
  rim.position.set(-1.5, 4.5, -5.5);
  group.add(rim);

  const alertPoint = new THREE.PointLight(PALETTE.alertMagenta, 0, 14, 1.5);
  alertPoint.position.set(0, 4.6, 1.2);
  group.add(alertPoint);

  const bgLab = new THREE.Color('#131D38');
  const bgAlert = new THREE.Color('#271225');
  const bgSpace = new THREE.Color('#070B1A');
  const bgMicro = new THREE.Color('#081E2E');

  const applyPreset = (
    preset: LightingPresetId,
    timeSec: number,
    alertPulse = 0,
    scene?: THREE.Scene
  ) => {
    const pulse = alertPulse > 0 ? 0.5 + 0.5 * Math.sin(timeSec * 12) : 0;

    if (preset === 'lab_default') {
      hemi.color.set('#E2F2FF');
      hemi.groundColor.set('#223254');
      hemi.intensity = 1.05;
      key.color.set('#FFF8EF');
      key.intensity = 2.15;
      fill.color.set('#8CC5FF');
      fill.intensity = 1.0;
      rim.color.set(PALETTE.quantumCyan);
      rim.intensity = 1.45;
      alertPoint.intensity = 0;
      if (scene) {
        scene.background = bgLab;
        scene.fog = new THREE.FogExp2('#131D38', 0.032);
      }
    } else if (preset === 'lab_alert') {
      hemi.color.set('#FFD4DF');
      hemi.groundColor.set('#24142E');
      hemi.intensity = 0.85;
      key.color.set('#FFE8E2');
      key.intensity = 1.85;
      fill.color.set('#6BA8FF');
      fill.intensity = 0.75;
      rim.color.set(pulse > 0.4 ? PALETTE.alertMagenta : PALETTE.signalCoral);
      rim.intensity = 2.1 + pulse * 0.9;
      alertPoint.color.set(PALETTE.alertMagenta);
      alertPoint.intensity = 2.5 + pulse * 4.5;
      if (scene) {
        scene.background = bgAlert;
        scene.fog = new THREE.FogExp2('#241122', 0.036);
      }
    } else if (preset === 'space_cosmic') {
      hemi.color.set('#A6C4FF');
      hemi.groundColor.set('#140B2D');
      hemi.intensity = 0.75;
      key.color.set('#E5FBFF');
      key.intensity = 2.25;
      fill.color.set(PALETTE.nebulaViolet);
      fill.intensity = 1.1;
      rim.color.set(PALETTE.quantumCyan);
      rim.intensity = 2.0;
      alertPoint.intensity = 0;
      if (scene) {
        scene.background = bgSpace;
        scene.fog = new THREE.FogExp2('#070B1A', 0.015);
      }
    } else {
      // micro_luminous
      hemi.color.set('#B5FFF2');
      hemi.groundColor.set('#0B273A');
      hemi.intensity = 0.95;
      key.color.set('#F4FFFF');
      key.intensity = 2.0;
      fill.color.set(PALETTE.solarAmber);
      fill.intensity = 0.85;
      rim.color.set(PALETTE.mintNeon);
      rim.intensity = 2.0;
      alertPoint.intensity = 0;
      if (scene) {
        scene.background = bgMicro;
        scene.fog = new THREE.FogExp2('#081E2E', 0.028);
      }
    }
  };

  return { group, applyPreset };
}

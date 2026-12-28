import * as THREE from 'three';
import type { CameraPresetId, VideoFormat } from '../governance/types.ts';

function easeInOutQuint(x: number): number {
  return x < 0.5 ? 16 * x * x * x * x * x : 1 - Math.pow(-2 * x + 2, 5) / 2;
}

export interface CameraKeyframe {
  from: [number, number, number];
  to: [number, number, number];
  target: [number, number, number];
  fov: number;
  preset: CameraPresetId;
  progress: number;
  timeSec: number;
  format: VideoFormat;
  gravityG: number;
  alertPulse: number;
}

/**
 * Cinematic camera rig with smooth easing, organic drift, impact shake,
 * and automatic 9:16 vs 16:9 framing adaptation so subjects stay inside Shorts safe zones.
 */
export class CameraRig {
  private readonly fromVec = new THREE.Vector3();
  private readonly toVec = new THREE.Vector3();
  private readonly targetVec = new THREE.Vector3();
  private readonly posVec = new THREE.Vector3();

  constructor(private readonly camera: THREE.PerspectiveCamera) {}

  public apply(kf: CameraKeyframe): void {
    const p = Math.min(1, Math.max(0, kf.progress));
    const e = easeInOutQuint(p);

    this.fromVec.set(...kf.from);
    this.toVec.set(...kf.to);
    this.targetVec.set(...kf.target);
    this.posVec.lerpVectors(this.fromVec, this.toVec, e);

    // Subtle organic breathing motion (never a dead static frame!)
    const driftAmp = kf.preset === 'closeup_react' ? 0.035 : 0.06;
    this.posVec.x += Math.sin(kf.timeSec * 0.9) * driftAmp;
    this.posVec.y += Math.cos(kf.timeSec * 1.15) * driftAmp * 0.7;

    if (kf.preset === 'orbit_reveal') {
      const orbitAngle = (p - 0.5) * 0.55;
      const dx = this.posVec.x - this.targetVec.x;
      const dz = this.posVec.z - this.targetVec.z;
      const cosA = Math.cos(orbitAngle);
      const sinA = Math.sin(orbitAngle);
      this.posVec.x = this.targetVec.x + dx * cosA - dz * sinA;
      this.posVec.z = this.targetVec.z + dx * sinA + dz * cosA;
    }

    // Automatic aspect adaptation for vertical 9:16 Shorts!
    let finalFov = kf.fov;
    if (kf.format === '9x16') {
      const offset = this.posVec.clone().sub(this.targetVec);
      offset.multiplyScalar(1.38);
      this.posVec.copy(this.targetVec).add(offset);
      this.targetVec.y -= 0.14; // keep heroes centered above bottom Shorts UI controls
      finalFov = Math.max(finalFov, 44);
    }

    // Impact shake during high-G drop or alarm cliffhanger
    if (kf.preset === 'impact_shake' || kf.alertPulse > 0.5) {
      const shakeAmp = kf.preset === 'impact_shake' ? 0.065 : 0.032;
      this.posVec.x += Math.sin(kf.timeSec * 43.0) * shakeAmp;
      this.posVec.y += Math.cos(kf.timeSec * 37.0) * shakeAmp;
    }

    this.camera.fov = finalFov;
    this.camera.position.copy(this.posVec);
    this.camera.lookAt(this.targetVec);
    this.camera.updateProjectionMatrix();
  }
}

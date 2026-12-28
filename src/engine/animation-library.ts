import type { AnimationClipName } from '../governance/types.ts';

export interface CharacterBones {
  root: { position: { y: number; x: number; z: number }; rotation: { x: number; y: number; z: number }; scale: { x: number; y: number; z: number } };
  pelvis: { position: { y: number }; rotation: { x: number; y: number; z: number } };
  torso: { rotation: { x: number; y: number; z: number } };
  head: { rotation: { x: number; y: number; z: number } };
  leftArm: { rotation: { x: number; y: number; z: number } };
  rightArm: { rotation: { x: number; y: number; z: number } };
  leftLeg: { rotation: { x: number; y: number; z: number } };
  rightLeg: { rotation: { x: number; y: number; z: number } };
}

export interface DroneBones {
  root: { position: { y: number; x: number; z: number }; rotation: { x: number; y: number; z: number } };
  chassis: { rotation: { x: number; y: number; z: number } };
  leftWing: { rotation: { x: number; y: number; z: number } };
  rightWing: { rotation: { x: number; y: number; z: number } };
  thruster: { scale: { x: number; y: number; z: number } };
}

/** Smooth deterministic humanoid procedural pose evaluator. */
export function applyHumanoidPose(
  bones: CharacterBones,
  anim: AnimationClipName,
  timeSec: number,
  intensity = 1,
  baseY = 0
): void {
  const t = timeSec;
  const k = intensity;

  // Reset defaults
  bones.root.position.y = baseY;
  bones.root.scale.x = 1;
  bones.root.scale.y = 1;
  bones.root.scale.z = 1;
  bones.pelvis.position.y = 0.72;
  bones.pelvis.rotation.x = 0;
  bones.pelvis.rotation.y = 0;
  bones.pelvis.rotation.z = 0;
  bones.torso.rotation.x = 0;
  bones.torso.rotation.y = 0;
  bones.torso.rotation.z = 0;
  bones.head.rotation.x = 0;
  bones.head.rotation.y = 0;
  bones.head.rotation.z = 0;
  bones.leftArm.rotation.x = 0;
  bones.leftArm.rotation.y = 0;
  bones.leftArm.rotation.z = -0.22;
  bones.rightArm.rotation.x = 0;
  bones.rightArm.rotation.y = 0;
  bones.rightArm.rotation.z = 0.22;
  bones.leftLeg.rotation.x = 0;
  bones.leftLeg.rotation.z = -0.04;
  bones.rightLeg.rotation.x = 0;
  bones.rightLeg.rotation.z = 0.04;

  switch (anim) {
    case 'idle_breathe': {
      const b = Math.sin(t * 2.4);
      bones.pelvis.position.y += b * 0.014;
      bones.torso.rotation.x = b * 0.025;
      bones.head.rotation.y = Math.sin(t * 0.9) * 0.08;
      bones.head.rotation.z = Math.sin(t * 1.3) * 0.03;
      bones.leftArm.rotation.z = -0.24 - b * 0.03;
      bones.rightArm.rotation.z = 0.24 + b * 0.03;
      break;
    }
    case 'talk_explain': {
      const p = Math.sin(t * 4.2);
      const p2 = Math.cos(t * 3.1);
      bones.pelvis.position.y += Math.sin(t * 2.8) * 0.018;
      bones.torso.rotation.y = Math.sin(t * 1.8) * 0.08;
      bones.torso.rotation.x = 0.04 + Math.abs(p) * 0.03;
      bones.head.rotation.x = Math.sin(t * 3.6) * 0.06;
      bones.head.rotation.y = Math.cos(t * 1.9) * 0.08;
      bones.rightArm.rotation.x = -0.95 + p * 0.24 * k;
      bones.rightArm.rotation.z = 0.28 + Math.abs(p2) * 0.16;
      bones.leftArm.rotation.x = -0.58 - p2 * 0.2 * k;
      bones.leftArm.rotation.z = -0.26 - Math.abs(p) * 0.12;
      break;
    }
    case 'excited_bounce': {
      const hop = Math.abs(Math.sin(t * 6.5));
      bones.root.position.y = baseY + hop * 0.14 * k;
      bones.root.scale.y = 1 + (hop - 0.35) * 0.08;
      bones.root.scale.x = 1 / Math.sqrt(bones.root.scale.y);
      bones.root.scale.z = bones.root.scale.x;
      bones.leftArm.rotation.x = -0.35;
      bones.rightArm.rotation.x = -0.35;
      bones.leftArm.rotation.z = -2.25 - Math.sin(t * 12) * 0.18;
      bones.rightArm.rotation.z = 2.25 + Math.sin(t * 12) * 0.18;
      bones.head.rotation.z = Math.sin(t * 6.5) * 0.08;
      break;
    }
    case 'point_console': {
      bones.torso.rotation.y = -0.22;
      bones.torso.rotation.x = 0.1;
      bones.head.rotation.y = 0.16;
      bones.head.rotation.x = 0.06;
      bones.rightArm.rotation.x = -1.15 + Math.sin(t * 5.0) * 0.1;
      bones.rightArm.rotation.z = 0.18;
      bones.leftArm.rotation.x = -0.25;
      bones.leftArm.rotation.z = -0.32;
      break;
    }
    case 'press_button': {
      const press = Math.max(0, Math.sin(t * 4.8));
      bones.torso.rotation.x = 0.18 + press * 0.12;
      bones.rightArm.rotation.x = -1.25 - press * 0.28;
      bones.rightArm.rotation.z = 0.14;
      bones.leftArm.rotation.x = -0.45;
      bones.leftArm.rotation.z = -0.32;
      bones.head.rotation.x = 0.14;
      bones.pelvis.position.y -= press * 0.03;
      break;
    }
    case 'heavy_g_squash': {
      // Exaggerated readable physics squash under high G-force!
      const s = Math.min(1.4, Math.max(0.4, k));
      const tremor = Math.sin(t * 28) * 0.02 * s;
      bones.root.scale.y = 1 - 0.22 * Math.min(1, s * 0.78);
      bones.root.scale.x = 1 + 0.16 * Math.min(1, s * 0.78);
      bones.root.scale.z = 1 + 0.16 * Math.min(1, s * 0.78);
      bones.pelvis.position.y = 0.58 + tremor * 0.2;
      bones.torso.rotation.x = 0.24 * Math.min(1, s * 0.85) + tremor;
      bones.head.rotation.x = -0.15 + tremor * 1.4;
      bones.leftArm.rotation.x = -0.35;
      bones.leftArm.rotation.z = -0.58;
      bones.rightArm.rotation.x = -0.35;
      bones.rightArm.rotation.z = 0.58;
      bones.leftLeg.rotation.x = -0.28;
      bones.rightLeg.rotation.x = -0.28;
      break;
    }
    case 'zero_g_float': {
      bones.root.position.y = baseY + 0.34 + Math.sin(t * 1.7) * 0.14;
      bones.pelvis.rotation.z = Math.sin(t * 1.1) * 0.1;
      bones.pelvis.rotation.x = Math.cos(t * 0.9) * 0.08;
      bones.leftArm.rotation.x = -0.35;
      bones.rightArm.rotation.x = -0.35;
      bones.leftArm.rotation.z = -1.25 - Math.sin(t * 2.1) * 0.25;
      bones.rightArm.rotation.z = 1.25 + Math.cos(t * 2.3) * 0.25;
      bones.leftLeg.rotation.x = Math.sin(t * 1.5) * 0.22;
      bones.rightLeg.rotation.x = -Math.sin(t * 1.5) * 0.22;
      break;
    }
    case 'panic_flail': {
      const f = Math.sin(t * 16);
      bones.root.position.y = baseY + Math.abs(Math.sin(t * 10)) * 0.05;
      bones.torso.rotation.z = Math.sin(t * 12) * 0.09;
      bones.torso.rotation.x = -0.06;
      bones.head.rotation.y = Math.sin(t * 14) * 0.22;
      bones.leftArm.rotation.x = -0.55 + Math.cos(t * 15) * 0.25;
      bones.rightArm.rotation.x = -0.55 - Math.cos(t * 15) * 0.25;
      bones.leftArm.rotation.z = -2.05 - f * 0.32;
      bones.rightArm.rotation.z = 2.05 + f * 0.32;
      break;
    }
    case 'eureka_jump': {
      const arc = Math.abs(Math.sin(t * 4.0));
      bones.root.position.y = baseY + arc * 0.32;
      bones.rightArm.rotation.z = 2.45;
      bones.rightArm.rotation.x = -0.3;
      bones.leftArm.rotation.z = -0.55;
      bones.leftLeg.rotation.x = -arc * 0.28;
      bones.rightLeg.rotation.x = arc * 0.2;
      bones.head.rotation.x = -0.1;
      break;
    }
    default:
      break;
  }
}

/** Smooth deterministic hover/bank/spin pose evaluator for BIT-9 drone. */
export function applyDronePose(
  bones: DroneBones,
  anim: AnimationClipName,
  timeSec: number,
  baseY = 1.68
): void {
  const t = timeSec;
  bones.root.position.y = baseY + Math.sin(t * 2.8) * 0.11;
  bones.chassis.rotation.x = Math.sin(t * 1.9) * 0.08;
  bones.chassis.rotation.y = Math.sin(t * 1.2) * 0.14;
  bones.chassis.rotation.z = Math.cos(t * 2.2) * 0.08;
  bones.leftWing.rotation.z = 0.15 + Math.sin(t * 5.2) * 0.12;
  bones.rightWing.rotation.z = -0.15 - Math.sin(t * 5.2) * 0.12;
  const pulse = 1 + Math.sin(t * 14) * 0.15;
  bones.thruster.scale.x = pulse;
  bones.thruster.scale.y = 1 + Math.sin(t * 18) * 0.25;
  bones.thruster.scale.z = pulse;

  if (anim === 'drone_alarm_spin') {
    bones.root.position.y = baseY + Math.sin(t * 9) * 0.14;
    bones.chassis.rotation.y = t * 5.2;
    bones.chassis.rotation.z = Math.sin(t * 18) * 0.25;
    bones.leftWing.rotation.z = 0.65 + Math.sin(t * 20) * 0.3;
    bones.rightWing.rotation.z = -0.65 - Math.sin(t * 20) * 0.3;
  } else if (anim === 'drone_project_holo') {
    bones.chassis.rotation.x = 0.16;
    bones.leftWing.rotation.z = 0.42;
    bones.rightWing.rotation.z = -0.42;
  }
}

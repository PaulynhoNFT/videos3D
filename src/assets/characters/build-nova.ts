import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CartoonFaceRenderer } from '../../engine/face-canvas.ts';
import { applyHumanoidPose, type CharacterBones } from '../../engine/animation-library.ts';
import {
  PALETTE,
  createAnodizedMetalMaterial,
  createHoloMaterial,
  createQuantaLogoTexture,
  createVinylMaterial
} from '../materials.ts';
import type { AnimationClipName, CharacterSlug, EmotionName } from '../../governance/types.ts';

export interface CharacterRig {
  id: string;
  slug: CharacterSlug;
  group: THREE.Group;
  setExpression: (emotion: EmotionName, talkIntensity: number, timeSec: number, lookX?: number, lookY?: number) => void;
  applyPose: (anim: AnimationClipName, timeSec: number, intensity?: number, baseY?: number) => void;
  setHoloBeam?: (enabled: boolean, alert?: boolean) => void;
}

function createBevelHexBadge(size: number, color: string): THREE.Mesh {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    const x = Math.cos(a) * size;
    const y = Math.sin(a) * size;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.014, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 2 });
  return new THREE.Mesh(geo, createHoloMaterial(color, { emissiveIntensity: 1.8 }));
}

function enableShadows(obj: THREE.Object3D): void {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

/** CHAR-001: Dr. Nova Vance — Chief Physicist & Mission Commander (1.80m) */
export function buildNova(): CharacterRig {
  const root = new THREE.Group();
  root.name = 'CHAR-001_Nova';

  const pelvis = new THREE.Group();
  pelvis.position.set(0, 0.72, 0);
  root.add(pelvis);

  const skinMat = createVinylMaterial(PALETTE.skinWarmLight);
  const coatMat = createVinylMaterial(PALETTE.alabaster, { roughness: 0.38 });
  const suitMat = createVinylMaterial(PALETTE.carbonSlate, { roughness: 0.46 });
  const cobaltMat = createVinylMaterial(PALETTE.deepCobalt, { roughness: 0.38 });
  const hairMat = createVinylMaterial(PALETTE.hairCobaltViolet, { roughness: 0.34 });
  const metalMat = createAnodizedMetalMaterial(PALETTE.titaniumSilver);
  const cyanMat = createHoloMaterial(PALETTE.quantumCyan, { emissiveIntensity: 1.85 });

  // Torso (tailored beveled vinyl lab-coat silhouette)
  const torso = new THREE.Group();
  torso.position.set(0, 0.08, 0);
  pelvis.add(torso);

  const chest = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.56, 0.28, 5, 0.09), coatMat);
  chest.position.set(0, 0.26, 0);
  torso.add(chest);

  // Dark undersuit V-stripe front
  const undersuit = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.46, 0.05, 4, 0.03), suitMat);
  undersuit.position.set(0, 0.26, 0.13);
  torso.add(undersuit);

  // Cobalt lapels
  for (const side of [-1, 1]) {
    const lapel = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.38, 0.05, 3, 0.025), cobaltMat);
    lapel.position.set(side * 0.11, 0.31, 0.14);
    lapel.rotation.z = side * -0.18;
    torso.add(lapel);
  }

  // High collar
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 10, 24, Math.PI * 1.4), cobaltMat);
  collar.rotation.x = Math.PI / 2;
  collar.rotation.z = Math.PI * 0.8;
  collar.position.set(0, 0.54, -0.01);
  torso.add(collar);

  // Flared coat tail skirts
  const coatTail = new THREE.Mesh(new RoundedBoxGeometry(0.50, 0.30, 0.31, 4, 0.08), coatMat);
  coatTail.position.set(0, -0.06, -0.01);
  pelvis.add(coatTail);

  // Titanium belt + glowing Q hex buckle
  const belt = new THREE.Mesh(new RoundedBoxGeometry(0.49, 0.065, 0.31, 3, 0.025), metalMat);
  belt.position.set(0, 0.07, 0);
  pelvis.add(belt);
  const buckle = createBevelHexBadge(0.05, PALETTE.quantumCyan);
  buckle.position.set(0, 0.07, 0.155);
  pelvis.add(buckle);

  // Lapel Q badge
  const logoBadge = new THREE.Mesh(
    new THREE.CircleGeometry(0.048, 6),
    new THREE.MeshBasicMaterial({ map: createQuantaLogoTexture(), transparent: true })
  );
  logoBadge.position.set(0.145, 0.36, 0.168);
  torso.add(logoBadge);

  // Head pivot
  const head = new THREE.Group();
  head.position.set(0, 0.62, 0);
  torso.add(head);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.12, 16), skinMat);
  neck.position.set(0, -0.02, 0);
  head.add(neck);

  // Rounded-vinyl sculpted head
  const headMesh = new THREE.Mesh(new RoundedBoxGeometry(0.45, 0.43, 0.40, 6, 0.15), skinMat);
  headMesh.position.set(0, 0.22, 0);
  head.add(headMesh);

  // Dynamic 512x512 face canvas (curved slightly so 3/4 views stay seamless)
  const faceRenderer = new CartoonFaceRenderer({
    skinColor: PALETTE.skinWarmLight,
    irisColor: PALETTE.quantumCyan,
    browColor: PALETTE.hairCobaltViolet,
    hasLipTint: true
  });
  const faceGeo = new THREE.PlaneGeometry(0.32, 0.31, 10, 4);
  const posAttr = faceGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const bend = Math.cos((x / 0.24) * 0.48) * 0.028 + Math.cos((y / 0.24) * 0.35) * 0.012 - 0.036;
    posAttr.setZ(i, bend);
  }
  faceGeo.computeVertexNormals();
  const faceMat = new THREE.MeshStandardMaterial({
    map: faceRenderer.texture,
    transparent: true,
    alphaTest: 0.02,
    depthWrite: false,
    roughness: 0.45,
    metalness: 0.02
  });
  const facePlane = new THREE.Mesh(faceGeo, faceMat);
  facePlane.position.set(0, 0.215, 0.214);
  head.add(facePlane);

  // Cute rounded ears
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 12), skinMat);
    ear.scale.set(0.65, 1, 0.8);
    ear.position.set(side * 0.228, 0.20, 0);
    head.add(ear);
  }

  // Tech glasses (distinctive silhouette marker!)
  const glassGroup = new THREE.Group();
  glassGroup.position.set(0, 0.225, 0.218);
  const lensMat = new THREE.MeshStandardMaterial({
    color: PALETTE.quantumCyan,
    transparent: true,
    opacity: 0.22,
    roughness: 0.1,
    metalness: 0.3
  });
  for (const side of [-1, 1]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.012, 10, 24), metalMat);
    rim.position.set(side * 0.095, 0, 0);
    rim.scale.set(1.12, 0.9, 1);
    glassGroup.add(rim);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.062, 20), lensMat);
    lens.position.set(side * 0.095, 0, -0.002);
    lens.scale.set(1.1, 0.88, 1);
    glassGroup.add(lens);
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.012, 0.014), metalMat);
  bridge.position.set(0, 0.012, 0);
  glassGroup.add(bridge);
  head.add(glassGroup);

  // Sculpted asymmetric cobalt-violet hair
  const hairCap = new THREE.Mesh(new RoundedBoxGeometry(0.49, 0.25, 0.44, 5, 0.11), hairMat);
  hairCap.position.set(0, 0.35, -0.02);
  head.add(hairCap);
  const hairBack = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.34, 0.20, 5, 0.09), hairMat);
  hairBack.position.set(0, 0.21, -0.15);
  head.add(hairBack);
  const hairSweep = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.24, 6, 12), hairMat);
  hairSweep.position.set(-0.14, 0.38, 0.14);
  hairSweep.rotation.z = -1.18;
  hairSweep.rotation.y = 0.25;
  head.add(hairSweep);
  // Subtle glowing cyan hair pin
  const hairPin = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.025, 0.03, 2, 0.01), cyanMat);
  hairPin.position.set(0.16, 0.38, 0.16);
  hairPin.rotation.z = 0.35;
  head.add(hairPin);

  // Arms with seamless vinyl shoulder ball-joints
  const buildArm = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.255, 0.45, 0);
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.078, 14, 14), coatMat);
    pivot.add(shoulder);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.32, 6, 12), coatMat);
    sleeve.position.set(0, -0.19, 0);
    pivot.add(sleeve);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.06, 14), cobaltMat);
    cuff.position.set(0, -0.36, 0);
    pivot.add(cuff);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.066, 14, 14), skinMat);
    hand.position.set(0, -0.44, 0);
    pivot.add(hand);
    torso.add(pivot);
    return pivot;
  };
  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  // Legs + magnetic ankle boots
  const buildLeg = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.12, -0.05, 0);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.42, 6, 12), suitMat);
    leg.position.set(0, -0.27, 0);
    pivot.add(leg);
    const boot = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.16, 0.27, 4, 0.06), metalMat);
    boot.position.set(0, -0.57, 0.04);
    pivot.add(boot);
    const sole = new THREE.Mesh(new RoundedBoxGeometry(0.19, 0.045, 0.28, 3, 0.02), cyanMat);
    sole.position.set(0, -0.64, 0.04);
    pivot.add(sole);
    pelvis.add(pivot);
    return pivot;
  };
  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);

  enableShadows(root);
  head.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.receiveShadow = false;
    }
  });

  const bones: CharacterBones = {
    root,
    pelvis,
    torso,
    head,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg
  };

  return {
    id: 'CHAR-001',
    slug: 'nova',
    group: root,
    setExpression: (emotion, talkIntensity, timeSec, lookX = 0, lookY = 0) =>
      faceRenderer.render(emotion, talkIntensity, timeSec, lookX, lookY),
    applyPose: (anim, timeSec, intensity = 1, baseY = 0) =>
      applyHumanoidPose(bones, anim, timeSec, intensity, baseY)
  };
}

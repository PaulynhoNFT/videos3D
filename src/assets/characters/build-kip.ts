import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CartoonFaceRenderer } from '../../engine/face-canvas.ts';
import { applyHumanoidPose, type CharacterBones } from '../../engine/animation-library.ts';
import {
  PALETTE,
  createAnodizedMetalMaterial,
  createHoloMaterial,
  createVinylMaterial
} from '../materials.ts';
import type { CharacterRig } from './build-nova.ts';

function enableShadows(obj: THREE.Object3D): void {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

/** CHAR-002: Kip Spark — Fearless Field Tester & Chaos Catalyst (1.62m) */
export function buildKip(): CharacterRig {
  const root = new THREE.Group();
  root.name = 'CHAR-002_Kip';

  const pelvis = new THREE.Group();
  pelvis.position.set(0, 0.72, 0);
  root.add(pelvis);

  const skinMat = createVinylMaterial(PALETTE.skinWarmTan);
  const amberMat = createVinylMaterial(PALETTE.solarAmber, { roughness: 0.38 });
  const slateMat = createVinylMaterial(PALETTE.carbonSlate, { roughness: 0.45 });
  const coralMat = createVinylMaterial(PALETTE.signalCoral, { roughness: 0.36 });
  const whiteMat = createVinylMaterial(PALETTE.alabaster, { roughness: 0.4 });
  const hairMat = createVinylMaterial(PALETTE.hairAuburn, { roughness: 0.4 });
  const metalMat = createAnodizedMetalMaterial(PALETTE.titaniumSilver);
  const cyanLens = createHoloMaterial(PALETTE.quantumCyan, { emissiveIntensity: 1.4, opacity: 0.85, transparent: true });

  // Slightly stockier energetic torso
  const torso = new THREE.Group();
  torso.position.set(0, 0.05, 0);
  pelvis.add(torso);

  const chest = new THREE.Mesh(new RoundedBoxGeometry(0.47, 0.50, 0.30, 5, 0.10), amberMat);
  chest.position.set(0, 0.23, 0);
  torso.add(chest);

  // Signal coral harness chest stripes
  for (const side of [-1, 1]) {
    const strap = new THREE.Mesh(new RoundedBoxGeometry(0.065, 0.44, 0.315, 3, 0.02), coralMat);
    strap.position.set(side * 0.13, 0.24, 0);
    torso.add(strap);
  }
  const chestPlate = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.18, 0.06, 4, 0.03), slateMat);
  chestPlate.position.set(0, 0.30, 0.14);
  torso.add(chestPlate);
  const powerDot = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.025, 16), createHoloMaterial(PALETTE.solarAmber, { emissiveIntensity: 1.6 }));
  powerDot.rotation.x = Math.PI / 2;
  powerDot.position.set(0, 0.30, 0.17);
  torso.add(powerDot);

  // Small backpack thrusters / gravity pack (fun silhouette!)
  const pack = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.32, 0.16, 4, 0.05), slateMat);
  pack.position.set(0, 0.24, -0.20);
  torso.add(pack);
  for (const side of [-1, 1]) {
    const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 12), cyanLens);
    cell.position.set(side * 0.08, 0.24, -0.25);
    torso.add(cell);
  }

  // Belt
  const belt = new THREE.Mesh(new RoundedBoxGeometry(0.49, 0.075, 0.32, 3, 0.025), slateMat);
  belt.position.set(0, 0.04, 0);
  pelvis.add(belt);
  const shorts = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.20, 0.29, 4, 0.07), slateMat);
  shorts.position.set(0, -0.04, 0);
  pelvis.add(shorts);

  // Head pivot (slightly larger ratio 0.31 for expressive cartoon energy!)
  const head = new THREE.Group();
  head.position.set(0, 0.56, 0);
  torso.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.10, 14), skinMat);
  neck.position.set(0, -0.02, 0);
  head.add(neck);

  const headMesh = new THREE.Mesh(new RoundedBoxGeometry(0.47, 0.44, 0.42, 6, 0.15), skinMat);
  headMesh.position.set(0, 0.22, 0);
  head.add(headMesh);

  // Dynamic 512x512 face canvas
  const faceRenderer = new CartoonFaceRenderer({
    skinColor: PALETTE.skinWarmTan,
    irisColor: PALETTE.solarAmber,
    browColor: PALETTE.hairAuburn,
    freckles: true
  });
  const faceGeo = new THREE.PlaneGeometry(0.34, 0.32, 10, 4);
  const posAttr = faceGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const bend = Math.cos((x / 0.25) * 0.48) * 0.028 + Math.cos((y / 0.25) * 0.35) * 0.012 - 0.036;
    posAttr.setZ(i, bend);
  }
  faceGeo.computeVertexNormals();
  const facePlane = new THREE.Mesh(
    faceGeo,
    new THREE.MeshStandardMaterial({
      map: faceRenderer.texture,
      transparent: true,
      alphaTest: 0.02,
      depthWrite: false,
      roughness: 0.45,
      metalness: 0.02
    })
  );
  facePlane.position.set(0, 0.21, 0.222);
  head.add(facePlane);

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 12), skinMat);
    ear.scale.set(0.65, 1, 0.8);
    ear.position.set(side * 0.238, 0.20, 0);
    head.add(ear);
  }

  // Spiky sculpted auburn hair
  const hairBase = new THREE.Mesh(new RoundedBoxGeometry(0.49, 0.20, 0.44, 5, 0.10), hairMat);
  hairBase.position.set(0, 0.36, -0.02);
  head.add(hairBase);
  const spikeCoords: Array<[number, number, number, number, number]> = [
    [-0.14, 0.48, 0.08, -0.45, 0.25],
    [0.0, 0.52, 0.06, -0.1, 0.38],
    [0.14, 0.47, 0.05, 0.42, 0.18],
    [-0.10, 0.46, -0.12, -0.3, -0.4],
    [0.10, 0.46, -0.12, 0.3, -0.4]
  ];
  for (const [sx, sy, sz, rz, rx] of spikeCoords) {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.22, 8), hairMat);
    spike.position.set(sx, sy, sz);
    spike.rotation.z = rz;
    spike.rotation.x = rx;
    head.add(spike);
  }

  // Iconic rounded science goggles perched on forehead!
  const goggleStrap = new THREE.Mesh(new RoundedBoxGeometry(0.51, 0.065, 0.46, 4, 0.025), slateMat);
  goggleStrap.position.set(0, 0.37, 0);
  head.add(goggleStrap);
  for (const side of [-1, 1]) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.06, 20), metalMat);
    cup.rotation.x = Math.PI / 2;
    cup.position.set(side * 0.105, 0.37, 0.22);
    head.add(cup);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.068, 18), cyanLens);
    lens.position.set(side * 0.105, 0.37, 0.252);
    head.add(lens);
  }

  // Arms + fingerless gloves with seamless shoulder ball-joints
  const buildArm = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.26, 0.40, 0);
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 14), amberMat);
    pivot.add(shoulder);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.28, 6, 12), amberMat);
    sleeve.position.set(0, -0.17, 0);
    pivot.add(sleeve);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.074, 0.06, 14), coralMat);
    cuff.position.set(0, -0.31, 0);
    pivot.add(cuff);
    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.072, 14, 14), slateMat);
    glove.position.set(0, -0.39, 0);
    pivot.add(glove);
    torso.add(pivot);
    return pivot;
  };
  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  // Legs + oversized cushioned anti-G boots
  const buildLeg = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.13, -0.06, 0);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.084, 0.34, 6, 12), amberMat);
    leg.position.set(0, -0.22, 0);
    pivot.add(leg);
    const knee = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.10, 0.07, 3, 0.03), slateMat);
    knee.position.set(0, -0.24, 0.08);
    pivot.add(knee);
    const boot = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.20, 0.31, 4, 0.08), whiteMat);
    boot.position.set(0, -0.52, 0.05);
    pivot.add(boot);
    const toe = new THREE.Mesh(new RoundedBoxGeometry(0.20, 0.07, 0.32, 3, 0.025), coralMat);
    toe.position.set(0, -0.60, 0.05);
    pivot.add(toe);
    pelvis.add(pivot);
    return pivot;
  };
  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);

  // Scale slightly shorter than Nova (1.62m vs 1.80m silhouette contrast)
  root.scale.setScalar(0.92);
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
    id: 'CHAR-002',
    slug: 'kip',
    group: root,
    setExpression: (emotion, talkIntensity, timeSec, lookX = 0, lookY = 0) =>
      faceRenderer.render(emotion, talkIntensity, timeSec, lookX, lookY),
    applyPose: (anim, timeSec, intensity = 1, baseY = 0) =>
      applyHumanoidPose(bones, anim, timeSec, intensity, baseY)
  };
}

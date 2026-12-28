import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  PALETTE,
  createAnodizedMetalMaterial,
  createHexGridTexture,
  createHoloMaterial,
  createLabSurfaceMaterial,
  createQuantaLogoTexture,
  createVinylMaterial
} from '../materials.ts';

export interface EnvironmentHandle {
  id: string;
  group: THREE.Group;
  update: (timeSec: number, alertPulse?: number, shrinkRayGlow?: boolean) => void;
}

/** ENV-001: Quanta Lab Deck — Signature home base for all Season 1 episodes */
export function buildQuantaLab(): EnvironmentHandle {
  const group = new THREE.Group();
  group.name = 'ENV-001_QuantaLab';

  const floorTex = createHexGridTexture('#1E2A4A', '#2D4875', 6, 6);
  const floorMat = createLabSurfaceMaterial('#FFFFFF', { map: floorTex, roughness: 0.45, metalness: 0.22 });
  const wallMat = createLabSurfaceMaterial('#24335A', { roughness: 0.56, metalness: 0.16 });
  const panelMat = createLabSurfaceMaterial('#1A2542', { roughness: 0.48, metalness: 0.24 });
  const trimMat = createAnodizedMetalMaterial(PALETTE.titaniumSilver, { roughness: 0.3, metalness: 0.65 });
  const cyanGlow = createHoloMaterial(PALETTE.quantumCyan, { emissiveIntensity: 1.65 });
  const amberGlow = createHoloMaterial(PALETTE.solarAmber, { emissiveIntensity: 1.5 });
  const alertStripMat = createHoloMaterial(PALETTE.quantumCyan, { emissiveIntensity: 1.7 });

  // Main circular test deck floor
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.8, 0.24, 48), floorMat);
  floor.position.set(0, -0.12, 0);
  floor.receiveShadow = true;
  group.add(floor);

  // Glowing center gravity chamber ring
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.055, 10, 64), alertStripMat);
  outerRing.rotation.x = Math.PI / 2;
  outerRing.position.set(0, 0.015, 0.2);
  group.add(outerRing);

  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.025, 8, 48), amberGlow);
  innerRing.rotation.x = Math.PI / 2;
  innerRing.position.set(0, 0.012, 0.2);
  group.add(innerRing);

  // Curved back architectural wall bay
  const backWall = new THREE.Mesh(
    new THREE.CylinderGeometry(7.2, 7.2, 5.6, 36, 1, true, Math.PI * 0.62, Math.PI * 0.76),
    wallMat
  );
  backWall.material.side = THREE.BackSide;
  backWall.position.set(0, 2.8, 0);
  backWall.receiveShadow = true;
  group.add(backWall);

  // Stylized structural rib arches across the lab ceiling
  for (let i = -2; i <= 2; i++) {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(5.8, 0.16, 10, 48, Math.PI), panelMat);
    arch.position.set(0, 0.0, i * 1.65 - 1.5);
    arch.rotation.y = Math.PI / 2 * 0;
    arch.castShadow = false;
    group.add(arch);

    const lightStrip = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.032, 8, 40, Math.PI), cyanGlow);
    lightStrip.position.set(0, 0.0, i * 1.65 - 1.5);
    group.add(lightStrip);
  }

  // Prominent Quanta Labs proprietary hexagonal Q logo on back center wall
  const logoDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 1.9),
    new THREE.MeshBasicMaterial({ map: createQuantaLogoTexture(), transparent: true })
  );
  logoDisc.position.set(0, 4.15, -6.95);
  group.add(logoDisc);

  // Left side: colorful containment science pods
  for (let i = 0; i < 2; i++) {
    const px = -3.8 - i * 0.45;
    const pz = -2.8 + i * 1.8;
    const podGroup = new THREE.Group();
    podGroup.position.set(px, 0, pz);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.5, 20), trimMat);
    ped.position.set(0, 0.25, 0);
    podGroup.add(ped);
    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 2.1, 20),
      createHoloMaterial(i === 0 ? PALETTE.mintNeon : PALETTE.quantumCyan, {
        emissiveIntensity: 0.9,
        transparent: true,
        opacity: 0.28
      })
    );
    glass.position.set(0, 1.55, 0);
    podGroup.add(glass);
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 1),
      createHoloMaterial(i === 0 ? PALETTE.solarAmber : PALETTE.quantumCyan, { emissiveIntensity: 1.9 })
    );
    core.position.set(0, 1.55, 0);
    core.name = `podCore_${i}`;
    podGroup.add(core);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.5, 0.35, 20), trimMat);
    cap.position.set(0, 2.75, 0);
    podGroup.add(cap);
    group.add(podGroup);
  }

  // Right side shelf: Episode 2 Foreshadowing Prop — Quantum Shrink Ray!
  const shelf = new THREE.Group();
  shelf.position.set(3.45, 0, -2.5);
  shelf.rotation.y = -0.65;
  const plinth = new THREE.Mesh(new RoundedBoxGeometry(1.3, 1.15, 0.72, 4, 0.06), panelMat);
  plinth.position.set(0, 0.575, 0);
  shelf.add(plinth);
  const rayBody = new THREE.Mesh(
    new RoundedBoxGeometry(0.52, 0.22, 0.22, 4, 0.06),
    createVinylMaterial(PALETTE.alabaster)
  );
  rayBody.position.set(0, 1.38, 0);
  rayBody.rotation.z = 0.14;
  shelf.add(rayBody);
  const rayTipMat = createHoloMaterial(PALETTE.mintNeon, { emissiveIntensity: 1.8 });
  const rayTip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 12), rayTipMat);
  rayTip.rotation.z = -Math.PI / 2 + 0.14;
  rayTip.position.set(0.32, 1.43, 0);
  shelf.add(rayTip);
  group.add(shelf);

  const podCores = group.children
    .flatMap((c) => c.children)
    .filter((c) => c.name.startsWith('podCore_'));

  return {
    id: 'quanta_lab',
    group,
    update: (timeSec, alertPulse = 0, shrinkRayGlow = false) => {
      if (alertPulse > 0) {
        const blink = Math.sin(timeSec * 12) > 0;
        alertStripMat.color.set(blink ? PALETTE.alertMagenta : PALETTE.signalCoral);
        alertStripMat.emissive.set(blink ? PALETTE.alertMagenta : PALETTE.signalCoral);
        alertStripMat.emissiveIntensity = blink ? 2.6 : 1.3;
      } else {
        alertStripMat.color.set(PALETTE.quantumCyan);
        alertStripMat.emissive.set(PALETTE.quantumCyan);
        alertStripMat.emissiveIntensity = 1.65;
      }
      podCores.forEach((core, i) => {
        core.rotation.y = timeSec * (1.2 + i * 0.4);
        core.rotation.x = timeSec * 0.7;
        core.position.y = 1.55 + Math.sin(timeSec * 2.2 + i) * 0.12;
      });
      if (shrinkRayGlow) {
        rayTipMat.color.set(PALETTE.solarAmber);
        rayTipMat.emissive.set(PALETTE.solarAmber);
        rayTipMat.emissiveIntensity = 2.0 + Math.sin(timeSec * 10) * 1.1;
      } else {
        rayTipMat.color.set(PALETTE.mintNeon);
        rayTipMat.emissive.set(PALETTE.mintNeon);
        rayTipMat.emissiveIntensity = 1.4;
      }
    }
  };
}

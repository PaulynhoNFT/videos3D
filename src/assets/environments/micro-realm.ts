import * as THREE from 'three';
import { PALETTE, createHoloMaterial, createLabSurfaceMaterial } from '../materials.ts';
import type { EnvironmentHandle } from './quanta-lab.ts';

/** ENV-003: Quantum Micro Realm — Subatomic luminous chamber */
export function buildMicroRealm(): EnvironmentHandle {
  const group = new THREE.Group();
  group.name = 'ENV-003_MicroRealm';

  // Floating quantum floor pad
  const pad = new THREE.Mesh(
    new THREE.CylinderGeometry(3.8, 4.1, 0.18, 32),
    createLabSurfaceMaterial('#0F2A3F', { roughness: 0.35, metalness: 0.45 })
  );
  pad.position.set(0, -0.09, 0);
  pad.receiveShadow = true;
  group.add(pad);

  const padRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.82, 0.055, 10, 48),
    createHoloMaterial(PALETTE.mintNeon, { emissiveIntensity: 2.0 })
  );
  padRing.rotation.x = Math.PI / 2;
  padRing.position.set(0, 0.01, 0);
  group.add(padRing);

  // Concentric floating energy lattice rings framing the shot
  const rings: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const r = 4.6 + i * 1.45;
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.032, 10, 64),
      createHoloMaterial(i % 2 === 0 ? PALETTE.mintNeon : PALETTE.quantumCyan, {
        emissiveIntensity: 1.5,
        transparent: true,
        opacity: 0.42
      })
    );
    mesh.position.set(0, 2.2, -1.2);
    mesh.rotation.x = i * 0.48 + 0.3;
    mesh.rotation.y = i * 0.62;
    group.add(mesh);
    rings.push(mesh);
  }

  // Luminous subatomic bokeh orbs
  const orbCount = 42;
  const orbs: THREE.Mesh[] = [];
  for (let i = 0; i < orbCount; i++) {
    const angle = i * 2.39996;
    const radius = 3.2 + (i % 5) * 1.2;
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.08 + (i % 3) * 0.055, 12, 12),
      createHoloMaterial(i % 3 === 0 ? PALETTE.solarAmber : i % 2 === 0 ? PALETTE.mintNeon : PALETTE.quantumCyan, {
        emissiveIntensity: 1.9,
        transparent: true,
        opacity: 0.68
      })
    );
    orb.position.set(Math.cos(angle) * radius, 0.4 + (i % 7) * 0.72, Math.sin(angle) * radius - 1.5);
    group.add(orb);
    orbs.push(orb);
  }

  return {
    id: 'micro_realm',
    group,
    update: (timeSec) => {
      rings.forEach((ring, i) => {
        ring.rotation.z = timeSec * (0.28 + i * 0.12) * (i % 2 === 0 ? 1 : -1);
        ring.rotation.y = i * 0.62 + Math.sin(timeSec * 0.5 + i) * 0.2;
      });
      orbs.forEach((orb, i) => {
        orb.position.y = 0.6 + ((i % 7) * 0.68) + Math.sin(timeSec * 1.4 + i) * 0.35;
      });
    }
  };
}

import * as THREE from 'three';
import {
  PALETTE,
  createAnodizedMetalMaterial,
  createHoloMaterial,
  createVinylMaterial
} from '../materials.ts';
import type { EnvironmentHandle } from './quanta-lab.ts';

/** ENV-002: Cosmic Gravity Arena — Deep space orbital observatory platform */
export function buildSpaceArena(): EnvironmentHandle {
  const group = new THREE.Group();
  group.name = 'ENV-002_SpaceArena';

  // Floating hexagonal glass observatory platform
  const platform = new THREE.Mesh(
    new THREE.CylinderGeometry(4.2, 4.5, 0.25, 6),
    createAnodizedMetalMaterial('#1B2644', { roughness: 0.32, metalness: 0.65 })
  );
  platform.position.set(0, -0.13, 0);
  platform.receiveShadow = true;
  group.add(platform);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(4.25, 0.06, 10, 6),
    createHoloMaterial(PALETTE.quantumCyan, { emissiveIntensity: 1.8 })
  );
  rim.rotation.x = Math.PI / 2;
  rim.rotation.z = Math.PI / 6;
  rim.position.set(0, 0.02, 0);
  group.add(rim);

  // Deterministic starfield points
  const starCount = 900;
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);
  const paletteCols = [
    new THREE.Color('#FFFFFF'),
    new THREE.Color('#A8EFFF'),
    new THREE.Color('#FFD79A'),
    new THREE.Color('#C4B5FD')
  ];
  for (let i = 0; i < starCount; i++) {
    const theta = ((i * 2.399963) % (Math.PI * 2));
    const phi = Math.acos(1 - (2 * ((i + 0.5) / starCount)));
    const r = 18 + (i % 7) * 3.5;
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi) + 2;
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const c = paletteCols[i % paletteCols.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ size: 0.16, vertexColors: true, transparent: true, opacity: 0.92 })
  );
  group.add(stars);

  // Giant background nebula halo
  const nebula = new THREE.Mesh(
    new THREE.TorusGeometry(10.5, 1.1, 16, 64),
    createHoloMaterial(PALETTE.nebulaViolet, {
      emissiveIntensity: 1.0,
      transparent: true,
      opacity: 0.22,
      depthWrite: false
    })
  );
  nebula.position.set(0, 3.2, -12);
  nebula.rotation.x = 0.55;
  nebula.rotation.y = -0.35;
  group.add(nebula);

  // Planetary gravity comparison orbs (Earth, Jupiter, Sun) floating in background
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 24, 24),
    createVinylMaterial('#2563EB', { roughness: 0.4, emissive: '#0EA5E9', emissiveIntensity: 0.35 })
  );
  earth.position.set(-4.6, 2.7, -5.8);
  group.add(earth);

  const jupiter = new THREE.Mesh(
    new THREE.SphereGeometry(1.18, 28, 28),
    createVinylMaterial('#D98A4E', { roughness: 0.46, emissive: '#7C2D12', emissiveIntensity: 0.22 })
  );
  jupiter.position.set(5.2, 3.1, -7.2);
  group.add(jupiter);

  const jupRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.55, 0.04, 8, 40),
    createHoloMaterial('#FCD34D', { emissiveIntensity: 1.2, transparent: true, opacity: 0.55 })
  );
  jupRing.position.copy(jupiter.position);
  jupRing.rotation.x = Math.PI / 2.6;
  group.add(jupRing);

  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(1.65, 28, 28),
    createHoloMaterial(PALETTE.solarAmber, { emissiveIntensity: 2.0 })
  );
  sun.position.set(-8.8, 5.2, -14.5);
  group.add(sun);

  return {
    id: 'space_arena',
    group,
    update: (timeSec) => {
      stars.rotation.y = timeSec * 0.025;
      earth.rotation.y = timeSec * 0.45;
      jupiter.rotation.y = timeSec * 0.22;
      nebula.rotation.z = timeSec * 0.04;
    }
  };
}

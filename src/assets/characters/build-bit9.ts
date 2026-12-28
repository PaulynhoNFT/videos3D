import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { DroneVisorRenderer } from '../../engine/face-canvas.ts';
import { applyDronePose, type DroneBones } from '../../engine/animation-library.ts';
import {
  PALETTE,
  createAnodizedMetalMaterial,
  createHoloMaterial,
  createVinylMaterial
} from '../materials.ts';
import type { CharacterRig } from './build-nova.ts';

/** CHAR-003: BIT-9 — Hovering Holographic Lab Assistant Drone */
export function buildBit9(): CharacterRig {
  const root = new THREE.Group();
  root.name = 'CHAR-003_BIT9';
  root.position.set(0, 1.68, 0);

  const chassis = new THREE.Group();
  root.add(chassis);

  const shellMat = createAnodizedMetalMaterial(PALETTE.titaniumSilver, { roughness: 0.25, metalness: 0.72 });
  const bezelMat = createVinylMaterial(PALETTE.slateNavy, { roughness: 0.35 });
  const cyanMat = createHoloMaterial(PALETTE.quantumCyan, { emissiveIntensity: 1.9 });
  const alertMat = createHoloMaterial(PALETTE.alertMagenta, { emissiveIntensity: 2.2 });

  // Chamfered hexagonal body shell
  const hexShape = new THREE.Shape();
  const r = 0.24;
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r * 0.88;
    if (i === 0) hexShape.moveTo(x, y);
    else hexShape.lineTo(x, y);
  }
  hexShape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(hexShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 4
  });
  bodyGeo.center();
  const body = new THREE.Mesh(bodyGeo, shellMat);
  body.castShadow = true;
  chassis.add(body);

  // Dark bezel frame on front
  const bezel = new THREE.Mesh(new RoundedBoxGeometry(0.40, 0.24, 0.05, 4, 0.05), bezelMat);
  bezel.position.set(0, 0.01, 0.145);
  chassis.add(bezel);

  // Dynamic 512x256 LED visor screen
  const visorRenderer = new DroneVisorRenderer();
  const visorMat = new THREE.MeshStandardMaterial({
    map: visorRenderer.texture,
    emissive: new THREE.Color('#FFFFFF'),
    emissiveMap: visorRenderer.texture,
    emissiveIntensity: 1.25,
    roughness: 0.15,
    metalness: 0.1
  });
  const visor = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.18), visorMat);
  visor.position.set(0, 0.01, 0.172);
  chassis.add(visor);

  // Twin floating articulated wings
  const buildWing = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.34, 0.02, 0);
    const wing = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.28, 0.14, 4, 0.035), shellMat);
    wing.rotation.z = side * -0.18;
    pivot.add(wing);
    const strip = new THREE.Mesh(new RoundedBoxGeometry(0.03, 0.20, 0.15, 2, 0.01), cyanMat);
    strip.position.set(side * -0.02, 0, 0);
    strip.rotation.z = side * -0.18;
    pivot.add(strip);
    chassis.add(pivot);
    return pivot;
  };
  const leftWing = buildWing(-1);
  const rightWing = buildWing(1);

  // Antenna + beacon tip
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.16, 10), bezelMat);
  stem.position.set(0, 0.31, -0.02);
  chassis.add(stem);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 16), cyanMat.clone());
  beacon.position.set(0, 0.40, -0.02);
  chassis.add(beacon);

  // Underside thruster ring + glowing plasma cone
  const thrusterRing = new THREE.Mesh(new THREE.TorusGeometry(0.10, 0.022, 10, 24), bezelMat);
  thrusterRing.rotation.x = Math.PI / 2;
  thrusterRing.position.set(0, -0.25, 0);
  chassis.add(thrusterRing);

  const thruster = new THREE.Mesh(
    new THREE.ConeGeometry(0.085, 0.22, 16, 1, true),
    createHoloMaterial(PALETTE.mintNeon, {
      emissiveIntensity: 2.0,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  thruster.rotation.x = Math.PI;
  thruster.position.set(0, -0.36, 0);
  chassis.add(thruster);

  // Subtle holographic projection cone emitted underneath toward floor/holo deck (never blocking LED visor!)
  const holoBeam = new THREE.Mesh(
    new THREE.ConeGeometry(0.42, 0.95, 24, 1, true),
    createHoloMaterial(PALETTE.quantumCyan, {
      emissiveIntensity: 1.2,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  holoBeam.position.set(0, -0.78, 0.0);
  holoBeam.visible = false;
  chassis.add(holoBeam);

  const bones: DroneBones = { root, chassis, leftWing, rightWing, thruster };

  return {
    id: 'CHAR-003',
    slug: 'bit9',
    group: root,
    setExpression: (emotion, talkIntensity, timeSec) => {
      visorRenderer.render(emotion, talkIntensity, timeSec);
      const isAlarm = emotion === 'alarm' || emotion === 'panic';
      beacon.material = isAlarm ? alertMat : cyanMat;
    },
    applyPose: (anim, timeSec, _intensity = 1, baseY = 1.68) => applyDronePose(bones, anim, timeSec, baseY),
    setHoloBeam: (enabled, alert = false) => {
      holoBeam.visible = enabled;
      (holoBeam.material as THREE.MeshStandardMaterial).emissive.set(alert ? PALETTE.alertMagenta : PALETTE.quantumCyan);
      (holoBeam.material as THREE.MeshStandardMaterial).color.set(alert ? PALETTE.alertMagenta : PALETTE.quantumCyan);
    }
  };
}

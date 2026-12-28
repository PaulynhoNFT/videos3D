import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { EpisodeShot } from '../governance/types.ts';
import {
  PALETTE,
  createAnodizedMetalMaterial,
  createHoloMaterial,
  createLabSurfaceMaterial,
  createVinylMaterial
} from './materials.ts';

export interface StudioProps {
  consoleGroup: THREE.Group;
  holoDisplayGroup: THREE.Group;
  appleGroup: THREE.Group;
  spacetimeGroup: THREE.Group;
  neutronStarGroup: THREE.Group;
  quantumAtomGroup: THREE.Group;
  holoShieldMesh: THREE.Mesh;
  shrinkRayGroup: THREE.Group;
  microScaleGroup: THREE.Group;
  tunnelBarrierMesh: THREE.Group;
  updateProps: (opts: {
    timeSec: number;
    gravityG: number;
    gravityLabel: string;
    showHoloDisplay: boolean;
    showSpacetimeGrid: boolean;
    showNeutronStar: boolean;
    showQuantumAtom: boolean;
    atomCollapse: number;
    showAppleTest: boolean;
    showHoloShield: boolean;
    showShrinkRayProp?: boolean;
    showMicroScaleProp?: boolean;
    showTunnelBarrier?: boolean;
    holoCustom?: EpisodeShot['holoCustom'];
  }) => void;
}

function formatWeight(g: number): string {
  const kg = 70 * g;
  if (kg >= 1e9) return `${(kg / 1e9).toFixed(0)}B KG`;
  if (kg >= 1e6) return `${(kg / 1e6).toFixed(1)}M KG`;
  if (kg >= 1000) return `${Math.round(kg).toLocaleString('en-US')} KG`;
  return `${Math.round(kg)} KG`;
}

function formatJump(g: number): string {
  if (g >= 1000) return '0.00 MM';
  const cm = 50 / g;
  if (cm < 1) return `${(cm * 10).toFixed(1)} MM`;
  return `${cm.toFixed(1)} CM`;
}

export function buildStudioProps(): StudioProps {
  const metalMat = createAnodizedMetalMaterial(PALETTE.titaniumSilver);
  const slateMat = createLabSurfaceMaterial(PALETTE.carbonSlate, { roughness: 0.44, metalness: 0.25 });
  const cyanMat = createHoloMaterial(PALETTE.quantumCyan, { emissiveIntensity: 1.8 });
  const coralMat = createHoloMaterial(PALETTE.signalCoral, { emissiveIntensity: 1.9 });
  const amberMat = createHoloMaterial(PALETTE.solarAmber, { emissiveIntensity: 1.7 });

  // PROP-001: Gravity Control Console
  const consoleGroup = new THREE.Group();
  consoleGroup.name = 'PROP-001_GravityConsole';
  consoleGroup.position.set(1.05, 0, 0.55);
  consoleGroup.rotation.y = -0.35;

  const base = new THREE.Mesh(new RoundedBoxGeometry(0.95, 0.92, 0.56, 4, 0.06), slateMat);
  base.position.set(0, 0.46, 0);
  base.castShadow = true;
  base.receiveShadow = true;
  consoleGroup.add(base);

  const deck = new THREE.Mesh(new RoundedBoxGeometry(1.08, 0.14, 0.68, 4, 0.04), metalMat);
  deck.position.set(0, 0.96, 0.03);
  deck.rotation.x = 0.26;
  deck.castShadow = true;
  consoleGroup.add(deck);

  // Glowing G-dial bezel + needle
  const dialRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.024, 12, 28), cyanMat);
  dialRing.position.set(-0.22, 1.07, 0.05);
  dialRing.rotation.x = -Math.PI / 2 + 0.26;
  consoleGroup.add(dialRing);

  const dialFace = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 24), slateMat);
  dialFace.position.set(-0.22, 1.06, 0.05);
  dialFace.rotation.x = 0.26;
  consoleGroup.add(dialFace);

  const dialNeedle = new THREE.Group();
  dialNeedle.position.set(-0.22, 1.085, 0.05);
  dialNeedle.rotation.x = 0.26;
  const needleBar = new THREE.Mesh(new RoundedBoxGeometry(0.026, 0.02, 0.13, 2, 0.008), coralMat);
  needleBar.position.set(0, 0, -0.05);
  dialNeedle.add(needleBar);
  consoleGroup.add(dialNeedle);

  // Big iconic pressable red button
  const buttonBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.05, 20), metalMat);
  buttonBezel.position.set(0.24, 1.03, 0.08);
  buttonBezel.rotation.x = 0.26;
  consoleGroup.add(buttonBezel);
  const redButton = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.115, 0.075, 20), coralMat);
  redButton.position.set(0.24, 1.07, 0.09);
  redButton.rotation.x = 0.26;
  consoleGroup.add(redButton);

  // Animated G-bars along front
  const gBars: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const bar = new THREE.Mesh(new RoundedBoxGeometry(0.085, 0.34, 0.04, 2, 0.015), cyanMat.clone());
    bar.position.set(-0.32 + i * 0.128, 0.50, 0.285);
    consoleGroup.add(bar);
    gBars.push(bar);
  }

  // PROP-002: Floating Holographic Telemetry Display
  const holoCanvas = document.createElement('canvas');
  holoCanvas.width = 640;
  holoCanvas.height = 380;
  const holoCtx = holoCanvas.getContext('2d')!;
  const holoTex = new THREE.CanvasTexture(holoCanvas);
  holoTex.colorSpace = THREE.SRGBColorSpace;

  const holoDisplayGroup = new THREE.Group();
  holoDisplayGroup.name = 'PROP-002_HoloDisplay';
  holoDisplayGroup.position.set(0, 2.62, -1.25);

  const holoPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(2.35, 1.38),
    new THREE.MeshBasicMaterial({ map: holoTex, transparent: true, opacity: 0.96, side: THREE.DoubleSide })
  );
  holoDisplayGroup.add(holoPanel);

  const frameBorder = new THREE.Mesh(
    new THREE.RingGeometry(0.99, 1.02, 4, 1),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  holoDisplayGroup.add(frameBorder);

  let lastHoloKey = '';
  const renderHoloCanvas = (
    gravityG: number,
    gravityLabel: string,
    timeSec: number,
    holoCustom?: EpisodeShot['holoCustom']
  ) => {
    const animBucket = Math.floor(timeSec * 6);
    const customKey = holoCustom ? JSON.stringify(holoCustom) : '';
    const key = `${gravityG}|${gravityLabel}|${animBucket}|${customKey}`;
    if (key === lastHoloKey) return;
    lastHoloKey = key;

    const ctx = holoCtx;
    ctx.clearRect(0, 0, 640, 380);
    const isDanger = holoCustom ? Boolean(holoCustom.danger) : gravityG >= 10;

    // Glass backing with rounded border (opaque enough to read cleanly over lab wall)
    ctx.fillStyle = isDanger ? 'rgba(34, 9, 24, 0.94)' : 'rgba(9, 18, 42, 0.94)';
    ctx.strokeStyle = isDanger ? '#FF4D6D' : '#00E5FF';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(10, 10, 620, 360, 24);
    ctx.fill();
    ctx.stroke();

    // Header bar
    ctx.fillStyle = isDanger ? '#FF4D6D' : '#00E5FF';
    ctx.font = '700 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(holoCustom?.title ?? 'QUANTA LABS  //  LIVE TELEMETRY', 36, 52, 525);

    // Big headline / G readout
    const headline = holoCustom?.headline ?? gravityLabel;
    const headlineFontSize = holoCustom && headline.length > 10 ? 52 : 68;
    ctx.fillStyle = isDanger ? '#FF9F1C' : '#00F5D4';
    ctx.font = `800 ${headlineFontSize}px system-ui, -apple-system, sans-serif`;
    ctx.fillText(headline, 36, 134, 568);

    // Divider line
    ctx.strokeStyle = 'rgba(244, 247, 251, 0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(36, 156);
    ctx.lineTo(604, 156);
    ctx.stroke();

    // Telemetry metrics grid
    const metrics = holoCustom
      ? holoCustom.metrics.slice(0, 4)
      : [
          { label: '70 KG HUMAN FEELS', value: formatWeight(gravityG), color: '#F4F7FB' },
          { label: 'MAX VERTICAL JUMP', value: formatJump(gravityG), color: '#00E5FF' },
          { label: 'HEART LOAD', value: gravityG >= 1e6 ? 'CRUSHED' : `${gravityG}x`, color: gravityG >= 5 ? '#FF4D6D' : '#00F5D4' },
          { label: 'STATUS', value: gravityG >= 100 ? 'EXTREME' : gravityG >= 5 ? 'DANGER' : 'NOMINAL', color: gravityG >= 5 ? '#FF9F1C' : '#00F5D4' }
        ];

    metrics.forEach((m, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 36 + col * 295;
      const y = 205 + row * 82;
      ctx.fillStyle = 'rgba(220, 227, 236, 0.72)';
      ctx.font = '600 18px system-ui, -apple-system, sans-serif';
      ctx.fillText(m.label, x, y, 275);
      ctx.fillStyle = m.color;
      ctx.font = '800 34px system-ui, -apple-system, sans-serif';
      ctx.fillText(m.value, x, y + 38, 275);
    });

    // Subtle live pulse dot
    const pulseAlpha = 0.5 + 0.5 * Math.sin(timeSec * 8);
    ctx.fillStyle = isDanger ? `rgba(255,46,99,${pulseAlpha})` : `rgba(0,245,212,${pulseAlpha})`;
    ctx.beginPath();
    ctx.arc(582, 44, 10, 0, Math.PI * 2);
    ctx.fill();

    holoTex.needsUpdate = true;
  };

  // PROP-003: Calibration Apple & Weight
  const appleGroup = new THREE.Group();
  appleGroup.name = 'PROP-003_CalibrationApple';
  appleGroup.position.set(-0.28, 0, 0.72);

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.14, 24), metalMat);
  pedestal.position.set(0, 0.07, 0);
  pedestal.receiveShadow = true;
  appleGroup.add(pedestal);

  const appleMesh = new THREE.Group();
  const appleBody = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 20), createVinylMaterial(PALETTE.signalCoral, { roughness: 0.28 }));
  appleBody.scale.set(1.05, 0.94, 1.05);
  appleBody.castShadow = true;
  appleMesh.add(appleBody);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.09, 8), createVinylMaterial('#5C3A21'));
  stem.position.set(0, 0.17, 0);
  stem.rotation.z = -0.2;
  appleMesh.add(stem);
  const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), createHoloMaterial(PALETTE.mintNeon, { emissiveIntensity: 0.9 }));
  leaf.scale.set(1.5, 0.3, 0.7);
  leaf.position.set(0.055, 0.19, 0);
  leaf.rotation.z = 0.4;
  appleMesh.add(leaf);
  appleMesh.position.set(0, 0.9, 0);
  appleGroup.add(appleMesh);

  // PROP-004: Spacetime Curvature Grid
  const spacetimeGroup = new THREE.Group();
  spacetimeGroup.name = 'PROP-004_SpacetimeGrid';
  spacetimeGroup.position.set(0, 0.22, -0.4);
  const gridGeo = new THREE.PlaneGeometry(8.5, 8.5, 34, 34);
  gridGeo.rotateX(-Math.PI / 2);
  const gridBasePos = Float32Array.from(gridGeo.attributes.position.array);
  const gridMesh = new THREE.Mesh(
    gridGeo,
    new THREE.MeshBasicMaterial({
      color: PALETTE.quantumCyan,
      wireframe: true,
      transparent: true,
      opacity: 0.65
    })
  );
  spacetimeGroup.add(gridMesh);

  const wellOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 24, 24),
    createHoloMaterial(PALETTE.solarAmber, { emissiveIntensity: 1.5 })
  );
  wellOrb.position.set(0, 0.1, 0);
  spacetimeGroup.add(wellOrb);

  // PROP-005: Neutron Star Pulsar Core
  const neutronStarGroup = new THREE.Group();
  neutronStarGroup.name = 'PROP-005_NeutronStar';
  neutronStarGroup.position.set(0, 2.35, -3.4);

  const starCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.75, 32, 32),
    createHoloMaterial('#E5FBFF', { emissiveIntensity: 2.6 })
  );
  neutronStarGroup.add(starCore);

  const starHalo = new THREE.Mesh(
    new THREE.SphereGeometry(1.05, 28, 28),
    createHoloMaterial(PALETTE.quantumCyan, {
      emissiveIntensity: 1.8,
      transparent: true,
      opacity: 0.28,
      side: THREE.BackSide,
      depthWrite: false
    })
  );
  neutronStarGroup.add(starHalo);

  const pulsarJets = new THREE.Group();
  for (const dir of [-1, 1]) {
    const jet = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 4.4, 20, 1, true),
      createHoloMaterial(PALETTE.quantumCyan, {
        emissiveIntensity: 2.2,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    jet.position.set(0, dir * 2.55, 0);
    if (dir === -1) jet.rotation.x = Math.PI;
    pulsarJets.add(jet);
  }
  const accretionRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.55, 0.08, 12, 48),
    createHoloMaterial(PALETTE.solarAmber, { emissiveIntensity: 1.9, transparent: true, opacity: 0.8 })
  );
  accretionRing.rotation.x = Math.PI / 2.2;
  pulsarJets.add(accretionRing);
  neutronStarGroup.add(pulsarJets);

  // PROP-006: Quantum Atom Model
  const quantumAtomGroup = new THREE.Group();
  quantumAtomGroup.name = 'PROP-006_QuantumAtom';
  quantumAtomGroup.position.set(0, 1.95, -0.8);

  const nucleus = new THREE.Group();
  const protonMat = createHoloMaterial(PALETTE.signalCoral, { emissiveIntensity: 1.6 });
  const neutronMat = createHoloMaterial(PALETTE.quantumCyan, { emissiveIntensity: 1.4 });
  const nucOffsets: Array<[number, number, number]> = [
    [0.10, 0.06, 0.05], [-0.10, -0.05, 0.06], [0.02, -0.10, -0.06],
    [-0.06, 0.10, -0.05], [0.0, 0.0, 0.11], [0.04, 0.02, -0.12]
  ];
  nucOffsets.forEach(([x, y, z], i) => {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), i % 2 === 0 ? protonMat : neutronMat);
    p.position.set(x, y, z);
    nucleus.add(p);
  });
  quantumAtomGroup.add(nucleus);

  const orbitGroups: THREE.Group[] = [];
  const orbitAngles: Array<[number, number]> = [
    [0.35, 0.2],
    [-0.9, 0.7],
    [1.15, -0.65]
  ];
  for (let i = 0; i < 3; i++) {
    const og = new THREE.Group();
    og.rotation.set(orbitAngles[i][0], orbitAngles[i][1], 0);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.08, 0.022, 10, 48),
      createHoloMaterial(i === 1 ? PALETTE.mintNeon : PALETTE.quantumCyan, { emissiveIntensity: 1.6 })
    );
    og.add(ring);
    const electron = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 16, 16),
      createHoloMaterial(PALETTE.solarAmber, { emissiveIntensity: 2.4 })
    );
    electron.position.set(1.08, 0, 0);
    og.add(electron);
    quantumAtomGroup.add(og);
    orbitGroups.push(og);
  }

  // Emergency Holo Shield (bridges Short cliffhanger into Long Act 1!)
  const holoShieldMesh = new THREE.Mesh(
    new THREE.SphereGeometry(2.3, 28, 20),
    createHoloMaterial(PALETTE.mintNeon, {
      emissiveIntensity: 1.3,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  holoShieldMesh.position.set(-0.1, 1.35, 0.2);
  holoShieldMesh.visible = false;

  // PROP-007: Quantum Shrink Ray (white / cobalt / mint beveled vinyl hero prop)
  const shrinkRayGroup = new THREE.Group();
  shrinkRayGroup.name = 'PROP-007_ShrinkRay';
  shrinkRayGroup.position.set(0.28, 1.05, 0.55);
  shrinkRayGroup.rotation.set(0.03, 0.35, -0.05);
  shrinkRayGroup.visible = false;

  const rayBodyMat = createVinylMaterial(PALETTE.alabaster, { roughness: 0.36 });
  const rayCobaltMat = createVinylMaterial(PALETTE.deepCobalt, { roughness: 0.4 });
  const rayCellMat = createHoloMaterial(PALETTE.mintNeon, { emissiveIntensity: 1.9 });
  const rayTriggerMat = createHoloMaterial(PALETTE.signalCoral, { emissiveIntensity: 1.8 });

  const rayChassis = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.22, 0.20, 4, 0.055), rayBodyMat);
  rayChassis.castShadow = true;
  shrinkRayGroup.add(rayChassis);

  const raySpine = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.085, 0.215, 4, 0.032), rayCobaltMat);
  raySpine.position.set(0.04, 0.095, 0);
  shrinkRayGroup.add(raySpine);

  const rayPowerCell = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.14, 8, 16), rayCellMat);
  rayPowerCell.rotation.z = Math.PI / 2;
  rayPowerCell.position.set(0.02, 0.145, 0);
  shrinkRayGroup.add(rayPowerCell);

  const rayRearCap = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.096, 0.07, 20), metalMat);
  rayRearCap.rotation.z = Math.PI / 2;
  rayRearCap.position.set(0.23, 0, 0);
  shrinkRayGroup.add(rayRearCap);

  const rayStatusDome = new THREE.Mesh(new THREE.SphereGeometry(0.046, 16, 16), amberMat);
  rayStatusDome.position.set(0.17, 0.125, 0);
  shrinkRayGroup.add(rayStatusDome);

  const rayGrip = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.19, 0.08, 3, 0.028), slateMat);
  rayGrip.position.set(0.13, -0.155, 0);
  rayGrip.rotation.z = -0.22;
  shrinkRayGroup.add(rayGrip);

  const rayTrigger = new THREE.Mesh(new RoundedBoxGeometry(0.048, 0.055, 0.095, 2, 0.015), rayTriggerMat);
  rayTrigger.position.set(0.06, -0.11, 0);
  shrinkRayGroup.add(rayTrigger);

  const rayBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.092, 0.25, 24), metalMat);
  rayBarrel.rotation.z = Math.PI / 2;
  rayBarrel.position.set(-0.31, 0, 0);
  shrinkRayGroup.add(rayBarrel);

  const rayMuzzleCollar = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.016, 10, 28), rayCobaltMat);
  rayMuzzleCollar.rotation.y = Math.PI / 2;
  rayMuzzleCollar.position.set(-0.425, 0, 0);
  shrinkRayGroup.add(rayMuzzleCollar);

  // 3 pulsing cyan accelerator torus rings along barrel
  const shrinkRings: THREE.Mesh[] = [];
  const ringConfigs: Array<{ x: number; r: number }> = [
    { x: -0.23, r: 0.118 },
    { x: -0.33, r: 0.098 },
    { x: -0.43, r: 0.080 }
  ];
  ringConfigs.forEach(({ x, r }) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.016, 12, 32),
      createHoloMaterial(PALETTE.quantumCyan, { emissiveIntensity: 2.0 })
    );
    ring.rotation.y = Math.PI / 2;
    ring.position.set(x, 0, 0);
    shrinkRayGroup.add(ring);
    shrinkRings.push(ring);
  });

  const rayMuzzleOrb = new THREE.Mesh(new THREE.SphereGeometry(0.044, 16, 16), rayCellMat);
  rayMuzzleOrb.position.set(-0.44, 0, 0);
  shrinkRayGroup.add(rayMuzzleOrb);

  // Layered translucent mint-cyan shrink beam cone shooting out left/forward (-X)
  const shrinkBeamOuterMat = createHoloMaterial(PALETTE.mintNeon, {
    emissiveIntensity: 1.8,
    transparent: true,
    opacity: 0.26,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const shrinkBeamOuter = new THREE.Mesh(new THREE.ConeGeometry(0.30, 1.32, 24, 1, true), shrinkBeamOuterMat);
  shrinkBeamOuter.rotation.z = -Math.PI / 2;
  shrinkBeamOuter.position.set(-1.10, 0, 0);
  shrinkRayGroup.add(shrinkBeamOuter);

  const shrinkBeamInnerMat = createHoloMaterial(PALETTE.quantumCyan, {
    emissiveIntensity: 2.1,
    transparent: true,
    opacity: 0.30,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const shrinkBeamInner = new THREE.Mesh(new THREE.ConeGeometry(0.13, 1.24, 18, 1, true), shrinkBeamInnerMat);
  shrinkBeamInner.rotation.z = -Math.PI / 2;
  shrinkBeamInner.position.set(-1.06, 0, 0);
  shrinkRayGroup.add(shrinkBeamInner);

  // PROP-008: Micro Scale Props (DNA Double Helix + Coral Red Blood Cell)
  const microScaleGroup = new THREE.Group();
  microScaleGroup.name = 'PROP-008_MicroScale';
  microScaleGroup.visible = false;

  // DNA Double Helix on left/back side of micro_realm
  const dnaGroup = new THREE.Group();
  dnaGroup.name = 'PROP-008_DNAHelix';
  dnaGroup.position.set(-1.95, 1.9, -1.65);
  dnaGroup.rotation.z = 0.22;
  const dnaInner = new THREE.Group();
  dnaGroup.add(dnaInner);

  const strandAMat = createHoloMaterial(PALETTE.quantumCyan, { emissiveIntensity: 1.55 });
  const strandBMat = createHoloMaterial(PALETTE.mintNeon, { emissiveIntensity: 1.55 });
  const rungMats = [cyanMat, coralMat, amberMat, rayCellMat];
  const upVec = new THREE.Vector3(0, 1, 0);
  const dnaSteps = 18;
  const dnaHeight = 2.55;
  const dnaRadius = 0.34;
  const dnaTwist = Math.PI * 2.5;
  const prevA = new THREE.Vector3();
  const prevB = new THREE.Vector3();
  const curA = new THREE.Vector3();
  const curB = new THREE.Vector3();
  const segDir = new THREE.Vector3();

  for (let i = 0; i < dnaSteps; i++) {
    const frac = i / (dnaSteps - 1);
    const y = (frac - 0.5) * dnaHeight;
    const angle = frac * dnaTwist;
    curA.set(Math.cos(angle) * dnaRadius, y, Math.sin(angle) * dnaRadius);
    curB.set(-Math.cos(angle) * dnaRadius, y, -Math.sin(angle) * dnaRadius);

    const nodeA = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 14), strandAMat);
    nodeA.position.copy(curA);
    dnaInner.add(nodeA);

    const nodeB = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 14), strandBMat);
    nodeB.position.copy(curB);
    dnaInner.add(nodeB);

    if (i > 0) {
      // Smooth backbone capsules between consecutive helix steps
      for (const [start, end, mat] of [
        [prevA, curA, strandAMat],
        [prevB, curB, strandBMat]
      ] as Array<[THREE.Vector3, THREE.Vector3, THREE.Material]>) {
        segDir.subVectors(end, start);
        const len = segDir.length();
        const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, len, 10), mat);
        seg.position.addVectors(start, end).multiplyScalar(0.5);
        seg.quaternion.setFromUnitVectors(upVec, segDir.normalize());
        dnaInner.add(seg);
      }
    }

    // Two-tone glowing base-pair rung connecting strand A to strand B
    const rungVec = new THREE.Vector3().subVectors(curB, curA);
    const halfLen = rungVec.length() * 0.5;
    const rungDir = rungVec.clone().normalize();
    const pairOffset = (i % 2) * 2;
    const halfA = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, halfLen, 10), rungMats[pairOffset]);
    halfA.position.copy(curA).addScaledVector(rungDir, halfLen * 0.5);
    halfA.quaternion.setFromUnitVectors(upVec, rungDir);
    dnaInner.add(halfA);

    const halfB = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, halfLen, 10), rungMats[pairOffset + 1]);
    halfB.position.copy(curA).addScaledVector(rungDir, halfLen * 1.5);
    halfB.quaternion.setFromUnitVectors(upVec, rungDir);
    dnaInner.add(halfB);

    prevA.copy(curA);
    prevB.copy(curB);
  }
  microScaleGroup.add(dnaGroup);

  // Translucent coral biconcave Red Blood Cell on right/back side of micro_realm
  const rbcGroup = new THREE.Group();
  rbcGroup.name = 'PROP-008_RedBloodCell';
  rbcGroup.position.set(1.95, 2.05, -1.75);
  rbcGroup.rotation.set(0.32, -0.45, 0.22);

  const rbcRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.52, 0.22, 24, 48),
    createHoloMaterial(PALETTE.signalCoral, {
      emissiveIntensity: 1.15,
      transparent: true,
      opacity: 0.66,
      depthWrite: false
    })
  );
  rbcRim.scale.set(1, 1, 0.76);
  rbcGroup.add(rbcRim);

  const rbcInnerDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 0.11, 32),
    createHoloMaterial(PALETTE.alertMagenta, {
      emissiveIntensity: 1.12,
      transparent: true,
      opacity: 0.46,
      depthWrite: false
    })
  );
  rbcInnerDisc.rotation.x = Math.PI / 2;
  rbcGroup.add(rbcInnerDisc);

  for (const side of [-1, 1]) {
    const dimpleRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.30, 0.042, 10, 32),
      createHoloMaterial(PALETTE.signalCoral, {
        emissiveIntensity: 1.35,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    dimpleRing.position.set(0, 0, side * 0.088);
    rbcGroup.add(dimpleRing);
  }
  microScaleGroup.add(rbcGroup);

  // Quantum Tunneling Potential Barrier Wall
  const tunnelBarrierMesh = new THREE.Group();
  tunnelBarrierMesh.name = 'PROP-TUNNEL_Barrier';
  tunnelBarrierMesh.position.set(0.35, 1.4, 0.15);
  tunnelBarrierMesh.visible = false;

  const barrierCanvas = document.createElement('canvas');
  barrierCanvas.width = 256;
  barrierCanvas.height = 256;
  const bCtx = barrierCanvas.getContext('2d')!;
  const bGrad = bCtx.createLinearGradient(0, 0, 256, 256);
  bGrad.addColorStop(0, PALETTE.quantumCyan);
  bGrad.addColorStop(0.5, PALETTE.nebulaViolet);
  bGrad.addColorStop(1, PALETTE.quantumCyan);
  bCtx.fillStyle = bGrad;
  bCtx.fillRect(0, 0, 256, 256);
  bCtx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  for (let y = 0; y < 256; y += 24) {
    bCtx.fillRect(0, y, 256, 4);
  }
  bCtx.strokeStyle = 'rgba(0, 229, 255, 0.32)';
  bCtx.lineWidth = 2;
  for (let x = 0; x < 256; x += 32) {
    bCtx.beginPath();
    bCtx.moveTo(x, 0);
    bCtx.lineTo(x, 256);
    bCtx.stroke();
  }
  const barrierTex = new THREE.CanvasTexture(barrierCanvas);
  barrierTex.wrapS = THREE.RepeatWrapping;
  barrierTex.wrapT = THREE.RepeatWrapping;
  barrierTex.colorSpace = THREE.SRGBColorSpace;

  const barrierSheetMat = new THREE.MeshBasicMaterial({
    map: barrierTex,
    color: '#FFFFFF',
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const barrierSheet = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.8), barrierSheetMat);
  tunnelBarrierMesh.add(barrierSheet);

  const barrierCyanStripMat = createHoloMaterial(PALETTE.quantumCyan, { emissiveIntensity: 1.65 });
  const barrierVioletStripMat = createHoloMaterial(PALETTE.nebulaViolet, { emissiveIntensity: 1.75 });

  for (const xSide of [-1, 1]) {
    const pylon = new THREE.Mesh(new RoundedBoxGeometry(0.11, 2.94, 0.12, 3, 0.03), metalMat);
    pylon.position.set(xSide * 1.34, 0, 0);
    tunnelBarrierMesh.add(pylon);

    const vStrip = new THREE.Mesh(new RoundedBoxGeometry(0.042, 2.74, 0.135, 2, 0.015), barrierCyanStripMat);
    vStrip.position.set(xSide * 1.34, 0, 0);
    tunnelBarrierMesh.add(vStrip);
  }
  for (const ySide of [-1, 1]) {
    const beam = new THREE.Mesh(new RoundedBoxGeometry(2.78, 0.10, 0.12, 3, 0.03), metalMat);
    beam.position.set(0, ySide * 1.44, 0);
    tunnelBarrierMesh.add(beam);

    const hStrip = new THREE.Mesh(new RoundedBoxGeometry(2.54, 0.04, 0.135, 2, 0.015), barrierVioletStripMat);
    hStrip.position.set(0, ySide * 1.44, 0);
    tunnelBarrierMesh.add(hStrip);
  }
  for (const xSide of [-1, 1]) {
    for (const ySide of [-1, 1]) {
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(0.088, 16, 16),
        ySide > 0 ? barrierCyanStripMat : barrierVioletStripMat
      );
      node.position.set(xSide * 1.34, ySide * 1.44, 0);
      tunnelBarrierMesh.add(node);
    }
  }

  const updateProps: StudioProps['updateProps'] = ({
    timeSec,
    gravityG,
    gravityLabel,
    showHoloDisplay,
    showSpacetimeGrid,
    showNeutronStar,
    showQuantumAtom,
    atomCollapse,
    showAppleTest,
    showHoloShield,
    showShrinkRayProp = false,
    showMicroScaleProp = false,
    showTunnelBarrier = false,
    holoCustom
  }) => {
    // Console dial needle tracks log10(g)
    const logVal = Math.min(1, Math.max(0, Math.log10(Math.max(1, gravityG)) / 11));
    dialNeedle.rotation.y = 1.2 - logVal * 2.4;
    gBars.forEach((bar, idx) => {
      const threshold = (idx + 1) / gBars.length;
      const lit = logVal >= threshold - 0.14 || (gravityG >= 10 && idx < 4) || (gravityG >= 2 && idx < 2);
      const mat = bar.material as THREE.MeshStandardMaterial;
      if (lit) {
        const col = idx >= 4 ? PALETTE.alertMagenta : idx >= 2 ? PALETTE.solarAmber : PALETTE.quantumCyan;
        mat.color.set(col);
        mat.emissive.set(col);
        mat.emissiveIntensity = 1.8 + Math.sin(timeSec * 8 + idx) * 0.3;
      } else {
        mat.color.set('#28344B');
        mat.emissive.set('#0B1026');
        mat.emissiveIntensity = 0.2;
      }
    });

    // Holo display
    holoDisplayGroup.visible = showHoloDisplay;
    if (showHoloDisplay) {
      holoDisplayGroup.position.y = 2.62 + Math.sin(timeSec * 1.9) * 0.04;
      renderHoloCanvas(gravityG, gravityLabel, timeSec, holoCustom);
    }

    // Calibration apple drop/squash physics
    appleGroup.visible = showAppleTest;
    if (showAppleTest) {
      const speed = Math.min(4.8, 1.4 + Math.sqrt(Math.max(1, gravityG)) * 0.65);
      const phase = (timeSec * speed) % 2.0;
      let y = 0.30;
      let squash = 1;
      if (phase < 1.0) {
        // Free-fall parabola
        y = 1.15 - phase * phase * 0.86;
      } else {
        // Impact bounce scaled inversely by G
        const bounceAmp = Math.max(0.06, 0.45 / Math.pow(Math.max(1, gravityG), 0.38));
        const bp = phase - 1.0;
        y = 0.29 + Math.sin(bp * Math.PI) * bounceAmp;
        if (bp < 0.22) {
          squash = 1 - Math.sin((bp / 0.22) * Math.PI) * Math.min(0.45, 0.12 + logVal * 0.4);
        }
      }
      appleMesh.position.y = y;
      appleMesh.scale.set(1 / Math.sqrt(squash), squash, 1 / Math.sqrt(squash));
    }

    // Spacetime curvature grid deformation
    spacetimeGroup.visible = showSpacetimeGrid;
    if (showSpacetimeGrid) {
      const pos = gridGeo.attributes.position;
      const depth = Math.min(2.6, 0.28 + Math.log10(Math.max(1, gravityG)) * 0.42);
      for (let i = 0; i < pos.count; i++) {
        const x = gridBasePos[i * 3];
        const z = gridBasePos[i * 3 + 2];
        const dist = Math.sqrt(x * x + z * z) + 0.55;
        const wave = Math.sin(dist * 1.8 - timeSec * 2.2) * 0.04;
        const dip = -depth / (dist * 0.68) + wave;
        pos.setY(i, dip);
      }
      pos.needsUpdate = true;
      const orbColor =
        gravityG >= 1e6 ? '#E5FBFF' : gravityG >= 28 ? PALETTE.solarAmber : gravityG >= 2.5 ? '#E09F5A' : '#3B82F6';
      (wellOrb.material as THREE.MeshStandardMaterial).color.set(orbColor);
      (wellOrb.material as THREE.MeshStandardMaterial).emissive.set(orbColor);
      wellOrb.position.y = 0.18 - depth * 0.42;
      wellOrb.rotation.y = timeSec * 0.8;
    }

    // Neutron star pulsar spin
    neutronStarGroup.visible = showNeutronStar;
    if (showNeutronStar) {
      pulsarJets.rotation.z = 0.42;
      pulsarJets.rotation.y = timeSec * 2.6;
      accretionRing.rotation.z = timeSec * 1.5;
      starHalo.scale.setScalar(1 + Math.sin(timeSec * 6) * 0.05);
    }

    // Quantum atom orbital spin & degeneracy collapse!
    quantumAtomGroup.visible = showQuantumAtom;
    if (showQuantumAtom) {
      const shellScale = 1 - Math.min(0.84, Math.max(0, atomCollapse) * 0.84);
      orbitGroups.forEach((og, i) => {
        og.scale.setScalar(shellScale);
        og.rotation.z = timeSec * (1.8 + i * 0.7) * (1 + atomCollapse * 3.0);
        og.rotation.y = orbitAngles[i][1] + timeSec * 0.35;
      });
      nucleus.rotation.y = timeSec * 1.1;
      nucleus.rotation.x = timeSec * 0.7;
    }

    // Emergency Holo-Shield
    holoShieldMesh.visible = showHoloShield;
    if (showHoloShield) {
      const s = 1 + Math.sin(timeSec * 6) * 0.03;
      holoShieldMesh.scale.setScalar(s);
    }

    // PROP-007: Quantum Shrink Ray accelerator pulses & beam flicker
    shrinkRayGroup.visible = Boolean(showShrinkRayProp);
    if (showShrinkRayProp) {
      shrinkRayGroup.position.y = 1.05 + Math.sin(timeSec * 3.1) * 0.025;
      shrinkRayGroup.rotation.set(
        0.03 + Math.sin(timeSec * 2.1) * 0.02,
        0.35,
        -0.05 + Math.sin(timeSec * 1.7) * 0.02
      );
      shrinkRings.forEach((ring, i) => {
        const wave = 0.5 + 0.5 * Math.sin(timeSec * 9.5 - i * 1.35);
        const rMat = ring.material as THREE.MeshStandardMaterial;
        rMat.emissiveIntensity = 1.45 + wave * 1.45;
        ring.scale.setScalar(1 + wave * 0.08);
      });
      rayCellMat.emissiveIntensity = 1.65 + Math.sin(timeSec * 7.2) * 0.45;
      rayTriggerMat.emissiveIntensity = Math.sin(timeSec * 11) > 0 ? 2.4 : 1.15;
      const flicker = 0.85 + 0.15 * Math.sin(timeSec * 27.0) * Math.cos(timeSec * 13.0);
      const beamRadiusScale = 0.92 + 0.12 * Math.sin(timeSec * 16.0);
      shrinkBeamOuterMat.opacity = 0.24 * flicker;
      shrinkBeamInnerMat.opacity = 0.30 * flicker;
      shrinkBeamOuter.scale.set(beamRadiusScale, 1, beamRadiusScale);
      shrinkBeamInner.scale.set(beamRadiusScale, 1, beamRadiusScale);
    }

    // PROP-008: DNA Double Helix & Red Blood Cell scale visuals
    microScaleGroup.visible = Boolean(showMicroScaleProp);
    if (showMicroScaleProp) {
      dnaGroup.position.y = 1.9 + Math.sin(timeSec * 1.3) * 0.14;
      dnaInner.rotation.y = timeSec * 0.72;
      rbcGroup.position.y = 2.05 + Math.sin(timeSec * 1.15 + 1.4) * 0.16;
      rbcGroup.rotation.set(0.32 + Math.sin(timeSec * 0.6) * 0.18, timeSec * 0.55, 0.22);
    }

    // Quantum Tunneling Barrier shimmer
    tunnelBarrierMesh.visible = Boolean(showTunnelBarrier);
    if (showTunnelBarrier) {
      barrierTex.offset.y = (timeSec * 0.26) % 1;
      barrierSheetMat.opacity = 0.26 + Math.sin(timeSec * 5.0) * 0.03;
      const framePulse = 1.55 + Math.sin(timeSec * 4.5) * 0.3;
      barrierCyanStripMat.emissiveIntensity = framePulse;
      barrierVioletStripMat.emissiveIntensity = framePulse + 0.1;
    }
  };

  return {
    consoleGroup,
    holoDisplayGroup,
    appleGroup,
    spacetimeGroup,
    neutronStarGroup,
    quantumAtomGroup,
    holoShieldMesh,
    shrinkRayGroup,
    microScaleGroup,
    tunnelBarrierMesh,
    updateProps
  };
}

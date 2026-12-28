import type {
  AssetLibrary,
  AuditCheck,
  CharacterRegistry,
  EpisodeDefinition,
  StyleGuide
} from './types.ts';

const SEMVER_RE = /^\d+\.\d+\.\d+$/;
const HEX_RE = /^#[0-9A-Fa-f]{6}$/;

export function evaluateCreativeDirection(
  styleGuide: StyleGuide,
  characterRegistry: CharacterRegistry,
  assetLibrary: AssetLibrary,
  episodes: EpisodeDefinition[]
): AuditCheck[] {
  const checks: AuditCheck[] = [];

  // 1. Brand identity & palette integrity
  const paletteEntries = Object.entries(styleGuide.officialPalette);
  const badHex = paletteEntries.filter(([, hex]) => !HEX_RE.test(hex));
  checks.push({
    id: 'BRAND-PALETTE',
    category: 'brand_identity',
    name: 'Official color palette hex integrity',
    passed: paletteEntries.length >= 10 && badHex.length === 0,
    severity: 'critical',
    details:
      badHex.length === 0
        ? `${paletteEntries.length} official brand color tokens verified.`
        : `Invalid hex tokens: ${badHex.map(([k]) => k).join(', ')}`
  });

  checks.push({
    id: 'BRAND-STYLE-APPROVED',
    category: 'brand_identity',
    name: 'Visual signature approved by MASTER SUPREME',
    passed:
      styleGuide.studio.masterSupremeStatus === 'APPROVED' &&
      styleGuide.visualSignature.styleName.length > 0 &&
      styleGuide.visualSignature.forbiddenPatterns.includes('raw_roblox_r6'),
    severity: 'critical',
    details: `Style '${styleGuide.visualSignature.styleName}' status=${styleGuide.studio.masterSupremeStatus}`
  });

  // 2. Character standards & originality
  const allowedPalette = new Set(Object.values(styleGuide.officialPalette).map((c) => c.toUpperCase()));
  const seenSilhouettes = new Set<string>();
  const forbiddenSet = new Set(styleGuide.visualSignature.forbiddenPatterns.map((p) => p.toLowerCase()));

  for (const ch of characterRegistry.characters) {
    const isForbiddenStyle = forbiddenSet.has(ch.geometryStyle.toLowerCase());
    const hasBevel = !styleGuide.characterStandards.mandatoryBeveledEdges || ch.bodyProportions.beveledEdges;
    const ratio = ch.bodyProportions.headToBodyRatio;
    const ratioOk =
      ch.characterClass === 'drone' && styleGuide.characterStandards.droneClassExemptFromRatio
        ? true
        : ratio >= styleGuide.characterStandards.humanoidHeadToBodyRatio.min &&
          ratio <= styleGuide.characterStandards.humanoidHeadToBodyRatio.max;

    const capsOk = styleGuide.characterStandards.mandatoryFacialCapabilities.every((cap) =>
      ch.faceDesign.capabilities.includes(cap)
    );
    const paletteOk = ch.colorPalette.every((hex) => allowedPalette.has(hex.toUpperCase()));
    const uniqueMarker =
      ch.silhouetteMarker.trim().length > 10 && !seenSilhouettes.has(ch.silhouetteMarker.toLowerCase());
    seenSilhouettes.add(ch.silhouetteMarker.toLowerCase());

    checks.push({
      id: `CHAR-STD-${ch.id}`,
      category: 'characters',
      name: `Character ${ch.id} (${ch.name}) style & proportion compliance`,
      passed:
        !isForbiddenStyle &&
        hasBevel &&
        ratioOk &&
        capsOk &&
        paletteOk &&
        uniqueMarker &&
        ch.approvalStatus === 'approved',
      severity: 'critical',
      details: `style=${ch.geometryStyle}, bevel=${hasBevel}, ratio=${ratio}, caps=${capsOk}, palette=${paletteOk}, unique=${uniqueMarker}, status=${ch.approvalStatus}`
    });

    if (isForbiddenStyle) {
      checks.push({
        id: `ORIG-${ch.id}`,
        category: 'originality',
        name: `Anti-imitation check for ${ch.id}`,
        passed: false,
        severity: 'critical',
        details: `Forbidden pattern '${ch.geometryStyle}' detected on character ${ch.name}.`
      });
    }
  }

  // 3. Material & lighting standards
  const requiredMatClasses = ['vinyl_body', 'anodized_metal', 'holo_emissive', 'lab_surface'];
  const matsOk = requiredMatClasses.every((key) => {
    const m = styleGuide.materialStandards[key];
    if (!m) return false;
    const r = m.defaultRoughness ?? m.roughness.min;
    const mt = m.defaultMetalness ?? m.metalness.min;
    return r >= m.roughness.min && r <= m.roughness.max && mt >= m.metalness.min && mt <= m.metalness.max;
  });
  checks.push({
    id: 'MAT-STANDARDS',
    category: 'materials_lighting',
    name: 'Material roughness/metalness bounds compliance',
    passed: matsOk,
    severity: 'critical',
    details: matsOk
      ? 'All 4 material presets fall within approved Bevel-Vinyl tolerances.'
      : 'One or more material presets violate style guide bounds.'
  });

  const lightOk =
    styleGuide.lightingStandards.requiredLights.includes('key') &&
    styleGuide.lightingStandards.requiredLights.includes('fill') &&
    styleGuide.lightingStandards.requiredLights.includes('rim') &&
    styleGuide.lightingStandards.toneMapping === 'ACESFilmicToneMapping' &&
    styleGuide.lightingStandards.shadowsEnabled;
  checks.push({
    id: 'LIGHT-STANDARDS',
    category: 'materials_lighting',
    name: '3-point + rim lighting and ACES tone mapping enforcement',
    passed: lightOk,
    severity: 'critical',
    details: `lights=[${styleGuide.lightingStandards.requiredLights.join(', ')}], toneMapping=${styleGuide.lightingStandards.toneMapping}`
  });

  // 4. Asset library governance & version lock
  const seenIds = new Set<string>();
  const duplicateIds: string[] = [];
  const badVersions: string[] = [];
  const unapprovedAssets: string[] = [];
  const forbiddenAssets: string[] = [];

  for (const asset of assetLibrary.assets) {
    if (seenIds.has(asset.id)) duplicateIds.push(asset.id);
    seenIds.add(asset.id);

    if (!SEMVER_RE.test(asset.version)) badVersions.push(`${asset.id}@${asset.version}`);
    if (asset.approvalStatus !== 'approved' || asset.approvedBy !== 'MASTER_SUPREME') {
      unapprovedAssets.push(`${asset.id} (${asset.approvalStatus})`);
    }
    const textBlob = `${asset.name} ${asset.description} ${asset.specHash}`.toLowerCase();
    for (const pat of styleGuide.visualSignature.forbiddenPatterns) {
      if (textBlob.includes(pat.toLowerCase())) {
        forbiddenAssets.push(`${asset.id} (${pat})`);
      }
    }
  }

  checks.push({
    id: 'ASSET-UNIQUE-SEMVER',
    category: 'asset_library',
    name: 'Unique asset IDs and valid semver version locks',
    passed: duplicateIds.length === 0 && badVersions.length === 0,
    severity: 'critical',
    details:
      duplicateIds.length === 0 && badVersions.length === 0
        ? `${assetLibrary.assets.length} unique versioned assets verified.`
        : `duplicates=[${duplicateIds.join(', ')}], badVersions=[${badVersions.join(', ')}]`
  });

  checks.push({
    id: 'ASSET-APPROVALS',
    category: 'asset_library',
    name: 'All catalog assets approved by MASTER SUPREME',
    passed: unapprovedAssets.length === 0,
    severity: 'critical',
    details:
      unapprovedAssets.length === 0
        ? `${assetLibrary.assets.length}/${assetLibrary.assets.length} assets approved.`
        : `Unapproved: ${unapprovedAssets.join(', ')}`
  });

  checks.push({
    id: 'ORIG-ASSET-SCAN',
    category: 'originality',
    name: 'Asset catalog free of forbidden imitation patterns',
    passed: forbiddenAssets.length === 0,
    severity: 'critical',
    details:
      forbiddenAssets.length === 0
        ? 'Zero forbidden Roblox-clone or third-party patterns detected.'
        : `Violations: ${forbiddenAssets.join(', ')}`
  });

  // 5. Episode asset references, pacing, funnel CTA, and science accuracy
  const assetMap = new Map(assetLibrary.assets.map((a) => [a.id, a]));

  for (const ep of episodes) {
    const missingRefs = ep.referencedAssets.filter((id) => {
      const a = assetMap.get(id);
      return !a || a.approvalStatus !== 'approved';
    });
    checks.push({
      id: `EP-ASSETS-${ep.id}`,
      category: 'asset_library',
      name: `${ep.id} references only approved permanent assets`,
      passed: missingRefs.length === 0,
      severity: 'critical',
      details:
        missingRefs.length === 0
          ? `All ${ep.referencedAssets.length} referenced assets verified & approved.`
          : `Invalid/unapproved refs: ${missingRefs.join(', ')}`
    });

    const maxShot = styleGuide.cinematicStandards.maxStaticShotSec[ep.format];
    const pacingViolations = ep.shots.filter((s) => s.targetDurationSec > maxShot);
    const missingPurpose = ep.shots.filter((s) => !s.purpose || s.purpose.trim().length < 5);

    checks.push({
      id: `EP-PACING-${ep.id}`,
      category: 'episode_pacing',
      name: `${ep.id} cinematic pacing (<= ${maxShot}s/shot) & shot purpose`,
      passed: pacingViolations.length === 0 && missingPurpose.length === 0,
      severity: 'critical',
      details:
        pacingViolations.length === 0 && missingPurpose.length === 0
          ? `${ep.shots.length} shots comply with ${ep.format} pacing & purpose standards.`
          : `tooLong=[${pacingViolations.map((s) => `${s.id}:${s.targetDurationSec}s`).join(', ')}], noPurpose=[${missingPurpose.map((s) => s.id).join(', ')}]`
    });

    if (ep.format === '9x16') {
      const firstShot = ep.shots[0];
      const hookOk =
        Boolean(firstShot?.isHook) &&
        firstShot.targetDurationSec <= styleGuide.cinematicStandards.shortsHookDeadlineSec + 0.5;
      const ctaOk = ep.shots.some((s) => s.isRelatedVideoCta) && Boolean(ep.relatedVideoId);
      checks.push({
        id: `EP-FUNNEL-${ep.id}`,
        category: 'episode_pacing',
        name: `${ep.id} Shorts hook & Related Video funnel CTA`,
        passed: hookOk && ctaOk,
        severity: 'critical',
        details: `hookOk=${hookOk} (${firstShot?.targetDurationSec ?? 0}s), ctaOk=${ctaOk}, related=${ep.relatedVideoId ?? 'none'}`
      });
    }

    const titleWords = ep.thumbnailTitle.trim().split(/\s+/).filter(Boolean).length;
    checks.push({
      id: `EP-THUMB-${ep.id}`,
      category: 'brand_identity',
      name: `${ep.id} thumbnail title word limit (<= ${styleGuide.typographyAndThumbnails.thumbnailRules.maxTitleWords})`,
      passed: titleWords > 0 && titleWords <= styleGuide.typographyAndThumbnails.thumbnailRules.maxTitleWords,
      severity: 'critical',
      details: `thumbnailTitle="${ep.thumbnailTitle}" (${titleWords} words)`
    });

    const scienceOk =
      ep.scientificFacts.length > 0 &&
      ep.scientificFacts.every(
        (f) => f.claim.trim().length > 5 && f.formula.trim().length > 0 && f.verificationNote.trim().length > 5
      );
    checks.push({
      id: `EP-SCIENCE-${ep.id}`,
      category: 'science_accuracy',
      name: `${ep.id} scientific accuracy ledger & formulas`,
      passed: scienceOk,
      severity: 'critical',
      details: scienceOk
        ? `${ep.scientificFacts.length} verified physics facts logged with formulas.`
        : 'Missing or incomplete scientific fact verification notes.'
    });
  }

  return checks;
}

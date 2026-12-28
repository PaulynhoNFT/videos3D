import { evaluateCreativeDirection } from './consistency-engine.ts';
import type {
  AssetLibrary,
  CharacterRegistry,
  EpisodeDefinition,
  GovernanceReport,
  StyleGuide
} from './types.ts';

export function runMasterSupremeReview(
  styleGuide: StyleGuide,
  characterRegistry: CharacterRegistry,
  assetLibrary: AssetLibrary,
  episodes: EpisodeDefinition[]
): GovernanceReport {
  const checks = evaluateCreativeDirection(styleGuide, characterRegistry, assetLibrary, episodes);
  const criticalFailures = checks.filter((c) => !c.passed && c.severity === 'critical');
  const passedChecks = checks.filter((c) => c.passed).length;
  const totalChecks = checks.length;
  const score = totalChecks === 0 ? 0 : Math.round((passedChecks / totalChecks) * 100);

  const rejections = criticalFailures.map((c) => `[${c.id}] ${c.name}: ${c.details}`);
  const approvedAssets = assetLibrary.assets.filter((a) => a.approvalStatus === 'approved').length;
  const reusableEnvironments = assetLibrary.assets.filter((a) => a.category === 'environment').length;

  return {
    timestamp: new Date().toISOString(),
    studio: styleGuide.studio.name,
    authority: 'MASTER_SUPREME',
    status: criticalFailures.length === 0 ? 'APPROVED' : 'REJECTED',
    score,
    totalChecks,
    passedChecks,
    checks,
    rejections,
    reuseMetrics: {
      totalAssets: assetLibrary.assets.length,
      approvedAssets,
      permanentCharacters: characterRegistry.characters.length,
      reusableEnvironments
    }
  };
}

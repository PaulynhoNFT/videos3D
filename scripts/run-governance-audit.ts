import fs from 'node:fs';
import path from 'node:path';
import styleGuideJson from '../brand/style-guide.json' with { type: 'json' };
import charactersJson from '../brand/characters.json' with { type: 'json' };
import assetLibraryJson from '../registry/asset-library.json' with { type: 'json' };
import { ALL_EPISODES } from '../src/episodes/index.ts';
import { runMasterSupremeReview } from '../src/governance/master-supreme.ts';
import type { AssetLibrary, CharacterRegistry, StyleGuide } from '../src/governance/types.ts';

const report = runMasterSupremeReview(
  styleGuideJson as unknown as StyleGuide,
  charactersJson as unknown as CharacterRegistry,
  assetLibraryJson as unknown as AssetLibrary,
  ALL_EPISODES
);

const outPath = path.resolve('registry/last-audit-report.json');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(report, null, 2));

console.log('======================================================');
console.log(`  QUANTA LABS — CREATIVE DIRECTOR & MASTER SUPREME`);
console.log('======================================================');
for (const c of report.checks) {
  const icon = c.passed ? 'PASS' : 'FAIL';
  console.log(`  [${icon}] ${c.id.padEnd(24)} ${c.name}`);
  if (!c.passed) {
    console.log(`         -> ${c.details}`);
  }
}
console.log('------------------------------------------------------');
console.log(
  `  Score: ${report.score}% (${report.passedChecks}/${report.totalChecks} checks) | Assets: ${report.reuseMetrics.approvedAssets}/${report.reuseMetrics.totalAssets} approved`
);
console.log(`  MASTER SUPREME DECISION: ${report.status}`);
console.log(`  Report saved: ${outPath}`);
console.log('======================================================');

if (report.status !== 'APPROVED') {
  console.error('\nREJECTIONS:');
  for (const r of report.rejections) console.error(`  - ${r}`);
  process.exit(1);
}

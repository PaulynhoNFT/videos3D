import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import styleGuideJson from '../brand/style-guide.json' with { type: 'json' };
import charactersJson from '../brand/characters.json' with { type: 'json' };
import assetLibraryJson from '../registry/asset-library.json' with { type: 'json' };
import { EP001_SHORT } from '../src/episodes/ep001-data.ts';
import { ALL_EPISODES } from '../src/episodes/index.ts';
import { runMasterSupremeReview } from '../src/governance/master-supreme.ts';
import type { AssetLibrary, CharacterRegistry, EpisodeAudioManifest, StyleGuide } from '../src/governance/types.ts';

const styleGuide = styleGuideJson as unknown as StyleGuide;
const characters = charactersJson as unknown as CharacterRegistry;
const assetLibrary = assetLibraryJson as unknown as AssetLibrary;

console.log('[test] Running Quanta Labs studio verification suite...');

// 1. Positive governance test
const passReport = runMasterSupremeReview(styleGuide, characters, assetLibrary, ALL_EPISODES);
assert.equal(passReport.status, 'APPROVED', `Expected APPROVED, got REJECTED: ${passReport.rejections.join('; ')}`);
assert.equal(passReport.score, 100, `Expected 100% score, got ${passReport.score}%`);
console.log(`  [PASS] Valid studio registry & all ${ALL_EPISODES.length} episodes APPROVED (100%)`);

// 2. Negative governance test: inject Roblox R6 clone character -> MUST BE REJECTED
const badChars: CharacterRegistry = structuredClone(characters);
badChars.characters.push({
  ...badChars.characters[1],
  id: 'CHAR-999',
  name: 'Generic Block Clone',
  geometryStyle: 'raw_roblox_r6',
  silhouetteMarker: 'sharp cube',
  approvalStatus: 'draft'
});
const cloneReport = runMasterSupremeReview(styleGuide, badChars, assetLibrary, ALL_EPISODES);
assert.equal(cloneReport.status, 'REJECTED', 'MASTER SUPREME must reject raw_roblox_r6 / unapproved characters');
assert.ok(cloneReport.rejections.some((r) => r.includes('ORIG-CHAR-999')), 'Expected anti-imitation ORIG-CHAR-999 rejection');
console.log('  [PASS] Negative test: raw_roblox_r6 clone actively REJECTED by MASTER SUPREME');

// 3. Negative governance test: inject static pacing violation -> MUST BE REJECTED
const badEp = structuredClone(EP001_SHORT);
badEp.shots[2].targetDurationSec = 12.0;
const pacingReport = runMasterSupremeReview(styleGuide, characters, assetLibrary, [badEp]);
assert.equal(pacingReport.status, 'REJECTED', 'MASTER SUPREME must reject static shots exceeding pacing limit');
assert.ok(pacingReport.rejections.some((r) => r.includes('EP-PACING-EP-001-SHORT')));
console.log('  [PASS] Negative test: slow static shot actively REJECTED by MASTER SUPREME');

// 4. Negative governance test: unapproved asset in library -> MUST BE REJECTED
const badLib: AssetLibrary = structuredClone(assetLibrary);
badLib.assets[0].approvalStatus = 'pending';
const libReport = runMasterSupremeReview(styleGuide, characters, badLib, ALL_EPISODES);
assert.equal(libReport.status, 'REJECTED', 'MASTER SUPREME must reject unapproved catalog assets');
console.log('  [PASS] Negative test: unapproved asset actively REJECTED by MASTER SUPREME');

// 5. Verify generated audio manifests if present (ep001 and/or ep002)
const manifestFiles = [
  { prefix: 'ep001', filePath: path.resolve('src/episodes/ep001-audio-manifest.json') },
  { prefix: 'ep002', filePath: path.resolve('src/episodes/ep002-audio-manifest.json') }
];
const mergedManifest: Record<string, EpisodeAudioManifest> = {};
const presentPrefixes: string[] = [];
for (const mf of manifestFiles) {
  if (fs.existsSync(mf.filePath)) {
    Object.assign(mergedManifest, JSON.parse(fs.readFileSync(mf.filePath, 'utf-8')) as Record<string, EpisodeAudioManifest>);
    presentPrefixes.push(mf.prefix);
  }
}

if (presentPrefixes.length > 0) {
  const episodesToCheck = ALL_EPISODES.filter((ep) => presentPrefixes.includes(ep.slug.split('-')[0]));
  for (const ep of episodesToCheck) {
    const entry = mergedManifest[ep.slug];
    assert.ok(entry, `Missing manifest entry for ${ep.slug}`);
    assert.ok(entry.totalDuration > 15, `Expected duration > 15s for ${ep.slug}, got ${entry.totalDuration}`);
    assert.equal(entry.lines.length, ep.lines.length, `Line count mismatch for ${ep.slug}`);
    assert.ok(entry.lines.every((l) => l.words.length > 0), `Missing word timestamps in ${ep.slug}`);
    const wavPath = path.resolve('public', entry.audioFile.replace(/^\//, ''));
    assert.ok(fs.existsSync(wavPath), `Missing audio WAV file ${wavPath}`);
    console.log(`  [PASS] Audio manifest ${ep.slug}: ${entry.totalDuration.toFixed(2)}s (${entry.ttsMode}, ${entry.lines.length} lines)`);
  }
  const missingPrefixes = manifestFiles.filter((mf) => !presentPrefixes.includes(mf.prefix)).map((mf) => mf.prefix);
  if (missingPrefixes.length > 0) {
    console.log(`  [INFO] Skipping not-yet-generated audio manifest(s): ${missingPrefixes.join(', ')}`);
  }
} else {
  console.log('  [INFO] Audio manifests not yet generated (skipping audio checks).');
}

console.log('[test] ALL VERIFICATION CHECKS PASSED.');

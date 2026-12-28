import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

const CHROME_PATH = '/usr/bin/google-chrome';
const ROOT = path.resolve('.');
const PREVIEWS_DIR = path.join(ROOT, 'previews');
const OUTPUT_DIR = path.join(ROOT, 'output');

async function main() {
  fs.mkdirSync(PREVIEWS_DIR, { recursive: true });
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const server = await preview({
    root: ROOT,
    preview: { port: 0, host: '127.0.0.1' }
  });
  const addr = server.httpServer.address();
  const port = typeof addr === 'object' && addr ? addr.port : 4173;
  const baseUrl = `http://127.0.0.1:${port}/?render=1`;

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-webgl',
      '--enable-unsafe-swiftshader',
      '--ignore-gpu-blocklist'
    ]
  });

  try {
    const context = await browser.newContext({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    page.on('console', (m) => {
      if (m.type() === 'error') console.error('[browser error]', m.text());
    });
    page.on('pageerror', (err) => console.error('[page error]', err.message));

    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => Boolean(window.__STUDIO__?.isReady));

    const info = await page.evaluate(() => window.__STUDIO__!.getActiveInfo());
    if (!info.webglOk) {
      throw new Error('WebGL failed to initialize in headless Chrome.');
    }

    const previewAssets = ['CHAR-001', 'CHAR-002', 'CHAR-003', 'ENV-001', 'ENV-002', 'ENV-003'];
    for (const id of previewAssets) {
      await page.evaluate((assetId) => {
        window.__STUDIO__!.loadPreview(assetId);
      }, id);
      await page.waitForTimeout(120);
      const outFile = path.join(PREVIEWS_DIR, `${id}.png`);
      await page.screenshot({ path: outFile, type: 'png' });
      console.log(`[previews] Saved ${outFile}`);
    }

    // YouTube Thumbnails
    const thumbs: Array<{ slug: string; width: number; height: number; out: string }> = [
      { slug: 'ep001-short', width: 1080, height: 1920, out: path.join(OUTPUT_DIR, 'ep001-short-thumb.png') },
      { slug: 'ep001-long', width: 1280, height: 720, out: path.join(OUTPUT_DIR, 'ep001-long-thumb.png') },
      { slug: 'ep002-short', width: 1080, height: 1920, out: path.join(OUTPUT_DIR, 'ep002-short-thumb.png') },
      { slug: 'ep002-long', width: 1280, height: 720, out: path.join(OUTPUT_DIR, 'ep002-long-thumb.png') }
    ];

    for (const th of thumbs) {
      await page.setViewportSize({ width: th.width, height: th.height });
      await page.evaluate((slug) => {
        window.dispatchEvent(new Event('resize'));
        window.__STUDIO__!.loadThumbnail(slug);
      }, th.slug);
      await page.waitForTimeout(140);
      await page.screenshot({ path: th.out, type: 'png' });
      console.log(`[previews] Saved thumbnail ${th.out} (${th.width}x${th.height})`);
    }
  } finally {
    await browser.close();
    server.httpServer.close();
  }
}

main().catch((err) => {
  console.error('[previews] FAILED:', err);
  process.exit(1);
});

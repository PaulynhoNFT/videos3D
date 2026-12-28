import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium, type Browser } from 'playwright-core';
import { preview } from 'vite';
import styleGuideJson from '../brand/style-guide.json' with { type: 'json' };
import charactersJson from '../brand/characters.json' with { type: 'json' };
import assetLibraryJson from '../registry/asset-library.json' with { type: 'json' };
import { ALL_EPISODES } from '../src/episodes/index.ts';
import { runMasterSupremeReview } from '../src/governance/master-supreme.ts';
import type { AssetLibrary, CharacterRegistry, StyleGuide, VideoFormat } from '../src/governance/types.ts';

const CHROME_PATH = '/usr/bin/google-chrome';
const ROOT = path.resolve('.');
const OUTPUT_DIR = path.join(ROOT, 'output');
const TMP_DIR = path.join(OUTPUT_DIR, 'tmp');

function getArg(name: string, fallback?: string): string | undefined {
  const idx = process.argv.indexOf(`--${name}`);
  return idx !== -1 ? process.argv[idx + 1] : fallback;
}

function runFfmpeg(args: string[]): Promise<void> {
  return new Promise((resolve, reject) => {
    const proc = spawn('ffmpeg', args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let errText = '';
    proc.stderr?.on('data', (c) => {
      errText += c.toString();
    });
    proc.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited with code ${code}:\n${errText.slice(-800)}`));
    });
  });
}

async function createRenderPage(
  browser: Browser,
  url: string,
  captureW: number,
  captureH: number
) {
  const context = await browser.newContext({
    viewport: { width: captureW, height: captureH },
    deviceScaleFactor: 1
  });
  const page = await context.newPage();
  page.on('pageerror', (err) => console.error('[page error]', err.message));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => Boolean(window.__STUDIO__?.isReady));
  const info = await page.evaluate(() => window.__STUDIO__!.getActiveInfo());
  if (!info.webglOk) throw new Error('WebGL context unavailable in headless Chrome.');
  return { context, page, info };
}

async function main() {
  const episodeSlug = getArg('episode', 'ep001-short')!;
  const format = getArg('format', episodeSlug.includes('long') ? '16x9' : '9x16') as VideoFormat;
  const quality = (getArg('quality', 'fast') === 'master' ? 'master' : 'fast') as 'fast' | 'master';
  const fps = Number(getArg('fps', quality === 'fast' ? '24' : '30'));
  const workers = Math.max(1, Number(getArg('workers', quality === 'fast' ? '3' : '1')));
  const defaultW = format === '9x16' ? 1080 : 1920;
  const defaultH = format === '9x16' ? 1920 : 1080;
  const outW = Number(getArg('width', String(defaultW)));
  const outH = Number(getArg('height', String(defaultH)));
  const maxSecArg = getArg('max-sec');
  const startFrameArg = getArg('start-frame');
  const endFrameArg = getArg('end-frame');
  const outFileArg = getArg('out-file');
  const noMux = process.argv.includes('--no-mux');

  const captureW = quality === 'fast' ? Math.max(2, Math.round(outW * 0.5) & ~1) : outW;
  const captureH = quality === 'fast' ? Math.max(2, Math.round(outH * 0.5) & ~1) : outH;

  // Hard governance gate before rendering!
  const report = runMasterSupremeReview(
    styleGuideJson as unknown as StyleGuide,
    charactersJson as unknown as CharacterRegistry,
    assetLibraryJson as unknown as AssetLibrary,
    ALL_EPISODES
  );
  if (report.status !== 'APPROVED') {
    console.error('[render] BLOCKED BY MASTER SUPREME:', report.rejections);
    process.exit(1);
  }
  console.log(
    `[render] MASTER SUPREME APPROVED (${report.score}%). Starting ${episodeSlug} (${format}, ${quality}, capture=${captureW}x${captureH} -> out=${outW}x${outH}@${fps}fps, workers=${workers})...`
  );

  const audioPath = path.join(ROOT, 'public', 'audio', `${episodeSlug}-mix.wav`);
  if (!fs.existsSync(audioPath)) {
    throw new Error(`Missing audio mix at ${audioPath}. Run "npm run audio" first.`);
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.mkdirSync(TMP_DIR, { recursive: true });
  const outMp4 = outFileArg ? path.resolve(outFileArg) : path.join(OUTPUT_DIR, `${episodeSlug}-${format}.mp4`);

  const server = await preview({
    root: ROOT,
    preview: { port: 0, host: '127.0.0.1' }
  });
  const addr = server.httpServer.address();
  const port = typeof addr === 'object' && addr ? addr.port : 4173;
  const queryExtras = quality === 'fast' ? '&bloom=0&shadows=fast' : '';
  const url = `http://127.0.0.1:${port}/?render=1&episode=${encodeURIComponent(episodeSlug)}&format=${encodeURIComponent(format)}${queryExtras}`;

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

  const contexts: Awaited<ReturnType<Browser['newContext']>>[] = [];
  const partFiles: string[] = [];
  const concatFile = path.join(TMP_DIR, `${path.basename(outMp4, '.mp4')}_concat.txt`);

  try {
    // Launch parallel browser pages
    const workerCount = workers;
    const workerSessions = [];
    for (let w = 0; w < workerCount; w++) {
      const session = await createRenderPage(browser, url, captureW, captureH);
      contexts.push(session.context);
      workerSessions.push(session);
    }

    const duration = maxSecArg ? Math.min(workerSessions[0].info.duration, Number(maxSecArg)) : workerSessions[0].info.duration;
    const fullTotalFrames = Math.ceil(duration * fps);
    const globalStart = startFrameArg ? Math.max(0, Number(startFrameArg)) : 0;
    const globalEnd = endFrameArg ? Math.min(fullTotalFrames, Number(endFrameArg)) : fullTotalFrames;
    const totalFrames = Math.max(0, globalEnd - globalStart);
    console.log(
      `[render] Duration: ${duration.toFixed(2)}s -> full=${fullTotalFrames} frames | rendering [${globalStart}..${globalEnd}) (${totalFrames} frames)`
    );

    // 5-frame warmup benchmark on worker 0
    const warmCount = Math.min(5, totalFrames);
    const warmStart = Date.now();
    for (let i = 0; i < warmCount; i++) {
      await workerSessions[0].page.evaluate((t) => window.__STUDIO__!.seekTo(t), (globalStart + i) / fps);
      await workerSessions[0].page.screenshot({ type: 'jpeg', quality: 90 });
    }
    const msPerFrame = (Date.now() - warmStart) / Math.max(1, warmCount);
    console.log(`[render] Benchmark: ${msPerFrame.toFixed(1)} ms/frame (warmup)`);

    const chunkSize = Math.ceil(totalFrames / workerCount);
    const renderStart = Date.now();
    const scaleFilter =
      captureW !== outW || captureH !== outH
        ? ['-vf', `scale=${outW}:${outH}:flags=lanczos`]
        : [];

    let completedFrames = 0;
    const progressStep = Math.max(1, Math.floor(totalFrames / 10));

    await Promise.all(
      workerSessions.map(async (session, w) => {
        const startF = globalStart + w * chunkSize;
        const endF = Math.min(globalEnd, startF + chunkSize);
        if (startF >= endF) return;

        const partPath = path.join(TMP_DIR, `${path.basename(outMp4, '.mp4')}_part_${w}.mp4`);
        partFiles[w] = partPath;

        const ffArgs = [
          '-y',
          '-f', 'image2pipe',
          '-vcodec', 'mjpeg',
          '-r', String(fps),
          '-i', '-',
          ...scaleFilter,
          '-c:v', 'libx264',
          '-preset', 'fast',
          '-crf', '19',
          '-pix_fmt', 'yuv420p',
          '-an',
          partPath
        ];

        const ffmpegProc = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'ignore', 'pipe'] });
        let ffErr = '';
        ffmpegProc.stderr?.on('data', (c) => {
          ffErr += c.toString();
        });

        try {
          for (let f = startF; f < endF; f++) {
            const t = f / fps;
            await session.page.evaluate((timeSec) => window.__STUDIO__!.seekTo(timeSec), t);
            const buf = await session.page.screenshot({ type: 'jpeg', quality: 90 });

            const ok = ffmpegProc.stdin!.write(buf);
            if (!ok) {
              await new Promise<void>((res) => ffmpegProc.stdin!.once('drain', () => res()));
            }

            completedFrames++;
            if (completedFrames % progressStep === 0 || completedFrames === totalFrames) {
              const pct = ((completedFrames / totalFrames) * 100).toFixed(0);
              const elapsed = ((Date.now() - renderStart) / 1000).toFixed(1);
              console.log(`[render] ${completedFrames}/${totalFrames} frames (${pct}%) in ${elapsed}s`);
            }
          }
          ffmpegProc.stdin!.end();
          const exitCode = await new Promise<number | null>((resolve) => ffmpegProc.on('close', resolve));
          if (exitCode !== 0) {
            throw new Error(`Worker ${w} ffmpeg exited with code ${exitCode}:\n${ffErr.slice(-600)}`);
          }
        } catch (err) {
          if (ffmpegProc.exitCode === null) ffmpegProc.kill('SIGKILL');
          throw err;
        }
      })
    );

    const validParts = partFiles.filter(Boolean);
    const concatContent = validParts.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join('\n');
    fs.writeFileSync(concatFile, concatContent, 'utf-8');

    if (noMux) {
      console.log(`[render] Concatenating ${validParts.length} video-only chunks -> ${outMp4}...`);
      await runFfmpeg([
        '-y',
        '-f', 'concat',
        '-safe', '0',
        '-i', concatFile,
        '-c:v', 'copy',
        '-an',
        '-movflags', '+faststart',
        outMp4
      ]);
    } else {
      console.log(`[render] Muxing ${validParts.length} video chunks with ${path.basename(audioPath)}...`);
      await runFfmpeg([
        '-y',
        '-f', 'concat',
        '-safe', '0',
        '-i', concatFile,
        '-i', audioPath,
        '-c:v', 'copy',
        '-c:a', 'aac',
        '-b:a', '192k',
        '-shortest',
        '-movflags', '+faststart',
        outMp4
      ]);
    }

    const stat = fs.statSync(outMp4);
    const totalElapsed = ((Date.now() - renderStart) / 1000).toFixed(1);
    console.log(`[render] DONE in ${totalElapsed}s -> ${outMp4} (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`);
  } finally {
    for (const p of partFiles) {
      if (p && fs.existsSync(p)) {
        try { fs.unlinkSync(p); } catch {}
      }
    }
    if (fs.existsSync(concatFile)) {
      try { fs.unlinkSync(concatFile); } catch {}
    }
    for (const ctx of contexts) {
      try { await ctx.close(); } catch {}
    }
    await browser.close();
    server.httpServer.close();
  }
}

main().catch((err) => {
  console.error('[render] FAILED:', err);
  process.exit(1);
});

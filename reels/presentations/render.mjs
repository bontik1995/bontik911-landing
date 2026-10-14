// Покадровый рендер HTML-ролика в mp4 через headless Chromium.
//   node render.mjs v1.html out/v1.mp4 [--workers 4] [--stills 3,12.5,40] [--from 0 --to 10]
// Кадры снимаются параллельно в нескольких вкладках, каждая кодирует свой кусок,
// куски склеиваются без перекодирования. Звуковые метки (cues) пишутся рядом в .cues.json.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
// playwright стоит глобально; NODE_PATH видит только require
const { chromium } = require('playwright');
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const html = path.resolve(args[0]);
const out = path.resolve(args[1]);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const WORKERS = +opt('workers', 4);
const FPS = 30;
const stills = opt('stills', null);
const CRF = opt('crf', '19');

const browser = await chromium.launch({ args: ['--disable-web-security', '--allow-file-access-from-files', '--force-color-profile=srgb', '--disable-lcd-text'] });

async function openPage() {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('PAGE ERROR:', e.message));
  page.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); });
  await page.goto(pathToFileURL(html).href);
  await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  await page.evaluate(async () => {
    const fams = ['700 80px Oswald', '600 80px Oswald', '500 80px Oswald', '400 30px "IBM Plex Sans"', '500 30px "IBM Plex Sans"', '600 30px "IBM Plex Sans"', '700 30px "IBM Plex Sans"', '500 30px "IBM Plex Mono"', '400 30px "IBM Plex Mono"', '600 40px Caveat'];
    for (const f of fams) { await document.fonts.load(f, 'AaЯя01'); }
    await document.fonts.ready;
  });
  return page;
}

const first = await openPage();
const DURATION = await first.evaluate(() => window.DURATION);
const cues = await first.evaluate(() => ({ cues: E.CUES.slice().sort((a, b) => a.t - b.t), music: window.MUSIC, duration: window.DURATION }));
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out.replace(/\.mp4$/, '.cues.json'), JSON.stringify(cues, null, 1));

if (stills) {
  const dir = out.replace(/\.mp4$/, '_stills');
  fs.mkdirSync(dir, { recursive: true });
  for (const s of stills.split(',')) {
    const t = +s;
    // прогон нескольких кадров до нужного, чтобы картинки успели декодироваться
    await first.evaluate(t => window.renderAt(t), t);
    await first.screenshot({ path: path.join(dir, `t${t.toFixed(2).padStart(6, '0')}.jpg`), type: 'jpeg', quality: 85 });
  }
  console.log('stills →', dir);
  await browser.close();
  process.exit(0);
}

const f0 = Math.round(+opt('from', 0) * FPS);
const f1 = Math.round(+opt('to', DURATION) * FPS);
const total = f1 - f0;
const per = Math.ceil(total / WORKERS);
const tmp = out + '.parts';
fs.mkdirSync(tmp, { recursive: true });
const t0 = Date.now();
let done = 0;

async function worker(k, page) {
  const a = f0 + k * per, b = Math.min(f1, a + per);
  if (a >= b) return null;
  const file = path.join(tmp, `part_${k}.mp4`);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', CRF, '-pix_fmt', 'yuv420p', '-r', String(FPS), file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const closed = new Promise(r => ff.on('close', r));
  for (let f = a; f < b; f++) {
    await page.evaluate(t => window.renderAt(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    done++;
    if (k === 0 && f % 60 === 0) {
      const el = (Date.now() - t0) / 1000;
      process.stdout.write(`\r  ${done}/${total} кадров · ${(done / el).toFixed(1)} к/с · осталось ~${Math.round((total - done) / (done / el))} с   `);
    }
  }
  ff.stdin.end();
  await closed;
  return file;
}

const pages = [first];
for (let i = 1; i < WORKERS; i++) pages.push(await openPage());
const parts = (await Promise.all(pages.map((p, k) => worker(k, p)))).filter(Boolean);
await browser.close();
const list = path.join(tmp, 'list.txt');
fs.writeFileSync(list, parts.map(p => `file '${p}'`).join('\n'));
await new Promise((res, rej) => spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', out.replace(/\.mp4$/, '.video.mp4')], { stdio: 'inherit' }).on('close', c => c ? rej(c) : res()));
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n  видео готово за ${Math.round((Date.now() - t0) / 1000)} с → ${out.replace(/\.mp4$/, '.video.mp4')}`);

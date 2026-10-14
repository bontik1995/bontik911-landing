// Скриншоты настоящего лендинга для ролика про сайты: десктоп и телефон, во всю высоту.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
// playwright стоит глобально; NODE_PATH видит только require
const { chromium } = require('playwright');
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const site = pathToFileURL(path.resolve('../../index.html')).href;
const b = await chromium.launch();
for (const [name, vw, vh, dpr] of [['desktop', 1440, 900, 1], ['mobile', 390, 844, 2]]) {
  const p = await b.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: dpr, locale: 'ru-RU' });
  await p.goto(site, { waitUntil: 'load' });
  await p.waitForTimeout(1500);
  // показать всё, что появляется при прокрутке
  for (let y = 0; y < 30000; y += 600) { await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(40); }
  await p.evaluate(() => { document.querySelectorAll('.rv').forEach(e => e.classList.add('in')); window.scrollTo(0, 0); });
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `cache/site/${name}_top.jpg`, type: 'jpeg', quality: 90 });
  await p.screenshot({ path: `cache/site/${name}_full.jpg`, type: 'jpeg', quality: 88, fullPage: true });
  await p.close();
}
await b.close();

// Renders a 1200×630 share image (og:image) for every generated page into public/img/og/<key>.jpg.
// Run after changing page titles in src/seo/content.js:  node tools/make-og.mjs   (needs Playwright + Chromium)
// The build picks the images up automatically; pages without one fall back to /img/og.jpg.
import { mkdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';
import { buildPages } from './pages.js';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = resolve(import.meta.dirname, '..');
const out = resolve(root, 'public/img/og');
await mkdir(out, { recursive: true });

const pages = buildPages({ css: [] });
const byKey = new Map();
for (const p of pages) byKey.set(p.key, { ...(byKey.get(p.key) || {}), [p.lang]: p });

const dataUrl = async (file, type) => `data:${type};base64,${(await readFile(resolve(root, 'public', file))).toString('base64')}`;
const harbor = await dataUrl('img/yukizo-harbor.webp', 'image/webp');
const shots = {
  'games-yukizo-dash': await dataUrl('img/game-subway-runner.webp', 'image/webp'),
  'games-hero-company': await dataUrl('img/game-security-sim.webp', 'image/webp'),
};

const html = (key, ja, en) => `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@700;800&display=swap">
<style>
  *{margin:0;box-sizing:border-box} body{width:1200px;height:630px;overflow:hidden;font-family:"M PLUS Rounded 1c",sans-serif;
  background:radial-gradient(circle at 20% 10%,#2b3f8f,#121b45 60%,#0d1433);color:#fff;display:flex}
  .l{flex:1;padding:64px 40px 56px 72px;display:flex;flex-direction:column}
  .brand{display:flex;align-items:center;gap:14px;font-weight:800;font-size:26px;letter-spacing:.02em}
  .mark{width:52px;height:52px;border-radius:14px;background:#f6c531;display:grid;place-items:center}
  .mark svg{width:34px;fill:#121b45}
  .brand small{display:block;font-size:16px;color:#aab4dc;font-weight:700;margin-top:2px}
  .t{margin-top:auto;word-break:keep-all;font-weight:800;font-size:${ja.length <= 6 ? 84 : ja.length <= 9 ? 68 : ja.length <= 12 ? 54 : 46}px;line-height:1.15;letter-spacing:.01em}
  .e{margin-top:16px;font-weight:700;font-size:30px;color:#86c2f4}
  .u{margin-top:34px;display:inline-flex;align-self:flex-start;padding:10px 20px;border-radius:999px;background:#f6c531;color:#121b45;font-weight:800;font-size:22px}
  .r{width:430px;height:630px;position:relative;overflow:hidden}
  .r img{width:100%;height:100%;object-fit:cover;object-position:50% 62%}
  .r.shot{display:grid;place-items:center;background:linear-gradient(160deg,#3b86e3,#1b56c6)}
  .r.shot img{width:250px;height:540px;object-fit:cover;object-position:top;border-radius:30px;box-shadow:0 0 0 8px #0d1433,0 24px 50px rgba(0,0,0,.4)}
  .r::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#121b45 0,transparent 22%);z-index:1;pointer-events:none}
</style></head><body>
<div class="l">
  <div class="brand"><span class="mark"><svg viewBox="0 0 64 64"><path d="M14 14h11l7 12 7-12h11L37 34v16H27V34z"/></svg></span><span>Yuki Lab<small>裕輝ラボ・神戸</small></span></div>
  <div class="t">${ja}</div>
  <div class="e">${en}</div>
  <div class="u">yukilab.co</div>
</div>
<div class="r${shots[key] ? ' shot' : ''}"><img src="${shots[key] || harbor}"></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [key, { ja, en }] of byKey) {
  await page.setContent(html(key, ja.ogText, en.ogText), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: resolve(out, `${key}.jpg`), type: 'jpeg', quality: 82 });
}
await browser.close();
console.log(`${byKey.size} images in public/img/og/`);

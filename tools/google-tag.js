// Google tag (Google Analytics property "YukiLab", container GTM-M8MXNH8T).
// Added to every built HTML page in dist/, right after <head>, as Google asks.
// Only production builds get it, so local dev visits are not counted.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export const GOOGLE_TAG_ID = 'GTM-M8MXNH8T';

export const GOOGLE_TAG = `<!-- Google tag -->
<script async src="https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>`;

/** Puts the tag right after the opening <head> tag, once. */
export function addGoogleTag(html) {
  if (html.includes(`id=${GOOGLE_TAG_ID}`)) return html;
  return html.replace(/<head(\s[^>]*)?>/i, (m) => `${m}\n${GOOGLE_TAG}`);
}

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

/** Adds the tag to every .html file under outDir (Vite pages, generated pages, /works demos, 404). */
export async function tagAllPages(outDir) {
  let n = 0;
  for await (const file of htmlFiles(outDir)) {
    const html = await readFile(file, 'utf8');
    const tagged = addGoogleTag(html);
    if (tagged !== html) { await writeFile(file, tagged); n++; }
  }
  return n;
}

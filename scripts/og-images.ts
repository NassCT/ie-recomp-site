// Draws the Open Graph / Twitter card of each language (public/og-<lang>.jpg, 1200 × 630, and
// public/og.jpg = the English one) from the project's own logo and the site's fonts: no game art.
// Run it by hand after changing a slogan, then commit the images:
//   PLAYWRIGHT_MODULE=<path to playwright's index.mjs> node scripts/og-images.ts
// (Playwright is not a dependency of the site; any install with Chromium works.)
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DICTS } from '../src/i18n/all.ts';
import { applyReleased } from '../src/i18n/released.ts';
import { LANGS, type Lang } from '../src/data/site.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
interface Tab {
  setContent(html: string, o: { waitUntil: 'load' }): Promise<void>;
  evaluate(f: () => unknown): Promise<unknown>;
  screenshot(o: { type: 'jpeg'; quality: number }): Promise<Buffer>;
}
interface Pw { chromium: { launch(o: object): Promise<{ newPage(o: object): Promise<Tab>; close(): Promise<void> }> } }
const playwright = process.env.PLAYWRIGHT_MODULE ?? 'playwright';
const { chromium } = (await import(playwright)) as Pw;

/** The three chips under the slogan. */
const CHIPS: Record<Lang, [string, string, string]> = {
  en: ['Windows · Linux · macOS', 'HD · Widescreen', 'Free · MIT · 6 languages'],
  fr: ['Windows · Linux · macOS', 'HD · Écran large', 'Gratuit · MIT · 6 langues'],
  it: ['Windows · Linux · macOS', 'HD · Schermo panoramico', 'Gratis · MIT · 6 lingue'],
  ja: ['Windows · Linux · macOS', 'HD · ワイド画面', '無料 · MIT · 6言語'],
  es: ['Windows · Linux · macOS', 'HD · Pantalla panorámica', 'Gratis · MIT · 6 idiomas'],
  de: ['Windows · Linux · macOS', 'HD · Breitbild', 'Kostenlos · MIT · 6 Sprachen'],
};

const b64 = async (rel: string) => (await readFile(join(root, rel))).toString('base64');
const fonts = {
  kt: await b64('public/fonts/kanit-black-italic.woff2'),
  ks: await b64('public/fonts/kanit-semibold-italic.woff2'),
  br: await b64('public/fonts/barlow-semi-condensed-700.woff2'),
};
const logo = await b64('scripts/og/logo-512.png');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function page(lang: Lang): string {
  const slogan = applyReleased(DICTS[lang], lang).seo.home.title.split('—').pop()!.trim();
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
@font-face{font-family:KT;src:url(data:font/woff2;base64,${fonts.kt})}
@font-face{font-family:KS;src:url(data:font/woff2;base64,${fonts.ks})}
@font-face{font-family:BR;font-weight:700;src:url(data:font/woff2;base64,${fonts.br})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;color:#eaf1ff;font-family:BR,'IPAPGothic',sans-serif;font-weight:700;
 background:radial-gradient(900px 520px at 85% 40%,rgba(41,182,255,.28),transparent 60%),
 radial-gradient(700px 500px at 75% 90%,rgba(255,122,24,.20),transparent 60%),
 linear-gradient(135deg,#0d2252 0%,#081736 45%,#050b1e 100%);position:relative}
body:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,.035) 0 2px,transparent 2px 46px)}
.tx{position:absolute;left:72px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center;gap:26px}
h1{font-family:KT;font-style:italic;font-size:124px;line-height:.95;letter-spacing:-1px;text-shadow:0 6px 24px rgba(0,0,0,.45)}
h1 b{color:#38c8ff}
p{font-family:KS,'IPAPGothic';font-style:italic;font-size:${lang === 'ja' ? 38 : 44}px;line-height:1.15;color:#ffb627}
ul{list-style:none;display:flex;flex-wrap:wrap;gap:14px;padding:0;max-width:640px}
li{font-size:27px;padding:9px 20px;border:1.5px solid rgba(120,170,255,.35);background:rgba(20,48,110,.45);transform:skewX(-10deg);border-radius:4px}
li span{display:inline-block;transform:skewX(10deg)}
.lg{position:absolute;right:20px;top:50%;width:520px;height:520px;transform:translateY(-50%);filter:drop-shadow(0 18px 40px rgba(0,0,0,.5))}
.bar{position:absolute;left:0;bottom:0;height:8px;width:420px;background:linear-gradient(90deg,#ffb627,#ff6200)}
.url{position:absolute;right:48px;bottom:30px;font-size:26px;color:#a9bde3;letter-spacing:.5px}
</style><body>
<div class="tx"><h1>IE <b>Recomp</b></h1><p>${esc(slogan)}</p>
<ul>${CHIPS[lang].map((c) => `<li><span>${esc(c)}</span></li>`).join('')}</ul></div>
<img class="lg" src="data:image/png;base64,${logo}" alt="">
<div class="bar"></div><div class="url">ierecomp.com</div>
</body></html>`;
}

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const lang of LANGS) {
  await tab.setContent(page(lang), { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  const jpg = await tab.screenshot({ type: 'jpeg', quality: 86 });
  await writeFile(join(root, 'public', `og-${lang}.jpg`), jpg);
  if (lang === 'en') await writeFile(join(root, 'public', 'og.jpg'), jpg);
  console.log(`public/og-${lang}.jpg ${jpg.length} bytes`);
}
await browser.close();

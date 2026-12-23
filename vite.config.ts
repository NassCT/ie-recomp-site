import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { shownParts } from './src/data/next-release.ts';

// SITE_URL: absolute address of the site, used for canonical links, hreflang, the sitemap and
// Open Graph. Its path is the base path of every link and asset (e.g. https://nassct.github.io/ie-recomp-site/).
const siteUrl = new URL(process.env.SITE_URL || 'https://ierecomp.com/');
if (!siteUrl.pathname.endsWith('/')) siteUrl.pathname += '/';
// What of the next release this build shows (src/data/next-release.ts).
const next = shownParts(process.env);

export default defineConfig({
  base: siteUrl.pathname,
  plugins: [react()],
  define: {
    __SITE_URL__: JSON.stringify(siteUrl.href),
    __NEXT_DESKTOP__: JSON.stringify(next.desktop),
    __NEXT_IE3__: JSON.stringify(next.ie3),
    __SHOW_DRAFTS__: JSON.stringify(process.env.SHOW_DRAFTS === '1'),
  },
  build: {
    manifest: true,
    target: 'es2022',
    cssCodeSplit: false,
  },
});

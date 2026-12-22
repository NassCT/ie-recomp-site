import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// SITE_URL: absolute address of the site, used for canonical links, hreflang, the sitemap and
// Open Graph. Its path is the base path of every link and asset (e.g. https://nassct.github.io/ie-recomp-site/).
const siteUrl = new URL(process.env.SITE_URL || 'https://ierecomp.com/');
if (!siteUrl.pathname.endsWith('/')) siteUrl.pathname += '/';
const launcherVersion = process.env.LAUNCHER_VERSION || '0.1.33';

export default defineConfig({
  base: siteUrl.pathname,
  plugins: [react()],
  define: {
    __SITE_URL__: JSON.stringify(siteUrl.href),
    __LAUNCHER_VERSION__: JSON.stringify(launcherVersion),
    // Unreleased notes (src/data/drafts.ts) are built only into a preview: SHOW_DRAFTS=1.
    __SHOW_DRAFTS__: JSON.stringify(process.env.SHOW_DRAFTS === '1'),
  },
  build: {
    manifest: true,
    target: 'es2022',
    cssCodeSplit: false,
  },
});

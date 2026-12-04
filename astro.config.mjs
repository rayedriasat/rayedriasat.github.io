// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rayedriasat.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  // ~30 KB of CSS: inlining it saves a render-blocking round trip before the hero paints
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap()],
});

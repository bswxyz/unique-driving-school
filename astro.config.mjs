import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_ORIGIN, BASE_PATH } from './src/data/site';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages project site: https://bswxyz.github.io/unique-driving-school/
  // Origin + base both live in src/data/site.ts (single source of truth).
  // Built output goes to ./docs so Pages serves straight from the branch + /docs
  // (matches the sibling Parable repos). At launch on the real domain, set
  // BASE_PATH = '' in site.ts and everything follows.
  site: SITE_ORIGIN,
  base: BASE_PATH,
  outDir: './docs',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  integrations: [
    sitemap({
      // Exclude utility routes from the sitemap.
      filter: (page) => !page.includes('/404'),
      changefreq: 'monthly',
      priority: 0.7,
      serialize(item) {
        // Canonical form = no trailing slash (except root) to match <link rel="canonical">.
        item.url = item.url.replace(/(.+)\/$/, '$1');
        return item;
      },
    }),
  ],
  image: {
    // Astro's built-in Sharp service handles WebP/AVIF generation.
    responsiveStyles: true,
  },
});

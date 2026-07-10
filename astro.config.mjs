import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/data/site';

// https://astro.build/config
export default defineConfig({
  // TODO(client): SITE_URL lives in src/data/site.ts — replace with the real
  // production domain before launch so canonicals + sitemap are correct.
  site: SITE_URL,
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

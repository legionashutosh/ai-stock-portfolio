import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL and BASE_PATH are provided by the GitHub Actions workflow.
// Locally they fall back to a dev-friendly default.
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  image: { layout: 'constrained' },
  integrations: [
    sitemap({
      // Placeholder detail pages are noindex and kept out of the sitemap.
      filter: (page) => !page.includes('/image/placeholder-'),
    }),
  ],
});

// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Replace with your deployed URL — used for canonical URLs, OG images and the sitemap.
  site: 'https://example.com',
  integrations: [sitemap()],
});

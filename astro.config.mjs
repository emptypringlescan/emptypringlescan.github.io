import { defineConfig } from 'astro/config';

// The deploy workflow sets these from the GitHub Pages settings.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  markdown: { shikiConfig: { theme: 'github-light' } },
});

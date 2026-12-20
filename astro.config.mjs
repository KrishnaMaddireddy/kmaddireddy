// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kmaddireddy.com',
  integrations: [sitemap({
      filter: (page) => !page.includes('/admin'),
      // Hand-made pages in public/ that Astro doesn't build itself.
      customPages: ['https://kmaddireddy.com/apps/spendquery/architecture/'],
    })],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://point-hacks.com',
  integrations: [sitemap()],
});

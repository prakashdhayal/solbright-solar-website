// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { BASE_PATH, SITE_URL } from './src/data/site.ts';

export default defineConfig({
  site: new URL(SITE_URL).origin,
  base: BASE_PATH || '/',
  // plain files only: no server, no database
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') })],
});

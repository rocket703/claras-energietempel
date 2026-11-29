import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  integrations: [tailwind(), sitemap()],
  // Domain – auch in public/robots.txt eintragen (vor dem Livegang prüfen).
  // SITE_URL / BASE_PATH werden nur für die Vorschau auf GitHub Pages gesetzt (siehe .github/workflows/pages.yml).
  site: process.env.SITE_URL || 'https://www.claras-energietempel.de',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'ignore',
  compressHTML: true,
});

import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  integrations: [tailwind(), sitemap()],
  // Domain – auch in public/robots.txt eintragen (vor dem Livegang prüfen)
  site: 'https://www.claras-energietempel.de',
  output: 'static',
  trailingSlash: 'ignore',
  compressHTML: true,
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// PLACEHOLDER DOMAIN: no domain chosen yet for The Reversible Home.
// Replace https://reversiblehome.com with the real domain before launch
// (also in src/data/content.ts SITE.url and public/robots.txt).
export default defineConfig({ site: 'https://reversiblehome.com', trailingSlash: 'always', integrations: [sitemap()] });

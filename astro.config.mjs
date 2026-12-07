import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// PLACEHOLDER DOMAIN: no domain chosen yet for The Reversible Home.
// Replace https://renter-home.example.com with the real domain before launch
// (also in src/data/content.ts SITE.url and public/robots.txt).
export default defineConfig({ site: 'https://renter-home.example.com', trailingSlash: 'always', integrations: [sitemap()] });

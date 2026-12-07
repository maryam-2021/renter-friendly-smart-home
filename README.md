# The Reversible Home

Renter-friendly smart home upgrades — zero drilling, fully reversible, deposit-safe.
Astro 5 static site, data-driven (categories / problems / guides / entity hubs),
`@astrojs/sitemap`, same playbook as Zevly and PawShine.

## Run / build
```bash
cd ~/workspace/renter-home
npm install
npm run dev      # local dev server
npm run build    # static build to dist/ (40 pages + sitemap)
npm run preview  # preview the build
```

## ⚠️ Before launch — decisions needed from Maryam
1. **Marketplace / affiliate tag:** currently Amazon.com (US) tag `19830ea8-20`,
   PROVISIONAL — Maryam has not chosen the marketplace for this site. To switch,
   change `affiliateTag` + the domain in `amazonSearch()` in `src/data/content.ts`.
   Add the site to her Amazon Associates account either way.
2. **Domain:** placeholder `https://renter-home.example.com` in `astro.config.mjs`,
   `SITE.url` (`src/data/content.ts`) and `public/robots.txt`. Replace all three.
3. **Exact-match product links:** affiliate slots are Amazon search links only.
   Replace each with a direct link to the exact product pictured/named (Maryam's
   rule) before promoting pages. No invented products/ASINs/prices/ratings.
4. Add a privacy / affiliate-disclosure page (footer + guide-end disclosure already live).
5. Not pushed to GitHub, not deployed — her existing repo
   `maryam-2021/renter-friendly-smart-home` is untouched.

## Structure
- `src/data/content.ts` — SITE config, 8 categories, 6 problems, 16 guides
- `src/data/hubs.ts` — entity hubs: Rooms, Methods, Renter Rules
- `src/layouts/BaseLayout.astro` — design system (warm off-white / deep teal / amber),
  schema (Organization, WebSite, Breadcrumb, FAQ, Article), footer disclosure
- `src/pages/` — homepage, categories/, problems/, guides/, knowledge/, shop, about
- `TOPICAL-MAP.md` — full topical map, flags, slot count, linking rules

# The Reversible Home — Topical Map

Renter-friendly smart home upgrades: zero drilling, fully reversible, deposit-safe.
Koray-style semantic SEO: one topical umbrella (renter-friendly smart home), entity
hubs (rooms / methods / renter rules), categories × problems × guides internal linking.

## ⚠️ Flags (decisions still needed from Maryam)
- **Affiliate marketplace NOT chosen.** Site currently uses Amazon.com (US) tag
  `19830ea8-20` PROVISIONALLY. If Maryam chooses Amazon.co.uk, swap the tag and the
  domain in `amazonSearch()` in `src/data/content.ts` (one place) and rebuild.
  Never mix tags. UK tag must not appear on this site unless she chooses UK.
- **No domain yet.** Canonical/sitemap use placeholder `https://renter-home.example.com`.
  Replace in `astro.config.mjs`, `SITE.url` in `src/data/content.ts`, and
  `public/robots.txt` before launch. Add the site to her Amazon Associates account.
- **Affiliate slots are SEARCH links only** (max 2/page, "Check price on Amazon",
  `rel="sponsored nofollow noopener"`). Per Maryam's exact-match rule, replace each
  slot with a direct link to the exact product pictured/named before promoting a page.
  No invented products, ASINs, prices, ratings or reviews anywhere.
- Privacy/affiliate-disclosure page still to add before launch (disclosure currently
  in footer sitewide + end of every guide + shop page).
- Existing repo `maryam-2021/renter-friendly-smart-home` was NOT touched; its topics
  were preserved/improved here (see "Preserved from her repo" below).

## Structure (40 pages)
- `/` Homepage — defines renter-friendly smart home (reversible, deposit-safe,
  landlord rules), entity sections linking all hubs.
- `/categories/` + 8 categories: Smart Lighting, Smart Security, Smart Climate,
  Smart Plugs & Power, Sensors & Automation, Smart Curtains & Blinds,
  Kitchen & Cleaning Tech, Entertainment & Wi-Fi.
  Each: definition, best-for, types, features, install-without-damage, clean removal,
  deposit mistakes, FAQs (FAQ schema), 1 affiliate slot, links to problems+guides.
- `/problems/` + 6 problems: No Drilling Allowed, Small Apartment, Deposit-Safe
  Upgrades, Landlord Won't Allow Changes, Moving Out Soon, Budget Rental Upgrades.
  Each: definition, needs, solving categories, action checklist, 1 affiliate slot, FAQs.
- `/guides/` + 16 guides (800+ words each rendered, Article + FAQ schema,
  1 affiliate slot, disclosure at end, related entities):
  1. 7 Aesthetic Smart Lighting Upgrades (preserved topic, expanded)
  2. Ultimate Guide to Renter-Friendly Smart Lighting (preserved)
  3. Smart Security Without Drilling (preserved)
  4. Smart Climate Control for Renters (preserved)
  5. Smart Home Automation for Renters (preserved)
  6. Smart Bulbs vs Light Strips (comparison)
  7. Video Doorbell Without Drilling
  8. Smart Plug vs Smart Bulb (comparison)
  9. Deposit-Safe Smart Home Checklist (her checklist, expanded)
  10. Renter Rules Guide
  11. How to Choose Renter Smart Security
  12. How to Choose Smart Plugs & Plug-In Climate
  13. Smart Curtains & Blinds for Renters
  14. Budget Rental Smart Home Starter Kit
  15. Renter Smart Home by Room
  16. Moving Out: Removing Your Smart Home
- `/knowledge/` + 3 entity hubs: Rooms (6 room entities), Methods (7 mounting
  methods with deposit-risk ratings), Renter Rules (6 rule entities).
- `/shop/` Shop My Rental (her topic; 2 affiliate slots) · `/about/`

## Preserved from her repo (audit: 12 static HTML pages, no affiliate links)
7 aesthetic lighting upgrades, ultimate lighting guide, security without drilling,
climate control, automation for renters, shop my rental, checklist — all rewritten/
expanded as data-driven pages above. Disclosure moved from privacy-only to footer
sitewide + end of guides.

## Affiliate slots
32 search-link slots total: 8 categories ×1, 6 problems ×1, 16 guides ×1, shop ×2,
homepage/hubs/about 0. Max 2 per page. US tag provisional (see flags).

## Design
Own identity (not a Zevly/PawShine clone): warm off-white paper, deep teal/ink,
amber accent; Georgia serif headings; amber-topped cards; teal header/footer.

## Internal linking rules
Every category ↔ its problems + guides; every problem ↔ solving categories + guides;
every guide ↔ its category, problem, 3 related guides, knowledge hub; hubs link
entities to categories/guides/problems; footer + nav link all sections. 0 broken links.

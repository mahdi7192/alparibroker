# Product & Engineering Roadmap

## Phase 0: Foundation Bootstrap (Completed)
- [x] Initialize Astro 7 (`output: 'static'`, `trailingSlash: 'never'`, `compressHTML: true`) with TypeScript strict mode, MDX, `@astrojs/sitemap`, and Tailwind CSS v4 (`@tailwindcss/vite` + `@tailwindcss/typography`).
- [x] Establish Agentic Context Architecture (`AGENTS.md`, `DESIGN.md` stub, modular `docs/`).
- [x] Define Astro 7 Content Layer (`src/content.config.ts`) for `guides` and `comparisons`.
- [x] Create Single Source of Truth data layer (`src/data/site.ts`, `src/data/alpari.json`, `src/data/affiliate.json`).
- [x] Build core technical SEO & RTL scaffolding (`BaseLayout`, `SEOHead`, `JsonLd`, `AffiliateLink`, `/go/[slug]`, `/404`, `robots.txt`, `/llms.txt`).
- [x] Implement automated quality gate (`scripts/seo-audit.mjs` via `pnpm run seo:audit`).

## Phase 0.5: SEO, YMYL Trust, Keyword-Map & Official-Source SSOT Architecture (Completed)
- [x] Finalize 42-route anti-cannibalization Persian Keyword-to-URL Blueprint (`docs/keyword-map.md`, `src/data/keyword-map.json`) with Top-8 cannibalization separation rules and Map-First authoring workflow.
- [x] Upgrade `src/data/alpari.json` to Official-Sources-Only provenance (`meta.methodology`, `sources` registry, verified `regulation` including MISA `T2023236` & Financial Commission withdrawal on `2024-02-06`, `micro-mt4` entry with `TODO_VERIFY`, and `changelog[]`).
- [x] Unify Astro 7 Content Layer schema (`src/content.config.ts`) with `primaryKeyword`, `secondaryKeywords`, 6-tier `sources[]`, `verificationScope`, decoupled `lastVerified`, and `hasAffiliateLinks` / `aiAssisted` metadata.
- [x] Build Organizational Editorial Desk Trust Architecture (`JsonLd.astro` policies + `citation`/`isBasedOn`, `llms.txt.ts` provenance, semantic `<SourcesBox />` & `<AffiliateDisclosure />`, and 4 zero-JS Trust Pages: `/about`, `/editorial-policy`, `/affiliate-disclosure`, `/contact`).
- [x] Upgrade `scripts/seo-audit.mjs` with YMYL Trust/Disclaimer/Citation-Parity checks, negated-safe fake-test banlist regexes, and Anti-Cannibalization Gates 1–5 against `src/data/keyword-map.json`.

## Phase 1: UX Research & Visual Design System (`DESIGN.md`)
- [ ] Research top Persian fintech/broker UX benchmarks, mobile RTL reading ergonomics, and above-the-fold conversion patterns.
- [ ] Select and configure Persian variable web fonts (e.g., `Vazirmatn` / tabular numbers) with zero-CLS preloading and fallback metrics.
- [ ] Finalize `DESIGN.md` with complete color tokens, WCAG contrast ratios, RTL logical grid rules, table patterns, disclosure/source-tier styling, and CTA hierarchy.
- [ ] Implement semantic design tokens and base layout styling in `src/styles/global.css`, `BaseLayout.astro`, `<SourcesBox />`, and `<AffiliateDisclosure />`.

## Phase 2: Pre-Publish Verification, Core Calculators & 42-Route Rollout
- [ ] Complete Pre-Phase-2 Verification Pass: resolve all `TODO_VERIFY` markers in `src/data/alpari.json` (live `alpari.com/en/` specs incl. `Micro MT4` & `Pro ECN`, live MISA register check for `T2023236`, `banque-comores.km` notice URL, official `alpari.com/fa/` Telegram/mirror handles, IB relinking window, MT4/MT5 server list), configure live referral links in `src/data/affiliate.json`, and configure dedicated anonymous contact email in `src/data/site.ts`.
- [ ] Build zero-bloat interactive calculators (`client:visible` / `client:idle`) at `/tools/*`:
  - `/tools/spread-commission-calculator` (All-in Gold `XAUUSD` & Forex USD/lot cost calculator).
  - `/tools/account-selector`, `/tools/pip-margin-calculator`, and `/tools/cashback-estimator`.
- [ ] Build dynamic collection routes (`/guides/[id]`, `/comparisons/[id]`) + section hubs (`/guides`, `/comparisons`, `/tools`) with `BreadcrumbList`, `Article` (`citation`/`isBasedOn`), `FAQPage`, and `SoftwareApplication` schemas.
- [ ] Author and verify the planned routes in `src/data/keyword-map.json` across all 6 clusters (`accounts`, `costs`, `signup-deposit`, `access-platforms`, `cashback`, `comparisons`), plus build-time `astro:assets` OG/content images.
- [ ] Validate 98–100/100 Lighthouse scores across Mobile & Desktop and full `pnpm check && pnpm build && pnpm run seo:audit` pass.

## Phase 3: Official Changelog Archive, Expansion & GSC Iteration
- [ ] Promote dedicated `/updates` (`CollectionPage`) archive once `alpari.json` `changelog[]` reaches `>= 8` verified Tier 1–4 entries.
- [ ] Roll out pre-cleared competitor comparisons (`/comparisons/alpari-vs-errante`, `/comparisons/alpari-vs-wm-markets`, `/comparisons/alpari-vs-orbex`) after primary-source verification.
- [ ] Evaluate periodic spread & deposit-rail verification pipelines updating `lastVerified` cleanly without fake-bumping `updatedDate`.
- [ ] Set up Google Search Console, Bing Webmaster Tools, and `/llms.txt` AI-citation tracking; prune, consolidate, and expand based on real query impression, CTR, and `/go/[slug]` `sub_id` conversion data.

# Product & Engineering Roadmap

## Phase 0: Foundation Bootstrap (Completed)
- [x] Initialize Astro 7 (`output: 'static'`, `trailingSlash: 'never'`, `compressHTML: true`) with TypeScript strict mode, MDX, `@astrojs/sitemap`, and Tailwind CSS v4 (`@tailwindcss/vite` + `@tailwindcss/typography`).
- [x] Establish Agentic Context Architecture (`AGENTS.md`, `DESIGN.md` stub, modular `docs/`).
- [x] Define Astro 7 Content Layer (`src/content.config.ts`) for `guides` and `comparisons`.
- [x] Create Single Source of Truth data layer (`src/data/site.ts`, `src/data/alpari.json`, `src/data/affiliate.json`).
- [x] Build core technical SEO & RTL scaffolding (`BaseLayout`, `SEOHead`, `JsonLd`, `AffiliateLink`, `/go/[slug]`, `/404`, `robots.txt`, `/llms.txt`).
- [x] Implement automated quality gate (`scripts/seo-audit.mjs` via `pnpm run seo:audit`).

## Phase 1: UX Research & Visual Design System (`DESIGN.md`)
- [ ] Research top Persian fintech/broker UX benchmarks, mobile RTL reading ergonomics, and above-the-fold conversion patterns.
- [ ] Select and configure Persian variable web fonts (e.g., `Vazirmatn` / tabular numbers) with zero-CLS preloading and fallback metrics.
- [ ] Finalize `DESIGN.md` with complete color tokens, WCAG contrast ratios, RTL logical grid rules, table patterns, and CTA hierarchy.
- [ ] Implement semantic design tokens and base layout styling in `src/styles/global.css` and `BaseLayout.astro`.

## Phase 2: Core Calculators & First 35–45 High-Intent Cluster Pages
- [ ] Populate verified broker metrics in `src/data/alpari.json` (eliminating `TODO_VERIFY` markers) and configure live referral links in `src/data/affiliate.json`.
- [ ] Build zero-bloat interactive calculators (`client:visible` / `client:idle`):
  - All-in Gold (`XAUUSD`) & Forex Spread + Commission Cost Calculator.
  - Alpari Account Selector (`Standard` vs. `ECN` vs. `Pro ECN`) & Cashback Estimator.
- [ ] Build dynamic collection routes (`/guides/[id]`, `/comparisons/[id]`) + cluster hub pages with `BreadcrumbList`, `Article`, `FAQPage`, and `SoftwareApplication` schemas.
- [ ] Author and verify the first 35–45 high-intent Persian pages across the 5 core clusters (`accounts`, `costs`, `signup-deposit`, `access-platforms`, `cashback` + `comparisons`), plus build-time `astro:assets` OG/content images.
- [ ] Validate 98–100/100 Lighthouse scores across Mobile & Desktop.

## Phase 3: Live Data Feeds, Monitoring & GSC Iteration
- [ ] Evaluate periodic/live spread & deposit-rail status verification pipelines updating `src/data/alpari.json` timestamps cleanly.
- [ ] Set up Google Search Console, Bing Webmaster Tools, and `/llms.txt` AI-citation tracking.
- [ ] Prune, consolidate, and expand based on real query impression, CTR, and `/go/[slug]` `sub_id` conversion data.

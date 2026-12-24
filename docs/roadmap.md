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

## Phase 0.75: Unified Spec-Ops Operating System (Completed)
- [x] Establish OpenSpec-inspired `spec/` operating layer (`spec/state.json`, `spec/truth/`, `spec/signals/`, `spec/changes/`, `spec/archive/`) unifying `tech`, `content`, and `hybrid` tracks across `greenfield`, `growth`, and `mature` project stages.
- [x] Build zero-dependency CLI (`scripts/spec-ops.mjs` via `pnpm run spec:status`, `spec:next`, `spec:new`, `spec:advance`, `spec:validate`, `spec:archive`, `spec:ingest-gsc`) with stage-gated validation, internal link ledger (`link-graph.json`), and Search Console alert buckets.
- [x] Add 4 progressive-disclosure workspace skills under `.agents/skills/` (`spec-orchestrator`, `seo-content-pipeline`, `maker-checker-verify`, `tech-spec-delivery`) and workflow docs (`docs/spec-workflow.md`) enforcing live SERP competitor analysis and 2-agent Maker-Checker verification.
- [x] Seed the initial 3 Wave-0 Change Packets (`content-keyword-discovery-seed`, `fact-verify-alpari-core`, `tech-design-system-phase1`).

## Phase 1: UX Research & Visual Design System (`DESIGN.md` v3.0 — Completed)
- [x] Research top fintech/broker UX benchmarks, mobile RTL reading ergonomics, and above-the-fold conversion patterns.
- [x] Configure self-hosted variable web fonts (`Vazirmatn` + `Inter`, 92.3 KB total) with zero-CLS preloading and fallback metrics.
- [x] Finalize `DESIGN.md` v3.0 (**Obsidian Alpine Editorial**) with exact matte obsidian + Alpari Flame Vermilion color tokens, WCAG 2.1 AA/AAA contrast ratios, anti-Soodup brand isolation, RTL logical grid rules, strict 3-Tier CTA hierarchy (MAX 1 solid primary per viewport), and SSOT Obsidian Financial Data-Plates.
- [x] Implement semantic design tokens, Matte Obsidian Dark Hero & Closing Band, `BrandMark.astro`, `public/og-default.png`, 8 SSOT Data-Plates (`TopicArtwork` / `DataPlateShell`), and base layout styling in `src/styles/global.css`, `BaseLayout.astro`, `DecisionLandingLayout.astro`, `ArticleLayout.astro`, and `<SourcesBox />`.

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

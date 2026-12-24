# System Architecture & Technical Stack

## 1. Core Stack (Astro 7)

- **Framework:** Astro `7.x` (`output: 'static'`, `trailingSlash: 'never'`, `compressHTML: true`).
  - `compressHTML: true` is intentionally set to override Astro 7's `'jsx'` default so inline spaces around Persian phrases and inline tags are never stripped unexpectedly.
  - Astro 7 uses the **Rust `.astro` compiler** (strict HTML: every tag must close cleanly and nesting must be valid) and **Sätteri** as the default Markdown processor.
  - `src/fetch.ts` is reserved by Astro 7 advanced routing; do NOT create unrelated helper files at `src/fetch.ts`.
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` + `@tailwindcss/typography`) configured in `src/styles/global.css`, implementing finalized `DESIGN.md` (v3.0 — **Obsidian Alpine Editorial**): self-hosted variable `Vazirmatn` + `Inter`, matte obsidian `#111113`/`#141416` dark hero & closing band, neutral editorial light interior, Alpari Flame Vermilion `#C83E00` Tier-1 CTA, strict 3-Tier CTA hierarchy, and zero-JS SSR Obsidian Financial Data-Plates.
- **Content Format:** MDX (`@astrojs/mdx`) + Markdown via Astro 7 Content Layer (`src/content.config.ts`).
- **Type Checking:** Strict TypeScript (`astro/tsconfigs/strict`) verified via `pnpm check` (`astro check`).
- **Client JavaScript Policy:** Zero client-side JS shipped by default. Interactive islands (e.g., Phase 2 calculators) must use `client:visible` or `client:idle` only.

## 2. Directory Map

```text
.
├── AGENTS.md                   # Thin root index & hard guardrails
├── DESIGN.md                   # Finalized v3.0 UX & visual design system (Obsidian Alpine Editorial)
├── astro.config.mjs            # SSG, trailingSlash: 'never', sitemap filter, Tailwind v4
├── package.json
├── tsconfig.json
├── .env.example                # Documents SITE_URL
├── public/
│   ├── favicon.svg             # Matte obsidian #141416 + 3-peak tricolor favicon
│   ├── og-default.png          # 1200x630 Matte Obsidian + 3-peak OpenGraph card
│   └── robots.txt              # Crawl rules + Disallow: /go/ + sitemap link
├── scripts/
│   └── seo-audit.mjs           # Post-build HTML, RTL, JSON-LD & affiliate leak gate
├── docs/                       # Progressive-disclosure project docs
└── src/
    ├── content.config.ts       # Astro 7 Content Layer collections + Zod 4 schemas
    ├── content/
    │   ├── guides/             # Pillar & cluster guides (.md / .mdx)
    │   └── comparisons/        # Alpari vs. competitor & account comparisons
    ├── data/
    │   ├── site.ts             # Site metadata, nav, disclaimer, canonical helper
    │   ├── alpari.json         # SSOT for Alpari account specs & lastVerified date
    │   ├── visuals.ts          # TopicVisualId registry, route resolver & icon maps
    │   └── affiliate.json      # SSOT for /go/[slug] targets & sub_id templates
    ├── components/
    │   ├── BrandMark.astro     # Matte obsidian #141416 + 3-peak faceted emblem
    │   ├── TopicArtwork.astro  # Entry point for Obsidian Financial Data-Plates (hero/card)
    │   ├── visuals/            # DataPlateShell.astro, TopicDataPlate.astro & 8 SSOT plates/*
    │   ├── SEOHead.astro       # Title, description, canonical, hreflang, OG/Twitter
    │   ├── JsonLd.astro        # Type-safe @graph structured data renderer
    │   └── AffiliateLink.astro # Centralized /go/[slug]?src=... wrapper (5 CTA variants)
    ├── layouts/
    │   ├── BaseLayout.astro    # Semantic HTML5 RTL shell, sticky header & disclaimer footer
    │   ├── DecisionLandingLayout.astro # Full-bleed split-hero pillar/comparison layout
    │   └── ArticleLayout.astro # Tactical guide layout with slim H2-only sticky TOC
    ├── pages/
    │   ├── index.astro         # Flagship RTL portal (Obsidian Dark Hero + Light Editorial)
    │   ├── 404.astro           # Custom RTL 404 (noindex)
    │   ├── llms.txt.ts         # Dynamic static /llms.txt endpoint for AI crawlers
    │   └── go/[slug].astro     # Static affiliate redirect pages (noindex, nofollow)
    └── styles/
        └── global.css          # Tailwind v4 entry point + v3.0 @theme tokens & 3-Tier CTAs
```

## 3. Content Layer (`src/content.config.ts`)

- Collections (`guides`, `comparisons`) use `glob({ pattern: '**/*.{md,mdx}', base: '...' })` from `'astro/loaders'`.
- Schemas import `z` from `'astro/zod'` (Astro 7 standard; never import `z` from `'astro:content'`).
- Query entries with `getCollection('guides')` / `getCollection('comparisons')`, sort explicitly (e.g., by `pubDate` or `updatedDate`), render with `render(entry)` from `'astro:content'`, and build routes from `entry.id` (never `entry.slug`).
- Exclude entries where `entry.data.draft === true` from production routes, sitemaps, and `/llms.txt`.

## 4. Single Source of Truth Data Layer

- **`src/data/alpari.json`:** Stores canonical broker specifications (`accounts`, `minDepositUsd`, `spreadFrom`, `commission`, `maxLeverage`, `platforms`, `islamicAvailable`, `status`, `notesFa`) and `meta.lastVerified`. Unverified entries carry `"TODO_VERIFY"` rather than guessed figures. Legacy `Nano MT4` is explicitly marked `"discontinued"`.
- **`src/data/affiliate.json`:** Maps semantic slugs (`signup`, `standard`, `ecn`, `pro-ecn`, `cashback`) to `targetUrl` and `subIdPattern`. Placeholder values use `"REPLACE_WITH_NEW_REFERRAL_URL"` until configured.
- **`src/data/site.ts`:** Exports `SITE` constants, independent Persian `disclaimer`, and `normalizeCanonicalUrl(pathname, siteBase)`.

## 5. `/go/[slug]` Redirect Strategy

- Each key in `src/data/affiliate.json` generates a static page at `dist/go/<slug>/index.html` with `<meta name="robots" content="noindex, nofollow" />`.
- When `targetUrl` is a valid `https://` URL, the page emits `<meta http-equiv="refresh">`, an inline JS script appending `?sub_id=<defaultSubId>_<src>` (sanitized alphanumeric/underscore/dash) via `window.location.replace(...)`, and a clickable `rel="nofollow sponsored noopener"` fallback anchor.
- When `targetUrl` is still `"REPLACE_WITH_NEW_REFERRAL_URL"`, it avoids a self-redirect loop and renders a transparent placeholder status page.
- **Optional production enhancement:** At Cloudflare Pages / Netlify / Vercel edge rules, `/go/*` can optionally be mirrored with native HTTP `302` redirects while preserving static fallback routes in `dist/go/`.

## 6. Assets & Deployment Notes

- Optimize local raster imagery in Phase 2+ exclusively through `astro:assets` (`<Image />` / `<Picture />`) with explicit `width`, `height`, and Persian `alt` attributes to preserve CLS `0` and 98–100 Lighthouse scores.
- Set `SITE_URL` in the deployment environment (or `.env`) before building so canonicals, Open Graph URLs, `sitemap-index.xml`, and `llms.txt` resolve to the live domain.
- Static output (`dist/`) deploys cleanly to any static host or edge CDN (Cloudflare Pages, Vercel, Netlify, GitHub Pages) configured to serve clean URLs without trailing slashes (`trailingSlash: 'never'`).

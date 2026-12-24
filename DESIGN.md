# DESIGN.md — Visual & UX Design System (v2.2)

> **Status:** Approved & Finalized (Design System v2.2 — Owner Approved `2026-12-24`)
> **Direction:** Direction A — **Fintech Precision Editorial** *(Wise × Stripe Light × BrokerChooser × Modern Nobitex)* with a **Dark Flagship Homepage Hero (`#0F172A`)** exclusive to `/`
> **Fonts:** Self-hosted Variable `Vazirmatn` (`Vazirmatn-Arabic-VF.woff2`, `45.2 KB`) + Variable Basic-Latin `Inter` (`Inter-Latin-VF.woff2`, `47.1 KB`) — **92.3 KB total in 2 files** (`<= 120 KB` cap)
> **Hard Guardrails:** `0 KB` default client JS (`client:visible` / `client:idle` only for tools), `CLS = 0`, Lighthouse 98–100, WCAG 2.1 AA/AAA, 100% logical RTL CSS (`ms-*`/`me-*`/`ps-*`/`pe-*`/`border-s-*`/`text-start`).

---

## 1. Typography, Variable Fonts & Numerals (`CLS = 0`)

- **Font Pairing (`@font-face` `unicode-range` partitioned):**
  - `Vazirmatn` (`public/fonts/Vazirmatn-Arabic-VF.woff2`, `font-weight: 400 800`): owns Arabic/Persian script, Persian digits (`۰-۹`), Persian punctuation (`،` `؟`), and ZWNJ (`U+200C-200E`) so half-space shaping never breaks.
  - `Inter` (`public/fonts/Inter-Latin-VF.woff2`, `font-weight: 400 800`): owns Basic Latin, financial digits, currency signs, ratios, and symbols (`U+0020-007E`, `U+00A0-00FF`, `U+2013-2014`, `U+2022`, `U+2026`, `U+20AC`, `U+2190-2193`, `U+2212`) — explicitly excluding `U+200C-200E`.
  - Both files are preloaded in `BaseLayout.astro` `<head>` with `crossorigin="anonymous"` and paired with metric-adjusted fallbacks (`Vazirmatn-Fallback`, `Inter-Fallback`) for `CLS = 0`.
- **Type Scale & Rhythm:**
  - Landing `h1`: `clamp(1.9rem, 3.6vw, 3.1rem)` · `line-height: 1.25` · `font-weight: 800`
  - Article `h1`: `clamp(1.65rem, 2.8vw, 2.45rem)` · `line-height: 1.32` · `font-weight: 800`
  - Section `h2`: `clamp(1.35rem, 1.9vw + 0.65rem, 1.95rem)` · `line-height: 1.35` · `font-weight: 700`
  - Body prose: `1rem` (`16px`) · `line-height: 1.9`
- **Owner-Approved Numeral & BiDi Standard:**
  - **Persian numerals (`۰–۹`)** in prose, counts, numbered lists, and Jalali dates (`۵ حساب`, `دی ۱۴۰۵` via UTC-safe `formatJalaliMonthYear()` in `src/lib/format.ts`).
  - **Latin tabular numerals (`0–9` + `.num-tabular`)** in financial figures, spreads, commissions, deposits, leverage ratios, lot sizes, and data tables (`$30`, `0.0`, `1:5000`, `0.10 lot`).
  - Wrap Latin/numeric financial tokens (`$30`, `1:5000`, `XAUUSD`, `T2023236`, `/go/...`) in `.ltr-isolate` (`direction: ltr; unicode-bidi: isolate; display: inline-block;`). Keep ISO `YYYY-MM-DD` in `<time datetime>` and JSON-LD.

---

## 2. Color Tokens (Direction A — WCAG 2.1 Verified)

Light-first editorial architecture across interior guides and comparison landings (`#FFFFFF` cards over `#F4F6F8` alternating bands and `#F0F6FA` hero wash), paired with a commanding **Deep Slate `#0F172A` flagship hero** exclusive to the homepage (`/`) plus surgical `#0F172A` closing CTA bands. Institutional Navy-Teal `#0B3B5B` structure and Deep Emerald `#047857` primary CTAs.

| Token (`@theme`) | Hex / Value | Usage | WCAG 2.1 Contrast |
| :--- | :--- | :--- | :--- |
| `--color-canvas` / `--color-surface` | `#FFFFFF` | Primary page canvas & elevated cards | `ink`: `17.85:1` (AAA) |
| `--color-surface-alt` | `#F4F6F8` | Alternating landing bands, article masthead, subtle boxes | `ink`: `16.4:1` (AAA) |
| `--color-hero-wash` | `#F0F6FA` | Light architectural split hero wash | `ink`: `16.3:1` (AAA) |
| `--color-dark` | `#0F172A` | Homepage flagship dark hero (`.band-dark-hero`) & surgical closing CTA bands | White text: `17.85:1` (AAA) |
| `--color-dark-surface` | `#1E293B` | Elevated card inside dark closing band | White text: `14.6:1` (AAA) |
| `--color-ink` | `#0F172A` | Primary headings & body ink | `17.85:1` (AAA on white) |
| `--color-ink-muted` | `#475569` | Secondary prose, captions, metadata, table headers | `7.58:1` (AAA on white) |
| `--color-ink-on-dark` / `--color-muted-on-dark` | `#FFFFFF` / `#CBD5E1` | Primary & secondary text on `#0F172A` | `17.85:1` / `12.2:1` (AAA) |
| `--color-brand` / `--color-brand-hover` | `#0B3B5B` / `#082D46` | Links, active nav, kickers, brand structure | `11.6:1` (AAA on white) |
| `--color-brand-soft` | `#EFF6FA` | Active nav pill & soft brand surface | `#0B3B5B`: `10.6:1` (AAA) |
| `--color-cta` / `--color-cta-hover` | `#047857` / `#065F46` | Primary action CTA buttons (Emerald) | White text: `5.48:1` (AA) / `7.68:1` (AAA) |
| `--color-cta-soft` | `#ECFDF5` | Verified highlight / subtle emerald tint | `#065F46`: `7.27:1` (AAA) |
| `--color-gold` / `--color-gold-soft` | `#92400E` / `#FEF3C7` | XAUUSD / popular badge / caution callouts | `6.37:1` (AA) |
| `--color-verified` / `--color-verified-soft` | `#047857` / `#ECFDF5` | Active accounts, verified status pills | `5.21:1` (AA) |
| `--color-caution` / `--color-caution-soft` | `#92400E` / `#FEF3C7` | Limited accounts, trader-impacting caveats | `6.37:1` (AA) |
| `--color-warning` / `--color-warning-soft` | `#BE123C` / `#FFF1F2` | Regulatory warnings, discontinued status | `5.83:1` (AA) |
| `--color-hairline` / `--color-hairline-strong` | `#E2E8F0` / `#CBD5E1` | 1px dividers, card borders, table rules | — |

---

## 3. Page Archetypes & Core Layouts (`max-w-[75rem]`)

- **Unified Spine (`max-w-[75rem]`):** Sticky header (`rgba(255,255,255,0.97)` frosted opacity so KPIs never bleed through), content bands, and 12-col footer align on the exact `1200px` outer grid.
- **Sticky Navigation (`BaseLayout.astro`):** Clean 2-tone `BrandMark` + `آلپاری بروکر` (no defensive subtitle), 4 zero-JS categorized dropdown groups (`حساب‌های آلپاری`, `اسپرد و هزینه‌ها`, `ثبت‌نام و واریز`, `اعتبار و مقایسه`), and 1 internal tool CTA pill (`حساب‌یاب سریع` -> `/guides/alpari-accounts#account-finder` — never `/go/*` in global chrome so trust pages stay affiliate-free).
- **Homepage Flagship Portal (`src/pages/index.astro`):** Distinct from interior decision landings — opens with `.band-dark-hero` (`#0F172A`) + live telemetry panel, followed by an honest Pros/Caveats verdict band, compact 4-account showcase, 4-pillar topic directory covering all live flagship pages, native `<details>` FAQ accordion, and closing CTA band.
- **`DecisionLandingLayout.astro` (`archetype: 'decision-landing'`):** Full-bleed `max-w-[75rem]` layout for flagship pillar & comparison landings — Light split hero (`.band-light-hero`), clean Jalali freshness chip (`به‌روزرسانی دی ۱۴۰۵`), optional horizontal section-jump strip (NO 4-col sidebar TOC), full-width tables/widgets without clipping, collapsed `<SourcesBox />` drawer, and full JSON-LD `@graph`.
- **`ArticleLayout.astro` (`archetype: 'tactical-guide'`):** Compact light `#F4F6F8` masthead (never heavy dark mobile slab), slim H2-only sticky desktop TOC, Jalali display dates, breakout-safe tables, and collapsed `<SourcesBox />` drawer.
- **No Default Essay Mold (Per-Page Importance Rule):** Before authoring any new page or refresh, explicitly choose `archetype` based on search intent and commercial importance:
  - **High-importance pillar & comparison pages** (`decision-landing`): design custom visual bands, comparison cards, static/interactive data bars, zero-dependency interactive widgets (when helpful and verified), and matched contextual CTAs.
  - **Calculator / utility pages** (`tool-hub` — Wave 2): tool-first viewport #1 above benchmarks and FAQs.
  - **Narrow how-to / single-account pages** (`tactical-guide`): crisp scannable steps, quick-facts card, and natural CTAs without bloat.
- **Strict Logical RTL & Tailwind v4 `.prose` Hygiene:** Zero physical `ml-`/`mr-`/`pl-`/`pr-`/`left`/`right`. All `.prose` RTL overrides live outside `@layer components` (in `@layer utilities` after `@plugin "@tailwindcss/typography"`) with `font-style: normal` on blockquotes and `content: none` on `code::before`/`code::after`.

---

## 4. BrandMark, Trust Components & Conversion Rules

- **Approved BrandMark (`BrandMark.astro` & `public/favicon.svg` — Framed Prism Peaks):** Owner-preferred Deep Slate `#0F172A` rounded-square badge (matched to Direction A `--color-ink`/`--color-dark`) housing 3 stacked faceted tricolor zigzag peaks (green `#00C820`/`#00FF27`, violet `#5D00AD`/`#8A1CFF`, orange `#C83E00`/`#FF5900`) — sharp at `16px` favicon and `28–34px` header. Paired strictly with our independent Persian brand title «آلپاری بروکر» and mandatory `SITE.disclaimer` in every footer (never hotlink external broker images).
- **Collapsed `SourcesBox.astro`:** Native `<details>` drawer (`منابع رسمی این صفحه (دی ۱۴۰۵ · N منبع)`) keeping every clickable primary `<a>` link in static SSR DOM (100% `seo-audit.mjs` citation parity) + subtle footer links to `/editorial-policy` and `/contact#report-error`. Full AI/methodology statement lives once on `/editorial-policy`.
- **Single-Page Disclosure Rule:** Keep affiliate/financial transparency consolidated solely on `/affiliate-disclosure` (linked subtly as «شفافیت و قوانین» in the footer) — do NOT repeat 1-line affiliate disclosure banners on the homepage, articles, or hub pages.
- **Footer (`BaseLayout.astro`):** 12-col aligned 4-column `#F4F6F8` footer (Brand intro | حساب‌ها و هزینه‌ها | شروع، واریز و اعتبار | درباره آلپاری بروکر with the 4 trust routes) plus ONE dignified `SITE.disclaimer`. Never place decorative raster backgrounds behind footer links or disclaimer text.

---

## 5. Editorial Visual Identity & Zero-JS Icon System (v2.2)

To differentiate topic pillars, interior decision landings, and guides visually without sacrificing `0 KB` client JS, `CLS = 0`, WCAG AAA contrast, or mobile/Iran-network load speed:

### 5.1 Nano Banana Visual Art Direction («Architectural Glass & Slate»)
- **Unified Material & Lighting DNA:** Minimalist institutional fintech 3D editorial sculptures crafted from **matte deep navy-slate (`#0B3B5B` / `#0F172A`)**, **frosted translucent glass**, and **refined deep emerald (`#047857`)** glass accents (plus brushed warm gold `#D97706` strictly for XAUUSD / precious-metal topics), photographed on clean cool ice-white (`#F0F6FA`) for interior visuals or deep midnight slate (`#0F172A`) for dark hero/closing bands.
- **Hard Visual Exclusions:** Zero text, zero numbers, zero currency signs, zero broker logos, zero UI screenshots, zero human faces/hands, and zero neon chart clichés.
- **Asset Delivery (`astro:assets` `<Picture>`):**
  - Store all source artworks under `src/assets/visuals/*.jpg` and register them centrally in `src/data/visuals.ts` (`TopicVisualId`).
  - Render via `src/components/TopicArtwork.astro` using Astro `<Picture formats={['avif', 'webp']} />` with explicit intrinsic dimensions, `decoding="async"`, `fetchpriority="high"` (with `loading="eager"`) **only** for above-the-fold hero visuals, and `loading="lazy"` (without `fetchpriority="low"`) for below-the-fold visuals.
  - Maintain `public/og-default.png` (`1200×630`) aligned with the dark architectural identity for OpenGraph and JSON-LD `Article.image`.
- **Strategic Placement Restraint (Where to Use vs. Where to Avoid):**
  - **Use:** Subtle masked ambient glass artwork in Homepage `.band-dark-hero` & `.band-dark-closing` (positioned on the RTL end side so white typography stays `> 14:1`), topic-specific visual header strips integrated into `DecisionLandingLayout` hero-aside cards, framed masthead thumbnails in `ArticleLayout` tactical guides, and topic thumbnails in `HomeTopicDirectory`, `/guides`, and `/comparisons`.
  - **Avoid:** Never place raster backgrounds behind the footer, behind prose paragraphs, behind data tables, or above the fold on `/tools/*` (tool-first Viewport #1 stays uncluttered).

### 5.2 Unified Zero-JS SVG Icon System (`src/components/Icon.astro`)
- **Style Spec:** Curated Lucide/Tabler-style institutional fintech stroke icons (`viewBox="0 0 24 24"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"`, `stroke="currentColor"`).
- **Zero-Bloat Architecture:** Pure server-rendered `.astro` inline SVG component (`0 KB` client JS, zero external icon fonts, zero HTTP requests, `CLS = 0`). Decorative icons default to `aria-hidden="true"` and `focusable="false"`.
- **Semantic Usage:** Consistent 16–20px icons across categorized header dropdowns, mobile navigation, homepage KPI cards & quick actions, Pros/Caveats verdict lists, account tier badges, topic clusters, tool cards, `SourcesBox`, and subtle directional arrows (`arrow-left` in RTL).


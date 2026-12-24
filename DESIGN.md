# DESIGN.md — Visual & UX Design System (v3.0 — Obsidian Alpine Editorial)

> **Status:** Owner-Approved & Locked (v3.0 — `2026-12-24`)
> **Direction:** **Obsidian Alpine Editorial** — harmonized directly with Alpari's iconic matte obsidian `#141416` + tricolor faceted alpine peaks (`#00D624` / `#7A00D8` / `#F25400`), paired with Alpari Flame Vermilion (`#C83E00`) actions, crisp monochrome light editorial interior surfaces, a strict 3-Tier CTA Hierarchy, and SSR **Obsidian Financial Data-Plates**.
> **Fonts:** Self-hosted Variable `Vazirmatn` (`Vazirmatn-Arabic-VF.woff2`, `45.2 KB`) + Variable Basic-Latin `Inter` (`Inter-Latin-VF.woff2`, `47.1 KB`) — **92.3 KB total in 2 files** (`<= 120 KB` cap).
> **Hard Guardrails:** `0 KB` default client JS (`client:visible` / `client:idle` only for tools), `CLS = 0`, Lighthouse 98–100, WCAG 2.1 AA/AAA, 100% logical RTL CSS (`ms-*`/`me-*`/`ps-*`/`pe-*`/`border-s-*`/`text-start`).

---

## 1. Typography, Variable Fonts & Numerals (`CLS = 0`)

- **Partitioned `@font-face` (`src/styles/global.css`):**
  - `Vazirmatn` (`font-weight: 400 800`): owns Arabic/Persian script, Persian digits (`۰–۹`), Persian punctuation (`،` `؟`), and ZWNJ (`U+200C–200E`) so half-space shaping never breaks.
  - `Inter` (`font-weight: 400 800`): owns Basic Latin, financial digits, currency signs, ratios, and symbols (`U+0020–007E`, `U+00A0–00FF`, dashes, `€`, arrows, minus) — explicitly excluding `U+200C–200E`.
  - Preloaded in `BaseLayout.astro` `<head>` with `crossorigin="anonymous"` and paired with metric-adjusted fallbacks (`Vazirmatn-Fallback`, `Inter-Fallback`) for `CLS = 0`.
- **Type Scale & Rhythm:**
  - Landing `h1`: `clamp(1.9rem, 3.6vw, 3.05rem)` · `line-height: 1.24` · `font-weight: 800`
  - Article `h1`: `clamp(1.65rem, 2.8vw, 2.45rem)` · `line-height: 1.32` · `font-weight: 800`
  - Section `h2`: `clamp(1.35rem, 1.9vw + 0.65rem, 1.95rem)` · `line-height: 1.35` · `font-weight: 700`
  - Body prose: `1rem` (`16px`) · `line-height: 1.9`
- **Numeral & BiDi Standard:**
  - **Persian numerals (`۰–۹`)** in prose, counts, numbered lists, and Jalali dates (`۵ حساب`, `دی ۱۴۰۵` via `formatJalaliMonthYear()`).
  - **Latin tabular numerals (`0–9` + `.num-tabular`)** in financial specs, spreads, commissions, deposits, leverage ratios, and tables (`$30`, `0.0`, `1:5000`).
  - Wrap Latin/numeric financial tokens (`$30`, `1:5000`, `XAUUSD`, `T2023236`, `alpariforexfa.org`) in `.ltr-isolate` (`direction: ltr; unicode-bidi: isolate; display: inline-block;`). Keep ISO `YYYY-MM-DD` strictly in `<time datetime>` and JSON-LD.

---

## 2. Color System & Anti-Soodup Isolation (WCAG 2.1 Verified)

**Anti-Soodup Brand Isolation Rules (Strict — Zero Exceptions):**
- **ZERO blue-slate dark surfaces** (never `#0B1220` or `#0F172A` navy/slate dark heroes).
- **ZERO teal/emerald radial glows or emerald CTA buttons** (green `#15803D` / `#4ADE80` is restricted strictly to verified status pills and multi-series chart data cues).
- **ZERO background square or dot grids** on heroes, mastheads, or cards.
- **ZERO generic SaaS purple washes** on light headers or sections.
- **90 / 8 / 2 Restraint Rule:** Keep ~90% of light UI crisp monochrome obsidian/white/alabaster (`#111113`, `#FFFFFF`, `#F6F6F8`), ~8% semantic status indicators, and ~2% Alpari Flame Vermilion (`#C83E00` / `#B53700`).

| Token (`@theme`) | Hex / Value | Usage | WCAG 2.1 Contrast |
| :--- | :--- | :--- | :--- |
| `--color-dark` | `#111113` | Pure matte obsidian Homepage Dark Hero & Closing CTA Band | `#FFFFFF`: `18.86:1` (AAA) |
| `--color-dark-surface` | `#1A1A1E` | Elevated dark hero telemetry card & dark plate panels | `#FFFFFF`: `17.35:1` (AAA) |
| `--color-dark-tile` | `#141416` | Inner dark KPI tiles, Data-Plate canvas & `BrandMark` fill | `#FFFFFF`: `18.30:1` (AAA) |
| `--color-ink-on-dark` / `--color-muted-on-dark` | `#FFFFFF` / `#B4B4BE` | Primary & secondary copy on obsidian surfaces | `18.86:1` / `9.17:1` (AAA) |
| `--color-hairline-dark` | `rgba(255, 255, 255, 0.10)` | Crisp subtle dividers on obsidian (hover `0.22`) | — |
| `--color-canvas` / `--color-surface` | `#FFFFFF` | Light editorial canvas & cards | `ink`: `18.86:1` (AAA) |
| `--color-surface-alt` | `#F6F6F8` | Neutral alabaster alternating bands & boxes (zero color cast) | `ink`: `17.47:1` (AAA) |
| `--color-hero-wash` | `#F4F4F6` | Neutral split masthead wash for interior pages (zero grid) | `ink`: `17.10:1` (AAA) |
| `--color-ink` / `--color-ink-muted` | `#111113` / `#52525B` | Primary headings & secondary prose/metadata | `18.86:1` / `7.73:1` (AAA) |
| `--color-cta` / `--color-cta-hover` | `#C83E00` / `#A83300` | Tier-1 Primary CTA (Alpari Flame Vermilion) | `#FFFFFF`: `5.07:1` (AA) / `6.69:1` (AA+) |
| `--color-brand` / `--color-brand-hover` | `#B53700` / `#9A2F00` | Tier-3 links, kickers, active indicators on light | `5.98:1` (AA+) / `7.55:1` (AAA) |
| `--color-brand-soft` / `--color-cta-soft` | `#FFF4EE` | Subtle warm-ember active nav pills & highlight tints | `#B53700`: `5.53:1` (AA) |
| `--color-brand-on-dark` | `#FF7A33` | Tier-3 inline links & highlights on `#111113` | `7.26:1` (AAA) |
| `--color-prism-green` / `-violet` / `-orange` | `#00D624` / `#7A00D8` / `#F25400` | `BrandMark.astro`, `3px` `.prism-bar`, multi-series charts ONLY | Decorative / Data cues |
| `--color-verified` / `-soft` | `#15803D` / `#F0FDF4` | Active/verified status pills ONLY (`#4ADE80` on dark = `9.96:1`) | `4.79:1` (AA) |
| `--color-gold` / `--color-caution` | `#92400E` / `#FEF3C7` | Popular badge, XAUUSD accent, trader caveats | `6.37:1` (AA) |
| `--color-warning` / `-soft` | `#BE123C` / `#FFF1F2` | 50% stop-out, discontinued Nano, regulatory risk | `5.72:1` (AA) |
| `--color-hairline` / `--color-hairline-strong` | `#E4E4E7` / `#D4D4D8` | 1px dividers, card borders, table rules | — |

---

## 3. Strict 3-Tier CTA Hierarchy (MAX 1 Solid Primary per Viewport)

**Golden Rule:** Never render two or more identical solid primary buttons competing in the same viewport or card grid. All CTAs use `.btn-primary` (`.btn-emerald` kept strictly as backward-compatible CSS alias), `.btn-secondary` (`.btn-outline` alias), `.btn-dark-secondary`, `.btn-tertiary`, and `AffiliateLink.astro` (`primary`, `secondary`, `dark-primary`, `dark-secondary`, `inline`):

1. **Tier 1 — Primary (Solid Vermilion `#C83E00` + `#FFFFFF`):**
   - Strictly limited to: (a) Page hero main action, (b) **ONLY the single `featured`/`popular` card (`Standard MT4 / MT5`)** in `HomeAccountsStrip.astro` and `AccountCardsGrid.astro`, (c) `ClosingCtaBand.astro` main affiliate action, (d) #1 Featured Guide card on `/guides`, and (e) primary calculator submit/CTA.
2. **Tier 2 — Secondary (Neutral Outline / Tonal Snap-to-Obsidian):**
   - Light surface: `border border-hairline-strong bg-surface text-ink hover:border-dark hover:bg-dark hover:text-ink-on-dark`.
   - Dark surface: `border border-white/20 bg-white/[0.06] text-ink-on-dark hover:border-white/35 hover:bg-white/[0.12]`.
   - Required for: **Sticky Header CTA** (`BaseLayout.astro` calm tonal pill `border-dark/15 bg-surface-alt`), secondary hero CTA, non-featured account cards (`Micro`, `ECN`, `Pro ECN`), and secondary hub callout banners (e.g., `/comparisons` live-comparator box).
3. **Tier 3 — Tertiary (Bold Text Link + RTL `arrow-left`, Zero Pill Fill):**
   - Light: `text-brand hover:text-brand-hover` | Dark: `text-brand-on-dark hover:text-[#FFA06B]`.
   - Required for: `HomeAccountsStrip.astro` bottom Nano bar link, all non-featured guide cards on `/guides`, `HomeTopicDirectory.astro` rows, and inline hero affiliate links.
4. **Account Card Alignment Rule:** Place each card's icon + status badge on a dedicated top micro-row above a clean single-line `<h3>` + platform line so deposit boxes (`$30 / $100 / $300 / $500`) align on the exact same horizontal baseline across 4-column rows.

---

## 4. Brand Identity, Layouts & Legal Independence (`max-w-[75rem]`)

- **Sticky White Header (`BaseLayout.astro`):** Crisp frosted white (`rgba(255,255,255,0.97)`) + `1px solid #E4E4E7` hairline creating a sharp editorial seam directly into the Matte Obsidian Dark Hero. Contains `BrandMark` + `آلپاری بروکر`, 4 zero-JS categorized dropdowns, and 1 calm Tier-2 tonal utility pill (`حساب‌یاب سریع` -> `/guides/alpari-accounts#account-finder`; never `/go/*` in global chrome).
- **Obsidian Brand Identity (`BrandMark.astro`, `public/favicon.svg`, `public/og-default.png`):**
  - `BrandMark.astro` & `public/favicon.svg`: Matte obsidian `#141416` rounded-square badge (`stroke="rgba(255,255,255,0.12)"`) housing 3 stacked faceted tricolor alpine peaks (`#00B81D/#00E626`, `#5900A6/#8600F5`, `#C43E00/#FF5900`).
  - `public/og-default.png` (`1200×630`): Matching Matte Obsidian `#141416` + 3-Peak Prism identity rendered with self-hosted `Vazirmatn` + `Inter` and independent Persian reference label (zero 3D glass cubes).
  - Never hotlink broker images/logos; always pair with «آلپاری بروکر» and mandatory `SITE.disclaimer` in every page footer. Single-page affiliate transparency stays consolidated on `/affiliate-disclosure`.
- **Homepage Flagship (`src/pages/index.astro`):** Opens with Matte Obsidian `.band-dark-hero` (`HomeDarkHero.astro` — `#111113 -> #141416`, subtle 4.5% white faceted alpine ridge SVG, `BrandMark` eyebrow pill `rounded-2xl sm:rounded-full`, `#1A1A1E` live telemetry card crowned by `3px` `.prism-bar`, `#4ADE80` Iran-active pill, `#141416` KPI tiles), transitions into crisp light editorial bands (`HomeVerdictBand`, `HomeAccountsStrip`, `HomeTopicDirectory`, FAQ), and closes symmetrically with `.band-dark-closing` (`ClosingCtaBand.astro`).
- **Interior Archetypes:** `DecisionLandingLayout.astro` (`decision-landing`, full-bleed bands + horizontal jump strip) and `ArticleLayout.astro` (`tactical-guide`, slim H2-only sticky TOC) both use clean neutral `.band-light-hero` (`#F4F4F6 -> #FFFFFF`), collapsed `<SourcesBox />`, and unlayered logical RTL `.prose` overrides.

---

## 5. Obsidian Financial Data-Plates Architecture (`0 KB` JS, `CLS = 0`)

All 8 site topics (`accounts`, `gold`, `spreads`, `funding`, `onboarding`, `regulation`, `access`, `comparison`) use ONE unified visual system: **Matte Obsidian Financial Data-Plates** rendered purely via SSR Astro/SVG/CSS.

### 5.1 File & Interface Contract
- `src/data/visuals.ts`: Exports `TopicVisualId`, `TOPIC_VISUALS` (`kind: 'data-plate'`, icon, badgeClass, Persian `alt`), `resolveRouteVisualId`, `CLUSTER_ICONS`, and `NAV_ITEM_ICONS`.
- `src/components/TopicArtwork.astro`: Public entry point accepting `{ visual: TopicVisualId; variant?: 'hero' | 'card'; alt?: string; decorative?: boolean; class?: string; ... }`, delegating to `src/components/visuals/TopicDataPlate.astro`.
- `src/components/visuals/DataPlateShell.astro`: Shared Matte Obsidian (`#141416`) container with `3px` top prism/topic gradient bar, subtle monochrome alpine ridge watermark, `18px` inline `BrandMark` + kicker header, `role="img"` + descriptive Persian `aria-label`, `min-h-full w-full min-w-0 flex-1 self-stretch`, `min-h-[245px]` (`hero`) / `min-h-[220px]` (`card`), and optional compact footer slot.
- `src/components/visuals/plates/*.astro`: 8 bespoke SSOT-bound plates (`AccountsPlate`, `GoldPlate`, `SpreadsPlate`, `FundingPlate`, `OnboardingPlate`, `RegulationPlate`, `AccessPlate`, `ComparisonPlate`).

### 5.2 Hard Visual & Placement Guardrails (Mandatory for All Future Specs)
1. **100% Live SSOT Data:** Every deposit, spread, commission, fee, license ID, server name, and date inside a plate MUST read from `src/data/alpari.json` or `src/lib/alpari-math.ts`. Never hardcode numbers or unlisted details (e.g., never hardcode `TRC20` when `networksPubliclyListed: false`).
2. **Banned Visual Anti-Patterns:** ZERO unrelated stock photos, ZERO AI 3D glass/CGI objects, ZERO empty geometric wireframes, ZERO `<h1>`–`<h6>` heading tags inside `role="img"` plates, and ZERO client-side chart JS bundles.
3. **Zero Aspect-Ratio Clipping (`w-full min-w-0` Rule):** NEVER wrap pure-SSR `TopicArtwork` Data-Plates in rigid `aspect-[16/10]` or `aspect-[16/9]` containers — combining `min-h` with `aspect-*` forces `>390px` intrinsic widths that blow out 390px RTL mobile grids and clip plate footers vertically. Always place `min-w-0` on grid columns and wrap `TopicArtwork` in natural-height `visual-frame w-full min-w-0` (using `flex w-full min-w-0 md:min-h-[305px]` on 2-column hub cards for balanced rows with zero clipping).
4. **Approved Placement Map:**
   - **No cramped thumbnails:** Keep `HomeTopicDirectory.astro` free of `TopicArtwork` (use `40×40` obsidian icon badges + crisp typography).
   - **Hero Data-Plates (`guides/[id].astro`, `comparisons/[id].astro`, `ArticleLayout.astro`):** Unobstructed `lg:col-span-5` `variant="hero"` plate without stacking duplicate 4-tile KPI boxes directly beneath it.
   - **Hub Grids (`guides/index.astro`, `comparisons/index.astro`):** Featured #1 guide in wide `7/5` showcase (`variant="hero"`) + remaining guides in a `md:grid-cols-2` grid (`variant="card"`, Tier-3 links); `/comparisons` hero-aside pairs natural-height `variant="hero"` plate above its 3-row hub status `<dl>`.

---

## 6. Unified Zero-JS SVG Icon System (`src/components/Icon.astro`)

- Institutional stroke icons (`viewBox="0 0 24 24"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"`, `stroke="currentColor"`), pure SSR inline SVG (`0 KB` JS, `aria-hidden="true"`, `focusable="false"`).

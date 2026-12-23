# DESIGN.md — Visual & UX Design System

> **Status:** Approved & Finalized (Phase 1 — `2026-12-22`)
> **Direction:** Deep Contrast + Alpari 2026 Real Brand Harmony (Minimalist Landing + Editorial Hub)
> **Primary Font:** Self-hosted `Samim` (`public/fonts/Samim-{Regular,Medium,Bold}.woff2`)
> **Hard Guardrails:** `0 KB` default client JS, `CLS = 0`, Lighthouse 98–100, WCAG 2.1 AA/AAA, 100% logical RTL CSS (`ms-*`/`me-*`/`ps-*`/`pe-*`/`border-s-*`/`text-start`).

---

## 1. Typography & Fonts (`CLS = 0`)

- **Font Family:** Self-hosted `Samim` (SIL OFL) in 3 weights (`400`, `500`, `700`) located in `public/fonts/`:
  - `/fonts/Samim-Regular.woff2` (`400`) — preloaded in `BaseLayout.astro` `<head>`
  - `/fonts/Samim-Medium.woff2` (`500`)
  - `/fonts/Samim-Bold.woff2` (`700`) — preloaded in `BaseLayout.astro` `<head>`
- **Zero-CLS Strategy:** `font-display: swap` paired with a metric-adjusted `@font-face` fallback (`Samim-Fallback` with `size-adjust: 102%`, `ascent-override: 96%`, `descent-override: 32%`, `line-gap-override: 0%`) so font swap causes zero vertical shift.
- **Scale & Rhythm:**
  - Landing `h1`: `clamp(2rem, 3.8vw, 3.25rem)` · `line-height: 1.25` · `font-weight: 700`
  - Article `h1`: `clamp(1.75rem, 3vw, 2.65rem)` · `line-height: 1.3` · `font-weight: 700`
  - Section `h2`: `clamp(1.4rem, 2vw + 0.7rem, 2.05rem)` · `line-height: 1.35` · `font-weight: 700`
  - Body prose: `1rem` (`16px`) · `line-height: 1.85` (mandatory for Persian readability)
- **Numerals & BiDi:**
  - Apply `.num-tabular` (`font-variant-numeric: tabular-nums`) to all spreads, commissions, deposits, ratios, and dates.
  - Wrap LTR codes/tickers/ratios/ISO dates (`1:5000`, `EURUSD_i`, `T2023236`, `ALPARI500`, `2026-12-22`) in `.ltr-isolate` (`direction: ltr; unicode-bidi: isolate; display: inline-block;`).

---

## 2. Color Tokens (Tailwind v4 `@theme` — WCAG 2.1 AA/AAA Verified)

90% crisp pure white (`#FFFFFF`) and whisper neutral (`#F8F8F9`), paired with Alpari's 2026 deep midnight navy (`#02091D`) hero/contrast bands and restrained prism semantic accents:

| Token (`@theme`) | Hex / Value | Usage | WCAG 2.1 Contrast |
| :--- | :--- | :--- | :--- |
| `--color-dark` | `#02091D` | Deep contrast hero, article header, closing band | White text: `19.82:1` (AAA) |
| `--color-dark-surface` | `#111827` | Elevated cards inside dark bands | White text: `17.74:1` (AAA) |
| `--color-ink-on-dark` | `#FFFFFF` | Primary text on `--color-dark` | `19.82:1` (AAA) |
| `--color-muted-on-dark` | `#B8C2D6` | Secondary text/meta on `--color-dark` | `11.07:1` (AAA) |
| `--color-neon-dot` | `#00FF27` | **Dark-surface-only** live status micro-dot (never on light!) | `14.47:1` (AAA on `#02091D`) |
| `--color-canvas` / `--color-surface` | `#FFFFFF` | Primary page background & cards | `ink`: `19.82:1` (AAA) |
| `--color-surface-alt` | `#F8F8F9` | Alternating landing bands & summary boxes | `ink`: `18.68:1` (AAA) |
| `--color-ink` | `#02091D` | Primary text on light surfaces | `19.82:1` (AAA) |
| `--color-ink-muted` | `#4B5563` | Captions, metadata, table headers | `7.56:1` (AAA on white) / `7.12:1` (AAA on alt) |
| `--color-primary` / `--color-primary-hover` | `#02091D` / `#1A2238` | Primary pill CTA on light (`/go/[slug]`) | White text: `19.82:1` / `15.79:1` (AAA) |
| `--color-violet` / `--color-violet-soft` | `#5D00AD` / `#F5EEFF` | Section kickers, cluster tags, disclosure border | `10.15:1` (AAA) / `8.97:1` (AAA) |
| `--color-verified` / `--color-verified-soft` | `#166534` / `#ECFDF5` | Active accounts, verified status | `6.77:1` (AA) |
| `--color-caution` / `--color-caution-soft` | `#AF3F00` / `#FFF4ED` | Limited accounts, EN/FA discrepancy callouts | `5.49:1` (AA) |
| `--color-warning` / `--color-warning-soft` | `#B91C1C` / `#FEF2F2` | Regulatory warnings, withdrawn/discontinued status | `5.91:1` (AA) |
| `--color-hairline` / `--color-hairline-strong` | `rgba(2,9,29,0.08)` / `rgba(2,9,29,0.15)` | 1px subtle dividers, card borders, table rules | — |

---

## 3. Layout & RTL Logical Grid

- **Full-Bleed Bands:** `<main id="main-content">` has no outer width restriction so `<section>` bands alternate cleanly across `canvas`, `surface-alt`, and `dark`.
- **Unified Desktop Spine (`max-w-[75rem]` / `1200px`):** Every page (landing, article, comparison, and trust pages) aligns its header, hero, content, and 12-column footer to the exact same `max-w-[75rem]` outer grid — **never** render an isolated narrow centered `68ch` column floating on desktop.
- **Full Article & Editorial Grid (`ArticleLayout.astro` + trust pages):** Deep Contrast 12-column header (`lg:col-span-8` title/intro + `lg:col-span-4` hairline metadata rail) above a full-width `max-w-[75rem]` 12-column body (`lg:col-span-8` generous reading column + `lg:col-span-4` sticky hairline TOC & facts rail), collapsing cleanly to 1 column on mobile.
- **Strict Logical CSS:** Use ONLY `ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`, `border-s-*`, `border-e-*`, `margin-inline`, `padding-inline`, `border-inline-start`. Zero physical `left`/`right`/`ml-*`/`mr-*`/`pl-*`/`pr-*`.

---

## 4. Flexible 6-Band Grammar & Anti-Boxy Editorial Patterns

- **Locked for Site-Wide Unity (DNA):** Color tokens & WCAG ratios, self-hosted `Samim` + `1.85` line-height + `tabular-nums` + `.ltr-isolate`, frosted-glass sticky header, 12-column aligned independent footer (`SITE.disclaimer`), `<SourcesBox />`, `<AffiliateDisclosure />`, status pill semantics, hairline `1px` borders, and `/go/[slug]` pill CTA hierarchy.
- **Anti-Boxy Editorial Craft:** Avoid stacking repetitive plain gray rounded boxes (`rounded-2xl bg-surface-alt`) inside articles or operational breakdowns. Prefer architectural horizontal hairlines (`divide-y divide-hairline`), numbered section headers (`01`, `02`, `03`), specification ledger rows, and lightweight `border-s-2` callout rails (matching the Stripe/Wise precision of the hero and data tables).
- **Free per Page:** Band order, alternating `canvas` / `surface-alt` / `dark` rhythm, split specification ledgers, comparison spotlights, and mixing landing bands above 12-column editorial sections.
- **Zero-JS Primitives:**
  - `.table-scroll` + `.data-table`: Stripe/Wise-style borderless horizontal-rule table with mobile scroll; discontinued rows (`Nano MT4`) stay full opacity (`text-ink-muted bg-surface-alt`) to guarantee AAA contrast.
  - Native `<details>` / `<summary>` styled via `.faq-item` for FAQs and EN/FA discrepancy notes.
  - `.band-dark-hero`: `#02091D` with whisper-subtle radial ambient glow (`rgba(124,0,255,0.14)` + `rgba(0,255,39,0.06)`).

---

## 5. Brand Identity, Independence & Conversion Rules

- **Approved Brand Emblem (`BrandMark.astro` & `public/favicon.svg`):** Framed Prism Peaks — sleek `#02091D` rounded-square badge housing 3 stacked faceted tricolor zigzag peaks (green, violet, orange) paired with our independent title «راهنمای آلپاری — مرجع مستقل آموزشی» and mandatory `SITE.disclaimer` in every footer. Never hotlink external broker images in `src/`.
- **Conversion & Disclosure:** Place Answer-First summary above the fold; route every broker CTA exclusively via `<AffiliateLink />` (`/go/[slug]?src=<placement>`, `rel="nofollow sponsored noopener"`); pair commercial sections with `<AffiliateDisclosure />` and `<SourcesBox />`.

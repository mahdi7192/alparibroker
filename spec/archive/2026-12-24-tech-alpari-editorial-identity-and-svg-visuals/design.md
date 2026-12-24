# Technical Design: Alpine Prism Editorial (v2.3)

## 1. Color Token Migration (`src/styles/global.css`)
- `--color-brand`: `#163A7A` (Alpari Royal Blue, `10.9:1` AAA on white)
- `--color-brand-hover`: `#0F2A5C` (`13.8:1` AAA)
- `--color-brand-soft`: `#EEF3FC`
- `--color-cta`: `#1D4ED8` (Alpari Cobalt CTA, `6.70:1` AA+ with white text)
- `--color-cta-hover`: `#1E40AF` (`8.59:1` AAA)
- `--color-cta-soft`: `#EFF6FF`
- `--color-surface-alt`: `#F6F8FC`
- `--color-hero-wash`: `#F3F6FD`
- `--color-dark`: `#0F1F44` (Deep Alpari Royal Navy for closing CTA bands only; zero emerald tint)
- `--color-dark-surface`: `#162B5A`
- Surgical Prism accent tokens (`--color-prism-green: #00A81C`, `--color-prism-violet: #6D28D9`, `--color-prism-orange: #EA580C`) and `.prism-bar` (`3px` tricolor accent line).

## 2. Homepage Light Editorial Hero (`src/components/home/HomeDarkHero.astro`)
- Replace `.band-dark-hero` slab with `.band-alpine-hero` (light `#F7F9FE` -> `#FFFFFF` with subtle `36px` architectural grid + faint vector alpine peak line-art backdrop).
- Render `آلپاری در یک نگاه` as an elevated crisp white telemetry card with a `3px` `.prism-bar` top accent edge, Royal Blue icons, and clean tabular figures.
- Keep `ClosingCtaBand.astro` in Deep Alpari Royal Navy (`#0F1F44`) with a crisp `.prism-bar` top edge and zero raster backdrop.

## 3. Zero-JS Swiss SVG Micro-Visuals (`src/components/TopicArtwork.astro` & `src/data/visuals.ts`)
- Remove all 9 raster files in `src/assets/visuals/*.jpg`.
- Render 8 bespoke `viewBox="0 0 480 270"` (`16:9`) inline SVG schematics (`accounts`, `gold`, `spreads`, `funding`, `onboarding`, `regulation`, `access`, `comparison`) with `role="img"` and Persian `aria-label` (or `aria-hidden="true"` when `decorative={true}`).
- Maintain exact prop compatibility (`visual`, `alt`, `decorative`, `priority`, `widths`, `sizes`, `class`, `pictureClass`) so all existing layouts and hubs work cleanly without layout shift (`CLS = 0`).

## 4. Budgets & Guardrails
- `0 KB` client JS added.
- `CLS = 0` preserved (`aspect-[16/9]` containers + fixed `viewBox`).
- 100% logical RTL CSS (`ms-*`, `me-*`, `ps-*`, `pe-*`).
- Zero brand isolation leaks; `SITE.disclaimer` intact in every footer.

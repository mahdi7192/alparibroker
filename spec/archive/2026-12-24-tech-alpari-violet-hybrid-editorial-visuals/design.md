# Technical Design: Design System v2.4 (Refined Alpari Violet + Hybrid Photo & Mini-UI Visuals)

## 1. Color & Surface Tokens (`src/styles/global.css`)
- `--color-brand`: `#4C1D95` (Refined Alpari Deep Violet from `BrandMark.astro` `#5D00AD`)
- `--color-cta`: `#5B21B6` / `--color-cta-hover`: `#4C1D95`
- `--color-dark`: `#1A1033` (Deep Aubergine-Ink for closing CTA band only)
- Removed `.band-alpine-hero-grid` completely.
- Added `.stripe-mesh-*` soft violet-to-warm-peach mesh washes for Stripe-style mini-UI cards.

## 2. Hybrid Visual Architecture (`TopicArtwork.astro`)
- **Photo Topics (`accounts`, `gold`, `regulation`, `access`):** Rendered via Astro `<Picture formats={['avif', 'webp']} />` from `src/assets/visuals/photo-*.jpg` with explicit intrinsic aspect ratios (`16:9`), `decoding="async"`, `fetchpriority="high"` only when `priority="high"`.
- **Live Mini-UI Topics (`spreads`, `funding`, `onboarding`, `comparison`):** Rendered via `src/components/visuals/StripeMiniUi.astro` using pure server-rendered HTML/CSS + live verified figures from `src/data/alpari.json` (`0 KB` client JS, `CLS = 0`).
- **Compact Thumbnail Handling:** When `TopicArtwork` is rendered in small cards (`HomeTopicDirectory` `112×64`), photo topics show full-bleed editorial photography and mini-UI topics gracefully scale or show compact readable pills without clipping.

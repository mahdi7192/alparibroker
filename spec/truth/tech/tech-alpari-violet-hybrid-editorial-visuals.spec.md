---
specId: tech-alpari-violet-hybrid-editorial-visuals
track: tech
changeType: tech-design
status: live
lastVerified: 2026-12-24
---

# Alpari Refined Violet Palette, Grid-Free Hero & Hybrid Photo+UI Visuals

> **Superseded:** Replaced in full by [tech-obsidian-alpine-editorial-v3.spec.md](./tech-obsidian-alpine-editorial-v3.spec.md) and `DESIGN.md` v3.0 (**Obsidian Alpine Editorial**). Do not reintroduce violet palette washes, stock photos (`photo-*.jpg`), or `StripeMiniUi.astro`.

- **تغییر بایگانی‌شده:** `tech-alpari-violet-hybrid-editorial-visuals`
- **تاریخ بایگانی:** `2026-12-24`

# Proposal: Alpari Refined Violet Palette, Grid-Free Hero & Hybrid Photo+UI Visuals

## Owner Feedback & Problem
1. The subtle `36px` grid pattern on the homepage hero still felt visually similar to Soodup Panel.
2. Primary color should be derived directly from Alpari's own logo (`#5D00AD` violet peak), refined so it is institutional and calm rather than neon.
3. Abstract wireframe SVGs felt too far from real Ramp/Stripe/Linear craft; combining real editorial photography (Ramp/FT style) with real readable Stripe-style mini-UI cards powered by live `alpari.json` data delivers far higher trust and modern polish.

## Solution (Design System v2.4)
- **Palette:** Refined Alpari Deep Violet (`#4C1D95` brand / `#5B21B6` CTA, WCAG AAA `8.85:1+` with white text) + crisp pure white canvas + warm subtle orange (`#EA580C`) mesh whispers.
- **Grid-Free Hero:** Pure clean light editorial hero (`band-alpine-hero`) with zero grid lines and zero background wireframes.
- **Hybrid Visual System (`TopicArtwork.astro`):**
  - 4 photorealistic editorial photographs (`astro:assets` `<Picture formats={['avif', 'webp']} />`) for `accounts`, `gold`, `regulation`, and `access` (Ramp / FT / Monocle style).
  - 4 Stripe-style real readable HTML/CSS mini-UI product cards (`StripeMiniUi.astro`, `0 KB` JS) backed by live verified figures from `src/data/alpari.json` for `spreads`, `funding`, `onboarding`, and `comparison`.

---
specId: tech-alpari-editorial-identity-and-svg-visuals
track: tech
changeType: tech-design
status: live
lastVerified: 2026-12-24
---

# Alpari Brand-Aligned Editorial Identity & Swiss SVG Micro-Visuals

> **Superseded:** Replaced in full by [tech-obsidian-alpine-editorial-v3.spec.md](./tech-obsidian-alpine-editorial-v3.spec.md) and `DESIGN.md` v3.0 (**Obsidian Alpine Editorial**). Do not reintroduce Royal Blue tokens, hairline grids, or retired SVG wireframes.

- **تغییر بایگانی‌شده:** `tech-alpari-editorial-identity-and-svg-visuals`
- **تاریخ بایگانی:** `2026-12-24`

# Proposal: Alpari Brand-Aligned Editorial Identity & Swiss SVG Micro-Visuals

## Problem
1. **Brand Overlap with Soodup Panel:** The v2.2 homepage dark hero (`#0F172A` + emerald radial glow + dark glassy cards + emerald CTAs) visually mirrors `panel.soodup.com`, weakening strict brand isolation and independent publication credibility.
2. **AI-Looking 3D Raster Artworks:** The 9 Nano Banana 3D glass/slate object renders (`src/assets/visuals/*.jpg`) follow a generic 2023–2024 AI 3D stock aesthetic (floating cards, magnifying glass, toy calculator) and add unnecessary raster payload.

## Solution
1. **Alpine Prism Editorial (Design System v2.3):** Transition the homepage hero to a bright, crisp Light Editorial canvas (`#F7F9FE` -> `#FFFFFF`) with a subtle Swiss hairline grid, Alpari-aligned Institutional Royal Blue (`#163A7A`) & Cobalt CTA (`#1D4ED8`), and surgical 3-peak Prism micro-accents (`#00C820` / `#7C3AED` / `#FF5900`) derived directly from `BrandMark.astro`.
2. **Zero-JS Bespoke Swiss SVG Micro-Visuals:** Replace all 9 AI raster JPGs with 8 handcrafted, data-driven & technical-schematic inline SVGs (`Stripe / Linear / Ramp` aesthetic) inside `TopicArtwork.astro` — `0 KB` client JS, `< 2 KB` per graphic, `CLS = 0`, razor-sharp at any DPR.

## Owner Approval
Approved directly in chat (`2026-12-24`): owner accepted the light editorial differentiation + Swiss SVG data micro-visuals direction and requested closer harmony with Alpari's logo and brand palette.

---
name: tech-spec-delivery
description: >-
  Use this skill when executing `track: tech` or `track: hybrid` Change Packets
  such as Phase 1 `DESIGN.md`, layout/component updates, dynamic routes,
  interactive calculators, Core Web Vitals optimization, or GSC integration scripts.
---

# Technical & Hybrid Spec Delivery

Executes infrastructure, visual design, and interactive tool changes in alignment with Astro 7, Lighthouse 98–100, and `DESIGN.md` boundaries.

## Reference Context (Load on Demand)
- [DESIGN.md](../../../DESIGN.md) — Finalized v3.0 (**Obsidian Alpine Editorial**) visual system, anti-Soodup isolation, 3-Tier CTA hierarchy, and Obsidian Financial Data-Plates placement rules.
- [docs/architecture.md](../../../docs/architecture.md) — Astro 7 stack, `src/fetch.ts` ban, `/go/[slug]`, `astro:assets`.
- [docs/seo-playbook.md](../../../docs/seo-playbook.md) — `SoftwareApplication`, `Article`, `FAQPage`, `BreadcrumbList`, Core Web Vitals.

## Procedure

1. **Proposal & Design (`proposed` -> `designed`):**
   - Document technical problem, affected files, zero-JS budget, and `CLS = 0` plan in `proposal.md` and `design.md`.
   - **Visual Design Gate:** If `changeType === "tech-design"` or UI styling/tokens change (e.g., Phase 1 `DESIGN.md`), present clear visual options (palette, Persian variable font such as `Vazirmatn`, spacing, table/callout hierarchy) and wait for explicit user approval BEFORE unlocking `DESIGN.md` or writing CSS.
   - For `hybrid` (`tool-page`), complete `research.md` + `brief.md` via [seo-content-pipeline](../seo-content-pipeline/SKILL.md) alongside `design.md` (keeping calculator calculations strictly bound to `src/data/alpari.json`).

2. **Implementation (`implementing` / `producing`):**
   - Enforce **zero default client-side JS**; interactive calculators hydrate ONLY via `client:visible` or `client:idle`.
   - Follow `DESIGN.md` v3.0 strictly: pure matte obsidian (`#111113`/`#141416`) dark surfaces + neutral light editorial interior + Alpari Flame Vermilion (`#C83E00`) Tier-1 CTA, ZERO blue-slate dark / teal-emerald glows / background grids, MAX 1 solid primary CTA per viewport/section, and natural-height `w-full min-w-0` wrappers for SSR `TopicArtwork` Data-Plates (never rigid `aspect-*` containers that clip footers or blow out 390px mobile grids).
   - Close every HTML tag cleanly (Astro 7 Rust compiler), maintain `lang="fa" dir="rtl"`, use logical CSS (`ms-*`, `me-*`, `ps-*`, `pe-*`), and render any raster images via `astro:assets` with explicit `width`, `height`, and Persian `alt`.
   - Route all broker CTAs exclusively through `<AffiliateLink>` -> `/go/[slug]?src=...`.
   - Never create `src/fetch.ts` or commit secrets/credentials.

3. **Verification & Archive (`verifying` -> `archived`):**
   - Run `pnpm check && pnpm build && pnpm run seo:audit && pnpm run spec:validate <change-id>`.
   - Verify HTML output has zero unintended JS bundles on static guides/trust pages and proper RTL layout.
   - Complete `verify-report.md` and `meta.json` verification flags via [maker-checker-verify](../maker-checker-verify/SKILL.md), then run `pnpm run spec:archive <change-id>` to update `spec/truth/tech/` (and `spec/truth/pages/` for `hybrid` routes).

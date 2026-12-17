# AGENTS.md — Alpari Broker Persian SEO Hub

Independent Persian (`fa`, RTL) guide, account comparator, and interactive calculator hub for Iranian traders evaluating Alpari Broker.
North-star goal: 98–100/100 Lighthouse scores, zero default client-side JS, verifiable Single-Source-of-Truth broker data, and anti-AI-slop SEO/GEO execution.

## Commands

Run all commands from the repository root using `pnpm`:

- `pnpm dev` — Start the local Astro development server
- `pnpm check` — Run `astro check` and TypeScript strict validation
- `pnpm build` — Build static output into `dist/` (HTML, `sitemap-index.xml`, `llms.txt`)
- `pnpm preview` — Preview the production `dist/` output locally
- `pnpm run seo:audit` — Validate built HTML against SEO, RTL, JSON-LD, and affiliate leak rules

## Hard Guardrails

1. **Single Source of Truth (No Hallucinations):**
   Never invent or hardcode broker specs (spreads, commissions, min deposit, leverage, status) in prose or UI.
   Read exclusively from `src/data/alpari.json` and preserve `lastVerified` / `TODO_VERIFY` honesty.
2. **Centralized Affiliate Routing Only:**
   Never hardcode raw broker affiliate URLs (`Referral=`, external tracking links) inside Markdown, MDX, or components.
   Route every broker CTA via `src/components/AffiliateLink.astro` -> `/go/[slug]?src=<placement>`, backed by `src/data/affiliate.json` with `rel="nofollow sponsored noopener"`.
3. **Strict Brand Isolation & Mandatory Disclaimer:**
   Maintain 100% independence and anonymity with respect to any external parent brand.
   Every page footer MUST include the independent Persian educational/informational disclaimer (`SITE.disclaimer`).
4. **Zero Default Client JavaScript:**
   Ship pure `.astro` server-rendered HTML by default.
   Interactive calculators or tools may hydrate ONLY with `client:visible` or `client:idle`.
5. **Astro 7 + Content Layer Standards:**
   Define collections in `src/content.config.ts` using `glob()` from `'astro/loaders'` and `import { z } from 'astro/zod'`.
   Query with `getCollection()`, sort explicitly, render via `render(entry)`, and route using `entry.id`.
   Close every HTML tag (Astro 7 Rust compiler), keep `compressHTML: true`, and avoid reserved `src/fetch.ts`.
6. **Design System Boundary:**
   Follow `./DESIGN.md` once finalized in Phase 1.
   While `./DESIGN.md` is marked pending, do NOT invent custom color palettes, spacing tokens, UI patterns, or custom fonts.
7. **Persian RTL & Editorial Discipline:**
   Enforce `lang="fa" dir="rtl"`, proper half-spaces (`نیم‌فاصله`), Persian punctuation (`،` `؟`), English kebab-case slugs, and concise answer-first copy free of AI filler.
8. **Secrets Hygiene:**
   Never commit `.env`, API keys, tokens, or real referral credentials prior to intentional release configuration.

## Conditional Documentation Index (Load on Demand)

Read only the specific docs needed for your current task before editing code or content:

- **Visual styling, fonts, colors, layout, or conversion UX:**
  Read `./DESIGN.md` (currently a Phase 1 stub — do not invent visual tokens while pending).
- **Business scope, target audience, topic bans, disclaimer & affiliate rules:**
  Read `./docs/project-overview.md`.
- **Directory map, Astro 7 Content Layer, SSOT schemas, `/go/[slug]` & build:**
  Read `./docs/architecture.md`.
- **2026 Technical SEO, GEO (`llms.txt`), JSON-LD `@graph`, URL rules & audit checks:**
  Read `./docs/seo-playbook.md`.
- **Topical cluster map, Persian writing guide (`نیم‌فاصله`) & frontmatter contract:**
  Read `./docs/content-strategy.md`.
- **Project phases, milestones & current backlog:**
  Read `./docs/roadmap.md`.

## Workflow Protocol

Follow this loop on every task:

1. **Plan:** Identify exact files, routes, schemas, and data sources affected.
2. **Load Context:** Read only the relevant files in `./docs/` or `./DESIGN.md`.
3. **Implement:** Make minimal, typed edits aligned with all Hard Guardrails above.
4. **Verify:** Run the full verification sequence and inspect output:
   ```bash
   pnpm check && pnpm build && pnpm run seo:audit
   ```
5. **Report:** Summarize modified files, exact command results, and any remaining `TODO` markers.

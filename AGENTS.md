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
- `pnpm run spec:status` — Inspect live Spec-Ops dashboard (routes, `TODO_VERIFY` blockers, active changes)
- `pnpm run spec:next` — Get stage-aware prioritized next actions across `tech` and `content`
- `pnpm run spec:validate` — Validate `spec/` state, signals, and Change Packet stage gates
- `pnpm run spec:archive` — Finalize verified Change Packets into `spec/truth/` and `spec/archive/`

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
6. **Design System & Archetype-Driven UX:**
   Follow finalized `./DESIGN.md` (v3.0 — **Obsidian Alpine Editorial**: pure matte obsidian `#111113`/`#141416` homepage dark hero & closing band harmonized with Alpari's tricolor faceted peaks, crisp neutral light editorial interior, Alpari Flame Vermilion `#C83E00` actions, strict 0% Soodup blue-slate/emerald/grid overlap, `Vazirmatn` + `Inter` variable fonts, and matte obsidian `BrandMark.astro`).
   Enforce the strict **3-Tier CTA Hierarchy** (MAX 1 solid primary CTA per viewport/section) and unified **Obsidian Financial Data-Plates** (`TopicArtwork.astro` -> `DataPlateShell.astro` / `plates/*.astro` bound live to `alpari.json`, natural-height `w-full min-w-0` wrappers with zero rigid `aspect-*` clipping, zero unrelated stock photos or AI 3D toys).
   Never default important pages to a dry news/essay layout: set `archetype: 'decision-landing'` for flagship pillars/comparisons (visual bands, comparison cards, data bars, lightweight Vanilla TS widgets when data is verified, matched tiered CTAs) and `'tactical-guide'` for narrow step-by-step guides.
7. **Persian RTL, Editorial Voice & Smart Internal Linking:**
   Enforce `lang="fa" dir="rtl"`, proper half-spaces (`نیم‌فاصله`), Persian punctuation (`،` `؟`), Persian numerals in prose/dates (`دی ۱۴۰۵`) and Latin tabular numerals in financial figures (`$30`, `0.0`), zero internal/defensive leaks (`alpari.json`, `SSOT`, `بدون تست لایو`, visible ISO dates), and smart non-forced internal linking (contextual in-text + compact 2–3 link «گام بعدی» strip + retroactive sync via `spec/truth/link-graph.json`).
8. **Secrets Hygiene:**
   Never commit `.env`, API keys, tokens, or real referral credentials prior to intentional release configuration.

## Conditional Documentation Index (Load on Demand)

Read only the specific docs needed for your current task before editing code or content:

- **Visual styling, fonts, colors, CTA hierarchy, Data-Plates, or conversion UX:**
  Read `./DESIGN.md` (finalized v3.0 — Obsidian Alpine Editorial; authoritative tokens, anti-Soodup rules, 3-Tier CTA rules, and Data-Plate placement contract).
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
- **Unified Spec-Ops workflow, SEO content pipeline, Maker-Checker verification & GSC signals:**
  Read `./docs/spec-workflow.md`.

## Chat-First Spec-Ops Protocol (Zero-CLI User Experience)

The project owner interacts **exclusively through natural Persian chat** — never ask the user to run terminal/CLI commands (`pnpm run spec:*`, `pnpm build`, etc.) or paste raw CLI jargon as next steps. Agents MUST inspect state, manage Change Packets, run all `spec:*` scripts, and execute verification automatically behind the scenes.

### Natural-Language Chat Routing

| User Intent in Chat (Examples) | Behind-the-Scenes Agent Actions | Skill to Load |
| :--- | :--- | :--- |
| **وضعیت چیه / کجای کاریم** | Run `pnpm run spec:status` + read `spec/state.json` -> report stage, live/planned count, active work, `TODO_VERIFY` count, and blockers in plain Persian | `spec-orchestrator` |
| **گام بعدی چیه / کار بعدی رو انجام بده / برو جلو** | Run `pnpm run spec:status` + `pnpm run spec:next` -> execute (or propose if human-gated) the #1 prioritized item automatically | `spec-orchestrator` |
| **کیوورد ریسرچ کن / موضوعات رو بررسی کن** | Run/advance `keyword-discovery` Change Packet using live SERP search, Top-5 competitor gap analysis, and trends (`spec/signals/`) | `seo-content-pipeline` |
| **دیتای آلپاری رو چک کن / TODO_VERIFYها رو حل کن / تغییر جدید بروکر** | Run `fact-sync` / `verify-only` against Tier 1–4 official sources, log `evidence.md`, update `src/data/alpari.json`, and flag dependent pages | `seo-content-pipeline` |
| **مقاله X رو بنویس / مقاله Y رو آپدیت کن / دو صفحه رو ادغام کن** | Create/advance `new-article`, `refresh`, or `consolidate` Change Packet (`spec:new` -> `spec:advance` -> `spec:archive`) with SERP Top-5 analysis, stage-aware Brownfield checks (`greenfield` vs `growth`/`mature`), Asset Manifest, MDX (`draft: true` -> `false`), and internal link delta | `seo-content-pipeline` |
| **دیزاین فاز ۱ / صفحه ابزار / کار فنی یا پرفورمنس** | Create/advance `tech` or `hybrid` (`tool-page`) Change Packet respecting `DESIGN.md` lock, zero-JS budget, and `CLS = 0` | `tech-spec-delivery` |
| **دیتای سرچ کنسول رو بررسی کن** | Ingest CSV/JSON/Google Sheet via `pnpm run spec:ingest-gsc`, convert alerts (`cannibalization`, `decay`, `strikingDistance`, `ctrDrops`, `contentGaps`) into prioritized actions | `seo-content-pipeline` |

### Autopilot + Maker-Checker vs. Human Escalation Boundary

- **Zero manual domain/SEO verification burden:** Because the owner does not manually verify Forex or technical SEO details, agents MUST run the 3-layer verification flow (`.agents/skills/maker-checker-verify/SKILL.md`: deterministic build/audit gates + independent fresh-context subagent checker against Tier 1–4 URLs) before flipping `draft: false` or archiving.
- **Pause and ask the user ONLY when:**
  1. Visual/UX design approval is needed (e.g., Phase 1 `DESIGN.md` palette/typography/layout choices).
  2. Owner-only secrets, referral links (`src/data/affiliate.json`), contact email (`src/data/site.ts`), live domain, or GSC credentials are required.
  3. Automated research hits a hard access block (CAPTCHA, Cloudflare challenge, or unresolvable legal source conflict).
  4. The request requires a major strategic or scope change.
- **Chat Response Standard:** Always reply in concise, plain Persian with an executive summary: what was completed, direct clickable links to primary sources verified, verification status, and clear plain-language next options (never raw CLI commands).

## Workflow Protocol

Follow this loop on every task:

1. **Orient:** Inspect live state (`pnpm run spec:status`) and the active Change Packet in `spec/changes/` (creating one via `pnpm run spec:new` if none exists).
2. **Load Context:** Load only the relevant `./docs/*`, `./DESIGN.md`, and `.agents/skills/*/SKILL.md` playbooks needed for the task.
3. **Implement:** Make minimal, typed edits aligned with `spec/` stage gates and all Hard Guardrails above.
4. **Verify:** Run `pnpm check && pnpm build && pnpm run seo:audit && pnpm run spec:validate` plus `.agents/skills/maker-checker-verify/SKILL.md` (independent subagent verification when facts, content, or specs change).
5. **Report & Sync:** Archive completed packets via `pnpm run spec:archive`, then summarize results in plain Persian with modified file links, verified primary sources, and clear chat next steps.

---
name: seo-content-pipeline
description: >-
  Use this skill when running `keyword-discovery`, `fact-sync`, `new-article`,
  `refresh`, `verify-only`, or `consolidate` SEO changes inside `spec/changes/`.
---

# SEO Content & Fact-Verification Pipeline

Executes search-backed, anti-cannibalization, `official-sources-only` Persian content workflows adapted to `projectStage` (`greenfield`, `growth`, `mature`).

## Reference Context (Load on Demand)
- [docs/spec-workflow.md](../../../docs/spec-workflow.md) — Change lifecycle, priority formula, and GSC workflow.
- [docs/content-strategy.md](../../../docs/content-strategy.md) — Persian writing rules (`نیم‌فاصله`), forbidden fake-test claims, frontmatter contract.
- [docs/keyword-map.md](../../../docs/keyword-map.md) — Anti-cannibalization rules and Top-8 high-risk pairs.

## 1. Keyword Discovery (`keyword-discovery`)
- Run live searches on Persian Google queries and inspect Top-5 ranking pages (`google_search` + `google:browse` / `browser`).
- Record SERP structures, competitor weaknesses, and outdated claims in `research.md` and `spec/signals/competitor-watch.md`.
- Check recent Iran market/broker trends in `spec/signals/trends-log.md`.
- Score routes and update `spec/signals/keyword-research.json` (`meta.status` -> `"serp-validated"`) and wave priority in `spec/state.json`.

## 2. Official Fact Sync (`fact-sync` / `verify-only`)
- Query primary sources strictly following `Tier 1 > Tier 2 > Tier 3 > Tier 4`:
  - Tier 1: MISA register, Financial Commission notices, central bank notices.
  - Tier 2: `alpari.com/en/` Contract Specifications, Client Agreement, Risk Disclosure.
  - Tier 3: `alpari.com/fa/`.
  - Tier 4: Only Telegram/mirror channels verified directly on `alpari.com/fa/` (always include `publishedDate`).
- Log exact HTTPS URLs, observed values, and EN-vs-FA discrepancies in `evidence.md`.
- If blocked by CAPTCHA/Cloudflare, record a blocker in `meta.json` and escalate cleanly to the user — never fabricate numbers or keep unverified specs outside `TODO_VERIFY`.
- Update `src/data/alpari.json` and identify affected published pages via `dependsOnFacts` in `spec/truth/pages/*.spec.md`.
- For `verify-only` where specs did NOT change: update ONLY `lastVerified` (never fake-bump `updatedDate`).

## 3. Article Creation & Refresh (`new-article`, `refresh`, `consolidate`)
- **Stage `researched`:**
  - Run live search and inspect Top-5 Persian SERP competitors for `primaryKeyword` and `secondaryKeywords`. Log >= 2 real `https://` competitor/source URLs and concrete competitor gaps in `research.md`.
  - In `growth` / `mature` (or whenever live articles exist), audit all live `H1`/`H2` headings in the same cluster to prove no cannibalization (decide: new URL vs. H2 expansion vs. `consolidate`).
  - Run `pnpm run spec:advance <id> researched`.
- **Stage `brief-ready`:**
  - Author `brief.md` with:
    1. **Page Archetype & Conversion Layout:** Explicitly choose `archetype` (`decision-landing` vs `tactical-guide` vs Wave-2 `tool-hub`) based on commercial importance and intent. For flagship pillars/comparisons, **never default to a dry news/essay layout** — specify visual bands, comparison cards, data bars, zero-dep Vanilla TS interactive widget (only if data is verified), and strict 3-Tier CTAs per `DESIGN.md` v3.0 (MAX 1 solid primary CTA per viewport/section).
    2. **Information Gain:** Explicit official facts, EN-vs-FA discrepancies, cost math, or regulatory proofs missing from Top-5 competitors (never fake live-account tests).
    3. **Asset Manifest (Obsidian Financial Data-Plates):** Assign or extend a topic plate via `TopicArtwork.astro` -> `DataPlateShell.astro` / `src/components/visuals/plates/*.astro` bound 100% live to `src/data/alpari.json` (zero unrelated stock photos, zero AI 3D toys, zero `<h1>`–`<h6>` inside `role="img"`, zero rigid `aspect-*` clipping wrappers — use `w-full min-w-0`, zero fake live-account screenshots).
    4. **Smart Internal Link Delta (3-Layer Non-Forced Strategy):** Plan (a) organic contextual in-text links (1–2 per major section, zero keyword stuffing), (b) a compact 2–3 link «گام بعدی» strip at the bottom (never a bloated related-posts wall), and (c) retroactive inbound links in existing live articles (checking `spec/truth/link-graph.json` `pendingLinks` whenever a planned route goes live). Log outbound links to future `planned` routes in `pendingLinks`.
  - Run `pnpm run spec:advance <id> brief-ready`.
- **Stage `producing`:**
  - Sync verified data in `src/data/alpari.json` (and register any approved new URL in `src/data/keyword-map.json` + `docs/keyword-map.md`).
  - Generate planned assets under `src/assets/`.
  - Write or update the MDX file in `src/content/guides/` or `src/content/comparisons/` with `draft: true` initially, proper `نیم‌فاصله` (U+200C), Persian punctuation (`،`, `؟`), `<AffiliateLink>`, and `<SourcesBox />` citation parity.
  - Apply retroactive inbound links in existing live articles when applicable.
  - Run `pnpm run spec:advance <id> producing`.

## 4. GSC Feedback Loop (Post-Launch)
- Ingest Search Console CSV/JSON exports via `pnpm run spec:ingest-gsc <path>`.
- Prioritize `cannibalization` -> `consolidate`, `decay` & `strikingDistance` -> `refresh`, and `contentGaps` -> `spec/signals/keyword-research.json` `candidates`.

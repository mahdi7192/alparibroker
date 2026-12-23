---
name: maker-checker-verify
description: >-
  Use this skill before advancing any Change Packet past `verifying`, flipping
  `draft: false`, or running `pnpm run spec:archive`. Enforces 3-layer automated
  and independent subagent verification so the project owner does not need to
  verify Forex or SEO details manually.
---

# Maker-Checker Independent Verification

Ensures every fact, number, SEO rule, and Persian editorial check is verified by automated gates plus an independent fresh-context verifier subagent before publication.

## Layer 1: Deterministic Machine Gates
Run from the repository root and inspect full output:
```bash
pnpm check && pnpm build && pnpm run seo:audit && pnpm run spec:validate <change-id>
```
Verify:
- Zero TypeScript/Astro errors, zero `seo-audit.mjs` failures (RTL, JSON-LD `citation` parity, `SITE.disclaimer`, no fake-test phrases, no affiliate leaks, no cannibalization Gate 1–5 failures).
- Zero `TODO_VERIFY` strings inside published prose (`draft: false`).

## Layer 2: Independent Subagent Checker (Fresh Context)
Invoke a subagent (`self` or `research` depending on whether live web lookup is needed; use `self` when live `google_search`/`google:browse` verification against official URLs is required) with **only** the Change Packet path, target files (`src/data/alpari.json`, target `.mdx`), and primary URLs — NOT relying on the author's summary:
1. **Fact & Source Audit:** Confirm every number, account spec, entity name, license status, and date matches the primary Tier 1–4 URLs in `evidence.md` / `research.md` (`official-sources-only`).
2. **Information Gain & Anti-Slop Audit:** Confirm the page provides concrete value beyond Top-5 SERP competitors, uses answer-first openings, has zero AI clichés, and makes zero fabricated live-account test claims.
3. **Technical SEO, Internal Linking & UX Archetype Audit:**
   - Confirm `archetype` matches page importance (`decision-landing` / `tool-hub` / `tactical-guide` — important pages must not feel like dry essays).
   - Verify canonical (`trailingSlash: 'never'`), `hreflang="fa-IR"`, `<title>` (`<=60` chars), meta description (`120–155` chars), single `<h1>`, JSON-LD (`Article` / `FAQPage` / `BreadcrumbList` / `CollectionPage`), 1:1 visible citation parity in collapsed `<SourcesBox />`, and `CLS = 0` / `0 KB` default JS (or tiny `client:visible`/Vanilla TS island).
   - Check `نیم‌فاصله` (U+200C), Persian punctuation (`،`, `؟`), exact `primaryKeyword` / `excludes` boundaries, zero forbidden internal/defensive leaks (`alpari.json`, `SSOT`, `بدون تست لایو`, visible ISO dates), and smart non-forced internal links synced with `spec/truth/link-graph.json`.

## Layer 3: Sign-off & Selective Escalation
1. Write concrete Layer 1 + Layer 2 findings into `verify-report.md` (replacing all `<!-- FILL: -->` markers).
2. Update `meta.json`:
   - Set `verification.automatedPassed = true` only when Layer 1 exited `0`.
   - Set `verification.independentVerifierPassed = true` only when the independent verifier approved without unresolved discrepancies.
   - Store a concise summary in `verification.verifierSummary`.
3. **Escalate to the user ONLY if:**
   - A primary official page is gated by CAPTCHA/Cloudflare or has an unresolvable legal conflict.
   - A visual/UX design sign-off (`tech-design`), secret/affiliate URL (`affiliate.json`), or domain/GSC credential is required.
4. Once `verifying` passes, flip `draft: false` (for content/hybrid), re-run `pnpm check && pnpm build && pnpm run seo:audit`, advance to `ready-to-publish` (if applicable), and run `pnpm run spec:archive <change-id>`.

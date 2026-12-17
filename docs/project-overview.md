# Project Overview & Guardrails

## 1. Mission & Business Objective

Build an independent, high-trust, ultra-fast Persian (`fa`, RTL) SEO knowledge base, account comparator, and interactive trading-cost calculator hub centered on **Alpari Broker** for Iranian traders.

The site serves **pre-signup and decision-stage search intent**: traders researching account types, real spreads and commissions on Gold (`XAUUSD`) and major Forex pairs, Iran-friendly deposit/withdrawal rails, national internet (`نت‌ملی`) access workarounds, platform setup (`MT4`/`MT5`), cashback/rebates, and head-to-head broker comparisons before opening or funding an account.

## 2. Target Audience

- **Primary audience:** Persian-speaking traders inside Iran evaluating Alpari before registering, verifying KYC, or selecting an account (`Standard`, `ECN`, `Pro ECN`).
- **Decision blockers we solve:**
  - Actual all-in trading costs (spread + commission in USD per lot).
  - Real differences between legacy discontinued accounts (such as `Nano MT4`) and current active accounts.
  - Practical Iranian deposit/withdrawal paths, fees, and confirmation times.
  - Reliable `MT4`/`MT5` connectivity, server selection, and access considerations.
  - Objective trade-offs vs. competing brokers active for Iranian users.

## 3. Strict Scope Boundaries

### In Scope
- Verified Alpari account specifications, trading conditions, and cost breakdowns.
- Interactive pre-signup tools (spread/commission calculators, account fit selectors, swap/rebate estimators).
- Head-to-head comparisons (`Alpari vs. Competitor`) grounded in verifiable facts.
- Practical onboarding, KYC, Iran deposit/withdrawal, and platform access guides.

### Strictly Out of Scope (Hard Ban)
- **Off-topic Iranian crypto exchange tutorials or generic crypto news.**
- **Airdrops, tap-to-earn games, meme-coin hype, or unrelated Web3 topics.**
- **Generic religious/shariah/halal filler essays** (cover factual Islamic/swap-free account eligibility and rules only when directly tied to Alpari account specs).
- **Signal channels, account-management promises, or guaranteed-profit claims.**

## 4. Brand Isolation & Mandatory Disclaimer Policy

- This repository is **100% independent and anonymous** with respect to any external parent brand or operator. Never reference external parent brands anywhere in code, docs, metadata, or prose.
- Every HTML page footer MUST render the clear Persian disclaimer defined in `src/data/site.ts` (`SITE.disclaimer`), explicitly stating:
  1. This website is an independent educational and informational guide, **not** the official Alpari website.
  2. Forex and CFD trading involves substantial risk of capital loss.

## 5. Affiliate Architecture & `sub_id` Tracking Policy

- **Zero raw affiliate URLs in content or UI:** Never hardcode external broker referral URLs inside Markdown, MDX, `.astro` templates, or client islands.
- **Centralized routing:** All broker outbound links MUST render via `src/components/AffiliateLink.astro`, which points to `/go/[slug]?src=<placement>`.
- **Single source of truth:** Destination URLs and `sub_id` patterns live exclusively in `src/data/affiliate.json`.
- **Link attributes:** Every outbound affiliate link and redirect fallback MUST carry `rel="nofollow sponsored noopener"`.
- **Placement tracking:** Pass concise semantic `src` values (e.g., `home-hero`, `accounts-table`, `ecn-guide-cta`, `cost-calc-result`) so `/go/[slug]` forwards `?sub_id=<defaultSubId>_<placement>` (once configured) for conversion attribution.

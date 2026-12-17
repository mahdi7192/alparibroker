# Content Strategy & Persian Style Guide

## 1. Topical Cluster Map (5 Core Pillars -> 6 Collection Clusters)

All pre-signup and decision-stage content maps to the strict `cluster` enum in `src/content.config.ts`:

| Core Pillar Area | Collection `cluster` Enum | Target Search Intent & Key Topics |
| --- | --- | --- |
| **1. Accounts & Specs** | `accounts` | `Standard MT4/MT5`, `ECN MT4`, `Pro ECN MT4/MT5`, legacy `Nano` discontinuation & alternatives, leverage tiers, Islamic/swap-free rules |
| **2. Gold/ECN Spreads & Costs** | `costs` | Real `XAUUSD` (gold) & `EURUSD` spreads, ECN commissions, swap fees, all-in cost calculator guides |
| **3. Registration, KYC & Iran Deposits** | `signup-deposit` | Account registration steps, Iranian ID/KYC acceptance, TopChange/USDT/crypto & exchange deposit/withdrawal fees & limits |
| **4. Net-Melli & MT4/MT5 Access** | `access-platforms` | Accessing Alpari cabinet & `MT4`/`MT5` servers under `نت‌ملی` / filtered networks, server addresses, mobile/desktop setup |
| **5a. Cashback & Rebates** | `cashback` | How Alpari cashback/rebate programs work, real effective cost reduction per lot, rebate eligibility per account type |
| **5b. Alpari vs. Competitors** | `comparisons` | Objective head-to-head comparisons (`Alpari vs. AMarkets`, `Alpari vs. LiteFinance`, `Alpari vs. RoboForex`, `Standard vs. ECN`) |

## 2. Persian Writing & Typography Guide

1. **Mandatory Half-Space (`نیم‌فاصله` / U+200C):**
   - Always use half-spaces in prefixes/suffixes, plurals, and compound words:
     - ✅ `معامله‌گران`، `حساب‌های`، `محاسبه‌گر`، `می‌شود`، `نمی‌توانید`، `گام‌به‌گام`، `به‌روزرسانی`
     - ❌ `معامله گران`، `حساب ها`، `می شود`، `به روز رسانی`
2. **Persian Punctuation:**
   - Use Persian comma (`،`) and Persian question mark (`؟`), never ASCII `,` or `?` inside Persian sentences.
3. **Bidi & Latin Tickers / Acronyms:**
   - Keep ticker symbols (`XAUUSD`, `EURUSD`), account names (`Standard`, `ECN`, `Pro ECN`), and platform acronyms (`MT4`, `MT5`, `KYC`) in clean uppercase/official Latin spelling so traders match UI labels directly.
4. **Numerals & Units:**
   - Keep technical specs scannable; write currency and units clearly (`دلار` / `$`, `پیپ`, `لات`) and source all Alpari numbers from `src/data/alpari.json` rather than memory.
5. **Anti-AI-Cliché Style Rules:**
   - Start with the direct answer in the first paragraph (no hollow intros like «در دنیای امروز فارکس...» or «بدون شک بروکر آلپاری یکی از...»).
   - Keep paragraphs short (2–4 lines max), favor comparison tables, bulleted checklists, and concrete steps.
   - Maintain a neutral, analytical, transparent tone — explicitly note limitations, minimums, and `TODO_VERIFY` / `lastVerified` boundaries.

## 3. Mandatory Frontmatter Contract

Every `.md` or `.mdx` entry in `src/content/guides/` and `src/content/comparisons/` is validated at build time by Zod (`src/content.config.ts`):

```yaml
---
title: "مقایسه حساب استاندارد و ECN آلپاری (اسپرد و کمیسیون واقعی)" # 10–65 chars (aim <= 60)
description: "بررسی دقیق تفاوت اسپرد، کمیسیون، حداقل واریز و لوریج حساب Standard و ECN بروکر آلپاری برای معامله‌گران ایرانی پیش از افتتاح حساب." # 70–160 chars (aim 120–155)
cluster: "accounts" # accounts | costs | signup-deposit | access-platforms | cashback | comparisons
intent: "commercial" # transactional | commercial | informational | tool
pubDate: 2026-12-17
updatedDate: 2026-12-17
lastVerified: 2026-12-17
faqs:
  - question: "حداقل واریز برای حساب ECN آلپاری چقدر است؟"
    answer: "بر اساس مشخصات ثبت‌شده در پایگاه داده سایت، مقدار دقیق از src/data/alpari.json خوانده می‌شود."
draft: false
noindex: false
---
```

> **Note:** Never place raw affiliate URLs inside Markdown/MDX. Import and render `<AffiliateLink slug="..." placement="..." />` in `.mdx` or page templates.

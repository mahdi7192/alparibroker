# Content Strategy & Persian Style Guide

## 1. Topical Cluster Map (5 Core Pillars -> 6 Collection Clusters)

All pre-signup and decision-stage content maps to the strict `cluster` enum in `src/content.config.ts`:

| Core Pillar Area | Collection `cluster` Enum | Target Search Intent & Key Topics |
| --- | --- | --- |
| **1. Accounts & Specs** | `accounts` | `Micro MT4`, `Standard MT4/MT5`, `ECN MT4`, `Pro ECN MT4/MT5`, legacy `Nano MT4` discontinuation & alternatives, demo accounts, leverage/stop-out tiers, factual Islamic/swap-free rules |
| **2. Gold/ECN Spreads & Costs** | `costs` | `XAUUSD` (gold) & major Forex spreads, ECN/Pro ECN commissions, overnight swap fees, all-in cost calculator guides |
| **3. Pre-Signup Regulation, Registration, KYC & Iran Deposits** | `signup-deposit` | Pre-signup regulation & credibility due diligence (`اعتبار و رگوله آلپاری`، ریسک تحریم و کشورهای ممنوعه، بررسی شائبه کلاهبرداری), account registration steps, Iranian ID/KYC acceptance, master deposit/withdrawal limits & fees (TopChange/Rial, USDT/crypto rails) |
| **4. Net-Melli & MT4/MT5 Access** | `access-platforms` | Accessing Alpari mirrors under `نت‌ملی` / filtered networks, MyAlpari cabinet login & 2FA, unified `MT4`/`MT5` download + server setup, official Persian support channels & anti-scam defense |
| **5a. Cashback & Rebates** | `cashback` | How IB cashback/rebate programs work, Partner/IB referral code rules, direct `Alpari Rewards` loyalty program & bonuses |
| **5b. Alpari vs. Competitors** | `comparisons` | Objective head-to-head comparisons (`Alpari vs. AMarkets`, `Alpari vs. LiteFinance`, `Alpari vs. RoboForex`) and internal account duels (`Standard vs. ECN`, `ECN vs. Pro ECN`) |

## 2. Map-First Authoring & Anti-Cannibalization Workflow

Before drafting or creating any new `.md`, `.mdx`, or `.astro` content page:

1. **Check the Registry First:** Consult `docs/keyword-map.md` and `src/data/keyword-map.json` to confirm the target URL is registered, unique, and does not overlap an existing route's `primaryKeyword` or `excludes`.
2. **One Intent, One URL:** Every page owns exactly one unique normalized `primaryKeyword`, 1–5 bounded `secondaryKeywords`, and an explicit `cannibalizationBoundary`.
3. **Never Split Merged Intents:** Keep Regulation + Scam-Check merged in `/guides/alpari-regulation-credibility`, MT4/MT5 download + servers + connection merged in `/guides/alpari-metatrader-setup`, and Minimum Deposit anchored inside `/guides/alpari-deposit-withdrawal` + `/guides/alpari-accounts`.
4. **Release Gate:** Every build must pass `pnpm run seo:audit`, which enforces Gates 1–5 against `src/data/keyword-map.json` and `dist/`.

## 2.5 Archetype & Page Importance Matrix (No Default Essay Mold)

Never dump high-value pages into a plain article/news template by default. Choose the `archetype` and visual sections intentionally based on page importance and user intent:

| Archetype | When to Use | Expected Structure & UX |
| :--- | :--- | :--- |
| **`decision-landing`** *(Flagship Pillars & Head-to-Head Comparisons)* | High-intent commercial & hub pages (`/`, `/guides/alpari-accounts`, spreads, gold spread, regulation, deposit/withdrawal, cashback, `Standard vs ECN`, broker vs broker) | Full-bleed `DecisionLandingLayout.astro`, neutral split hero + unobstructed `lg:col-span-5` Obsidian Financial Data-Plate (`TopicArtwork` `variant="hero"`, `w-full min-w-0`, no duplicate KPI stack underneath), visual comparison cards, static/interactive data bars, zero-dep Vanilla TS helper widget (when verified & useful), strict 3-Tier CTA hierarchy (MAX 1 solid primary per viewport), collapsible mobile matrix, FAQ + collapsed `SourcesBox`. |
| **`tool-hub`** *(Wave 2 Calculators)* | Utility & interactive search intents (`/tools/*`) | Tool-first viewport #1 preloaded with Iranian presets (`0.1 lot XAUUSD`), live SSR-backed result deck, benchmark table, formula transparency, FAQ + `SourcesBox`. |
| **`tactical-guide`** *(Focused Tutorials & Single-Account Pages)* | Narrow informational or step-by-step intents (`Micro`, `Standard`, `KYC`, `TopChange`, `MT4/MT5 setup`) | Clean `ArticleLayout.astro` with neutral split masthead (`lg:col-span-7` copy + `lg:col-span-5` Obsidian Data-Plate), numbered action steps, crisp tables, slim H2-only TOC, strict 3-Tier CTAs, and smart contextual links. |

## 3. Persian Writing & Typography Guide

1. **Mandatory Half-Space (`نیم‌فاصله` / U+200C):**
   - Always use half-spaces in prefixes/suffixes, plurals, and compound words:
     - ✅ `معامله‌گران`، `حساب‌های`، `محاسبه‌گر`، `ماشین‌حساب`، `ثبت‌نام`، `کش‌بک`، `سواپ‌فری`، `استاپ‌اوت`، `می‌شود`، `نمی‌توانید`، `گام‌به‌گام`، `به‌روزرسانی`، `راستی‌آزمایی`
     - ❌ `معامله گران`، `حساب ها`، `می شود`، `به روز رسانی`
2. **Persian Punctuation:**
   - Use Persian comma (`،`) and Persian question mark (`؟`), never ASCII `,` or `?` inside Persian sentences.
3. **Bidi & Latin Tickers / Acronyms:**
   - Keep ticker symbols (`XAUUSD`, `EURUSD`), account names (`Micro`, `Standard`, `ECN`, `Pro ECN`), and platform acronyms (`MT4`, `MT5`, `KYC`, `MISA`) in clean uppercase/official Latin spelling so traders match UI labels directly.
4. **Numerals & Units:**
   - Keep technical specs scannable; write currency and units clearly (`دلار` / `$`, `پیپ`, `لات`) and source all Alpari numbers from `src/data/alpari.json` rather than memory.
5. **Anti-AI-Cliché Style Rules:**
   - Start with the direct answer in the first paragraph (no hollow intros like «در دنیای امروز فارکس...» or «بدون شک بروکر آلپاری یکی از...»).
   - Keep paragraphs short (2–4 lines max), favor comparison tables, bulleted checklists, and concrete steps.
   - Maintain a neutral, analytical, transparent tone — explicitly note limitations, minimums, and `TODO_VERIFY` / `lastVerified` boundaries.

## 3.5 Persian Editorial Voice Guide (9 Rules for All Pages & Rewrites)

1. **Trader-First, Never Site-First:** Open with the trader's decision, number, or answer — never with «این پایگاه دانش...»، «بر اساس بررسی‌های ما...»، or methodology disclaimers.
2. **Say Independence Once, Dignifiedly:** Legal independence (`SITE.disclaimer`) lives ONCE in the footer; methodology and AI usage live ONCE on `/editorial-policy`. Never apologize for being unofficial or repeat «بدون تست لایو» inside articles or heroes.
3. **Zero Internal Plumbing in Visible Copy:** Never expose `alpari.json`, `SSOT`, `/go/[slug]`, `verified`, `official-docs-only`, `pubDate`/`lastVerified`, `موج ۱`, `دوئل`, or SEO cluster/cannibalization jargon to readers.
4. **Warm, Authoritative Trader-to-Trader Persian:** Write like an experienced, calm Iranian trader helping a colleague — clear active verbs («مقایسه کنید»، «ببینید»، «شروع کنید»), zero academic/bureaucratic phrasing («اخذ می‌گردد»، «مراجعه نمایید»، «شرایط عملیاتی»).
5. **Direct, Natural, Tiered CTAs:** Use clear action labels («افتتاح حساب در آلپاری»، «مقایسه حساب‌ها»، «محاسبه هزینه معامله») instead of robotic euphemisms («ورود به مسیر ثبت‌نام»), and enforce `DESIGN.md` v3.0 3-Tier CTA discipline (MAX 1 solid primary vermilion CTA per viewport/section; secondary outline or tertiary text-arrow links for all sibling cards and utility actions).
6. **Translate Every Spec Into Practical Impact:** Never leave raw English formulas (`$18 per million notional traded`) or unexplained acronyms (`DMR`, `NBP`, `Closed Loop`) without explaining what they actually cost or mean in a real trade.
7. **Scannable Landing Rhythm Over Essays:** Put the quick verdict and comparison view in the first 30% of the page; cap prose paragraphs at 2–3 lines; use spec chips, «مناسب چه کسی است / مناسب چه کسی نیست» callouts, and subheadings phrased as real trader questions.
8. **Calm Honesty Without Combativeness:** State real drawbacks (offshore MISA risk, 50% Pro ECN stop-out, Micro lacking swap-free, discontinued Nano) plainly and constructively — avoid bashing other Persian sites, and surface official EN/FA discrepancies concisely when they protect the trader from a mistake.
9. **Persian Typographic Polish & Natural Dates:** Enforce `نیم‌فاصله` (`می‌شود`، `حساب‌های`، `معامله‌گران`، `سواپ‌فری`، `استاپ‌اوت`، `به‌روز`) and Persian punctuation (`،` `؟`), keep official Latin tickers/account names (`XAUUSD`, `Standard`, `Pro ECN`, `MT5`) crisp, use Persian numerals in prose/counts/dates (`۵ حساب`, `دی ۱۴۰۵`) and Latin tabular numerals in financial figures/tables (`$30`, `0.0`, `1:5000`), and display user-facing freshness in Jalali (`دی ۱۴۰۵`) while preserving ISO `YYYY-MM-DD` in `<time datetime>` and JSON-LD.

## 4. Persian Evidence-Bound Phrasing & Forbidden Fake-Test Contract

This site operates strictly on an **`official-sources-only`** verification model (`liveAccountTesting: false`). Never fabricate first-hand trading tests, live screenshots, or unverified broker claims.

### Allowed Evidence-Bound Phrasing
- ✅ «بر اساس جدول مشخصات رسمی وب‌سایت انگلیسی آلپاری (بررسی‌شده در تاریخ ۱۴۰۵/۰۹/۲۶)...»
- ✅ «طبق استعلام مستقیم از فهرست رسمی رگولاتور MISA (شماره مجوز T2023236)...»
- ✅ «بر اساس اطلاعیه رسمی فایننشال کامیشن در تاریخ ۶ فوریه ۲۰۲۴، عضویت آلپاری لغو شده و پوشش جبران خسارت ۲۰ هزار یورویی دیگر برقرار نیست.»
- ✅ «طبق اطلاعیه رسمی کانال تأییدشده آلپاری در تاریخ ... (با توجه به پویایی شرایط کارگزاری، پیش از اقدام مجدداً بررسی شود)...»
- ✅ «بر اساس فرمول کمیسیون درج‌شده در اسناد رسمی، هزینه محاسباتی برای ۱ لات طلا در قیمت X دلار برابر با ... است (بدون احتساب اسلیپیج یا واید شدن اسپرد در زمان اخبار).»
- ✅ «این راهنما منحصراً بر پایه مستندات رسمی بروکر و رجیستری‌های عمومی تدوین شده است و ادعای تست عملی روی حساب لایو ندارد.»

### Strictly Forbidden Claims (Enforced by `scripts/seo-audit.mjs`)
- ❌ «در تست عملی تیم ما روی حساب واقعی...» یا «تجربه شخصی ما در معامله با آلپاری...»
- ❌ «روی حساب واقعی/لایو خود تست کردیم...» یا «اسپرد واقعی که ما روی حساب لایو ثبت کردیم...»
- ❌ «اسکرین‌شات حساب واقعی تیم تحریریه...» یا «ما واریز و برداشت را شخصاً تست کردیم...»
- ❌ «دارای بیمه ۲۰ هزار یورویی فایننشال کامیشن» (به‌صورت خبریِ اثباتی — پس از فوریه ۲۰۲۴ نادرست است)
- ❌ «رگوله معتبر و سطح یک کوموروس» (کم‌نمایی گمراه‌کننده ریسک رگولاتوری آفشور)
- ❌ درج هر آیدی تلگرام، دامنه آینه‌ای (Mirror) یا قاعده تغییر معرف بدون راستی‌آزمایی مستقیم از `alpari.com/fa/` یا `alpari.com/en/` (`TODO_VERIFY`).

## 5. Mandatory Frontmatter Contract

Every `.md` or `.mdx` entry in `src/content/guides/` and `src/content/comparisons/` is validated at build time by the unified Astro 7 Zod schema (`src/content.config.ts`):

```yaml
---
title: "مقایسه حساب استاندارد و ECN آلپاری (اسپرد و کمیسیون)" # 10–65 chars (aim <= 60)
description: "بررسی دقیق تفاوت اسپرد، کمیسیون، حداقل واریز و لوریج حساب Standard و ECN بروکر آلپاری بر پایه مشخصات رسمی پیش از افتتاح حساب." # 70–160 chars (aim 120–155)
cluster: "comparisons" # accounts | costs | signup-deposit | access-platforms | cashback | comparisons
intent: "commercial" # transactional | commercial | informational | tool
primaryKeyword: "مقایسه حساب استاندارد و ECN آلپاری" # 4–65 chars; MUST be unique in src/data/keyword-map.json
secondaryKeywords: # 1–5 items
  - "تفاوت حساب Standard و ECN آلپاری"
  - "حساب استاندارد یا ECN آلپاری"
cannibalizationBoundary: "صرفاً دوئل دوتایی Standard در برابر ECN؛ پوشش کل حساب‌ها در /guides/alpari-accounts." # optional, <= 240 chars
pubDate: 2026-12-17
updatedDate: 2026-12-17 # MUST be >= pubDate; never fake-bump without real content edits
lastVerified: 2026-12-17 # Decoupled from updatedDate so re-verification never forces fake dateModified bumps
verificationScope: "official-docs-only" # official-docs-only | registry-and-docs | calculated-from-official-specs
sources: # >= 1 primary HTTPS source REQUIRED when draft=false and noindex=false; NEVER /go/ or referral=
  - title: "جدول رسمی مقایسه حساب‌های معاملاتی آلپاری (نسخه انگلیسی)"
    url: "https://alpari.com/en/trading-accounts/"
    tier: "official-legal-en" # regulatory-registry | official-legal-en | official-site-fa | official-channel | platform-docs | payment-rail
    verifiedDate: 2026-12-17
    # publishedDate: 2026-12-10 # REQUIRED whenever tier === "official-channel"
    # note: "اختیاری (حداکثر ۲۴۰ کاراکتر)"
discrepancyNotes: # optional (max 5 items, 10–280 chars each)
  - "در صفحه رسمی انگلیسی، اسپرد حساب Micro در جدول ۱.۲ پیپ و در کارت معرفی ۱.۵ پیپ درج شده است."
hasAffiliateLinks: true # default: false
aiAssisted: true # default: true
faqs:
  - question: "حداقل واریز برای حساب ECN آلپاری چقدر است؟"
    answer: "بر اساس مشخصات ثبت‌شده در پایگاه داده سایت، مقدار دقیق از src/data/alpari.json خوانده می‌شود."
draft: false
noindex: false
---
```

> **Note:** Never place raw affiliate URLs inside Markdown/MDX or `sources[].url`. Import and render `<AffiliateLink slug="..." placement="..." />` in `.mdx` or page templates, and ensure every `sources[].url` is visibly rendered in the page body via `<SourcesBox />` to preserve JSON-LD citation parity.

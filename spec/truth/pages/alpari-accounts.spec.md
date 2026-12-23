---
route: "/guides/alpari-accounts"
type: guides
archetype: decision-landing
cluster: accounts
intent: commercial
status: live
primaryKeyword: "انواع حساب آلپاری"
dependsOnFacts:
  - "accounts"
  - "operations.leverageDmr"
  - "operations.servers"
  - "fundingAndWithdrawals.nonTradingFees"
  - "offersAndRewards.welcomeBonus"
  - "offersAndRewards.alpariRewards"
  - "tradingLimitsAndProtections"
  - "regulation"
lastVerified: 2026-12-22
lastRefreshed: 2026-12-23
---

# اسپک زنده مسیر `/guides/alpari-accounts`

- **قالب چیدمان (Archetype):** `decision-landing` (`src/layouts/DecisionLandingLayout.astro`) با هیروی روشن دو ستونه، کارت خلاصه ۲×۲، نوار پرش افقی H2 و کشوی جمع‌شده `<SourcesBox />` (۲۰ منبع رسمی در DOM استاتیک).
- **ابزار تعاملی (`#account-finder`):** کامپوننت `src/components/AccountFinder.astro` با Vanilla TS بدون وابستگی فریم‌ورک (~867 B gzipped)، رندر SSR حالت پیش‌فرض (`Standard MT4/MT5`)، پوشش کامل ۲۷ حالت (`۳×۳×۳`) با منطق حذف حساب‌های تک‌پلتفرمی MT4 هنگام انتخاب `MT5` و حفظ `CLS = 0`.
- **اجزای مقایسه‌ای متصل به `src/lib/alpari-math.ts` و `src/data/alpari.json`:**
  - `AccountCardsGrid.astro` (۴ کارت برای ۵ حساب فعال + یادداشت توقف `Nano MT4`)
  - `EurusdCostBar.astro` (نمودار هزینه ۱ لات `EURUSD`: `$16.50` استاندارد، `$8.54` ECN MT4، `$6.00` Pro ECN MT5)
  - `AlpariAccountsMatrix.astro` (ماتریس تمام‌عرض `max-w-[75rem]` در دسکتاپ بدون بریدگی افقی + جمع‌شده در `<details>` روی موبایل)
- **عنوان تغییر اولیه:** new-article: انواع حساب آلپاری (`content-alpari-accounts` · `2026-12-23`)
- **آخرین ارتقای معماری و UX:** `tech-design-system-v2-and-landing-layouts` (`2026-12-23`)

---
route: "/"
type: hub
cluster: site-wide
intent: commercial
status: live
primaryKeyword: "بروکر آلپاری"
secondaryKeywords:
  - "سایت آلپاری برای ایرانیان"
  - "بررسی بروکر آلپاری"
  - "راهنمای کامل آلپاری"
dependsOnFacts:
  - "regulation.*"
  - "accounts.*"
  - "onboardingAndKyc.*"
  - "fundingAndWithdrawals.*"
  - "offersAndRewards.*"
  - "tradingLimitsAndProtections.*"
  - "sources.misa-register"
  - "sources.alpari-misa-license-pdf"
  - "sources.comoros-bcc-notice"
  - "sources.fincomm-withdrawal"
verifyTier: commercial
lastVerified: 2026-12-24
lastRefreshed: 2026-12-24
---

# اسپک زنده صفحه اصلی (`/`)

## هدف و محدوده صفحه
- صفحه اصلی مرجع فارسی آلپاری با معماری **Obsidian Alpine Editorial (DESIGN.md v3.0)** و فونت‌های متغیر خودمیزبان `Vazirmatn` + `Inter` (`0 KB` جاوااسکریپت پیش‌فرض):
  1. هیروی تیره ابسیدین مات (`HomeDarkHero.astro` با `#111113 -> #141416`، سیلوئت ملایم قله‌ها، بدون گرید و بدون هیچ شباهتی به پنل‌های آبی‌سرمه‌ای/زمردی) همراه با کارت تله‌متری «آلپاری در یک نگاه» (`#1A1A1E` + نوار منشوری `3px`) و مسیر تصمیم داخلی به `/guides/alpari-accounts#account-finder`.
  2. باند دو ستونه «ارزیابی بی‌تعارف بروکر» (`HomeVerdictBand.astro` شامل مزایای عملی و محدودیت‌های حقوقی `MISA T2023236`، اطلاعیه BCC و خروج از فایننشال کامیشن با لینک مستقیم اسناد).
  3. ۴ کارت مقایسه‌ای حساب‌های فعال (`HomeAccountsStrip.astro`: `Micro MT4`، `Standard MT4/MT5`، `ECN MT4`، `Pro ECN`) با سلسله‌مراتب سخت‌گیرانه سه‌سطحی CTA (فقط کارت شاخص `Standard` دارای دکمه توپر Primary و ۳ کارت دیگر Secondary، یادداشت توقف `Nano MT4` با لینک Tier-3 و هم‌ترازی افقی کامل باکس‌های واریز).
  4. نقشه موضوعی ۴ ستونه (`HomeTopicDirectory.astro` بدون تامبنیل‌های فشرده و با آیکون‌های ابسیدین تمیز) متصل به تمامی راهنماها و ابزارهای کلیدی.
  5. پرسش‌های متداول بومی (`<details>`) و باند پایانی تیره ابسیدین (`ClosingCtaBand.astro` متقارن با هیروی تیره) + فوتر روشن با `SITE.disclaimer`.

## مرز ضد هم‌نوع‌خواری (Anti-Cannibalization Boundary)
- نباید کلمه کلیدی اصلی مسیرهای `/guides/alpari-regulation-credibility` («اعتبار و رگوله آلپاری»)، `/guides/alpari-registration` («ثبت‌نام در آلپاری») یا `/guides/alpari-accounts` («انواع حساب آلپاری») را به‌عنوان تمرکز اصلی هدف بگیرد.
- خلاصه‌های کوتاه نمایش داده و با لینک داخلی به صفحات مالک هدایت می‌کند.

## لینک‌های داخلی
- **خروجی فعلی:** `/guides/alpari-accounts` (هدر، هیرو `#account-finder`، کارت‌ها و باند پایانی)، `/guides`، `/comparisons`، صفحات اعتماد فوتر (`/about`، `/editorial-policy`، `/affiliate-disclosure`، `/contact`) و لینک‌های متمرکز `/go/signup`، `/go/standard`، `/go/ecn`، `/go/pro-ecn` (`rel="nofollow sponsored noopener"`).
- **لینک‌های آتی در انتظار انتشار:** `/guides/alpari-regulation-credibility`، `/guides/alpari-spreads-commissions`، `/guides/alpari-deposit-withdrawal`، `/tools/spread-commission-calculator`.

## تاریخچه تغییرات
- `2026-12-24`: ارتقا به سیستم طراحی **v3.0 (Obsidian Alpine Editorial)** شامل هیروی تیره ابسیدین مات، سلسله‌مراتب سه‌سطحی CTA (کاهش دکمه‌های توپر نمای حساب‌ها از ۶ به ۱)، هم‌ترازی افقی کارت‌های حساب و حذف تامبنیل‌های فشرده `HomeTopicDirectory`.
- `2026-12-23`: بازطراحی کامل ۵ بانده در سیستم طراحی v2 (Direction A)، حذف `SourcesBox` از صفحه اصلی با حفظ لینک مستقیم اسناد MISA و FinComm، حذف تاریخ ISO نمایان و اتصال مستقیم به `/guides/alpari-accounts#account-finder`.
- `2026-12-22`: تکمیل `src/data/alpari.json` با صفر `TODO_VERIFY` و بازتاب در `/` و `/llms.txt`.
- `2026-12-18`: همگام‌سازی ارقام راستی‌آزمایی‌شده ۵ حساب فعال، افزودن اطلاعیه BCC و تاریخ خروج فایننشال کامیشن.
- `2026-12-17`: راه‌اندازی نسخه پایه فاز ۰ و ۰.۵ متصل به `src/data/alpari.json`.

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
lastVerified: 2026-12-22
lastRefreshed: 2026-12-23
---

# اسپک زنده صفحه اصلی (`/`)

## هدف و محدوده صفحه
- صفحه اصلی مرجع فارسی آلپاری با معماری ۵ بانده **Direction A (Fintech Precision Editorial)** و فونت‌های متغیر خودمیزبان `Vazirmatn` + `Inter` (`0 KB` جاوااسکریپت پیش‌فرض):
  1. هیروی دو ستونه روشن (`#F0F6FA`) با کارت «آلپاری در یک نگاه» و مسیر تصمیم داخلی به `/guides/alpari-accounts#account-finder`.
  2. ۴ کارت مقایسه‌ای حساب‌های فعال (`Micro MT4`، `Standard MT4/MT5`، `ECN MT4`، `Pro ECN`) به‌همراه یادداشت توقف `Nano MT4` و CTAهای افیلیت اختصاصی.
  3. هاب راهنماها و مسیرهای دسترسی سریع به خوشه‌های محتوایی.
  4. باند دو ستونه «شارژ، برداشت و احراز هویت ایرانیان» در برابر «اعتبار و رگولاتوری بدون تعارف» (`MISA T2023236` با PDF رسمی مهر `2025-05-29`، اطلاعیه BCC `2025-12-10` و لغو عضویت فایننشال کامیشن `2024-01-27`) + افشای افیلیت یک‌خطی.
  5. باند تیره پایانی (`#0F172A`) برای تصمیم‌گیری و افتتاح حساب.

## مرز ضد هم‌نوع‌خواری (Anti-Cannibalization Boundary)
- نباید کلمه کلیدی اصلی مسیرهای `/guides/alpari-regulation-credibility` («اعتبار و رگوله آلپاری»)، `/guides/alpari-registration` («ثبت‌نام در آلپاری») یا `/guides/alpari-accounts` («انواع حساب آلپاری») را به‌عنوان تمرکز اصلی هدف بگیرد.
- خلاصه‌های کوتاه نمایش داده و با لینک داخلی به صفحات مالک هدایت می‌کند.

## لینک‌های داخلی
- **خروجی فعلی:** `/guides/alpari-accounts` (هدر، هیرو `#account-finder`، کارت‌ها و باند پایانی)، `/guides`، `/comparisons`، صفحات اعتماد فوتر (`/about`، `/editorial-policy`، `/affiliate-disclosure`، `/contact`) و لینک‌های متمرکز `/go/signup`، `/go/standard`، `/go/ecn`، `/go/pro-ecn` (`rel="nofollow sponsored noopener"`).
- **لینک‌های آتی در انتظار انتشار:** `/guides/alpari-regulation-credibility`، `/guides/alpari-spreads-commissions`، `/guides/alpari-deposit-withdrawal`، `/tools/spread-commission-calculator`.

## تاریخچه تغییرات
- `2026-12-23`: بازطراحی کامل ۵ بانده در سیستم طراحی v2 (Direction A)، حذف `SourcesBox` از صفحه اصلی با حفظ لینک مستقیم اسناد MISA و FinComm، حذف تاریخ ISO نمایان و اتصال مستقیم به `/guides/alpari-accounts#account-finder`.
- `2026-12-22`: تکمیل `src/data/alpari.json` با صفر `TODO_VERIFY` و بازتاب در `/` و `/llms.txt`.
- `2026-12-18`: همگام‌سازی ارقام راستی‌آزمایی‌شده ۵ حساب فعال، افزودن اطلاعیه BCC و تاریخ خروج فایننشال کامیشن.
- `2026-12-17`: راه‌اندازی نسخه پایه فاز ۰ و ۰.۵ متصل به `src/data/alpari.json`.

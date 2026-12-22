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
lastRefreshed: 2026-12-22
---

# اسپک زنده صفحه اصلی (`/`)

## هدف و محدوده صفحه
- صفحه اصلی مرجع مستقل فارسی برای مرور کلی بروکر آلپاری، خلاصه جدول حساب‌ها و شرایط کلیدی معامله‌گران ایرانی (KYC، واریز/برداشت کریپتو و TC Pay، کارمزد عدم فعالیت، بونوس `ALPARI500`، برنامه `Alpari Rewards` و سقف حساب‌ها) از `src/data/alpari.json`، شفافیت وضعیت رگولاتوری آفشور (`MISA T2023236` و PDF رسمی `2025-05-29`)، اطلاعیه بانک مرکزی کوموروس (`2025-12-10`) و لغو عضویت فایننشال کامیشن (تاریخ اثر `2024-01-27` / اعلام `2024-02-06`)، و هدایت به مسیر متمرکز `/go/signup`.

## مرز ضد هم‌نوع‌خواری (Anti-Cannibalization Boundary)
- نباید کلمه کلیدی اصلی مسیرهای `/guides/alpari-regulation-credibility` («اعتبار و رگوله آلپاری»)، `/guides/alpari-registration` («ثبت‌نام در آلپاری») یا `/guides/alpari-accounts` («انواع حساب آلپاری») را به‌عنوان تمرکز اصلی هدف بگیرد.
- خلاصه‌های کوتاه نمایش داده و با لینک داخلی به صفحات مالک هدایت می‌کند.

## لینک‌های داخلی
- **خروجی فعلی:** `/editorial-policy`، `/about`، `/affiliate-disclosure`، `/contact` (فوتر) و `/go/signup?src=home-starter` (`rel="nofollow sponsored noopener"`).
- **لینک‌های آتی در انتظار انتشار:** `/guides/alpari-accounts`، `/guides/alpari-regulation-credibility`، `/guides/alpari-spreads-commissions`، `/guides/alpari-deposit-withdrawal`، `/tools/spread-commission-calculator`.

## تاریخچه تغییرات
- `2026-12-22`: تکمیل `src/data/alpari.json` با صفر `TODO_VERIFY` (ثبت PDF رسمی مجوز MISA مهر `2025-05-29`، بستن صادقانه چنج‌لاگ Nano/Micro و افزودن ۴ بخش اتمیک و متغیرمحور: `onboardingAndKyc`، `fundingAndWithdrawals`، `offersAndRewards` و `tradingLimitsAndProtections`) و بازتاب در `/` و `/llms.txt`.
- `2026-12-18`: همگام‌سازی ارقام راستی‌آزمایی‌شده ۵ حساب فعال، افزودن اطلاعیه بانک مرکزی کوموروس (`2025-12-10`) و تصحیح تاریخ اثر خروج از فایننشال کامیشن (`2024-01-27`) از طریق تغییر `fact-verify-alpari-core`.
- `2026-12-17`: راه‌اندازی نسخه پایه فاز ۰ و ۰.۵ متصل به `src/data/alpari.json` (فاز طراحی بصری در `DESIGN.md` هنوز باز است).

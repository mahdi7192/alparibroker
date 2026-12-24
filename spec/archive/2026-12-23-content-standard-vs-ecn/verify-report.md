# گزارش راستی‌آزمایی مستقل — `content-standard-vs-ecn`

- **مسیر / نوع:** `content/new-article` (`/comparisons/standard-vs-ecn`)

## ۱. گیت‌های ماشینی
- `pnpm check`: PASS (۰ خطا، ۰ هشدار در ۳۸ فایل)
- `pnpm build`: PASS (۲۱ صفحه استاتیک، ۰ کیلوبایت JS اضافه، انتشار مستقیم در `/comparisons/standard-vs-ecn` و به‌روزرسانی خودکار کارت در `/comparisons`)
- `pnpm run seo:audit`: PASS (تطابق ۱۰۰٪ ۹ منبع رسمی در `<SourcesBox />` و JSON-LD `citation`، عبور گیت‌های ۱ تا ۵ هم‌نوع‌خواری بدون هیچ هشدار Jaccard)
- `pnpm run spec:validate`: PASS (۰ خطا، ۰ هشدار)
- بررسی خروجی `dist/`: ۰ لینک داخلی شکسته، ۰ `TODO_VERIFY`، تطابق لنگر هیرو `#std-vs-ecn-table`.

## ۲. بررسی بازرس مستقل (Independent Verifier)
- **نتیجه بازبینی مستقل (کانتکست تازه — Subagent `4996358d`):** **PASS / APPROVED** پس از اعمال اصلاحات دور اول.
- تطابق ۱۰۰٪ محاسبات صرفه‌جویی (`EURUSD` `$16.50` در برابر `$8.54`، `XAUUSD` `$35.90` در برابر `$31.90`، `BITCOIN` `6190` در برابر `3730` پوینت)، استاپ‌اوت یکسان `20%`، تک‌پلتفرمی `MT4` در `ECN` و لینک‌های برگشتی در `alpari-accounts.mdx`.
- اصلاح ایزوله‌سازی BiDi (`\u2066...\u2069`) و `.num-tabular` در `StandardVsEcnTable.astro`، افزودن منابع `Alpari Rewards` و `ALPARI500`، و اصلاح لحن CTA پایانی تأیید شد.

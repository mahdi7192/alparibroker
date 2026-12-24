# گزارش راستی‌آزمایی مستقل — `content-alpari-spreads-commissions`

- **مسیر / نوع:** `content/new-article` (`/guides/alpari-spreads-commissions`)

## ۱. گیت‌های ماشینی
- `pnpm check`: PASS (۰ خطا، ۰ هشدار در ۳۸ فایل)
- `pnpm build`: PASS (۲۱ صفحه استاتیک، ۰ کیلوبایت JS اضافه)
- `pnpm run seo:audit`: PASS (تطابق ۱۰۰٪ ۷ منبع Tier 2–3 در `<SourcesBox />` و JSON-LD `citation`، عبور گیت‌های ۱ تا ۵ هم‌نوع‌خواری)
- `pnpm run spec:validate`: PASS (۰ خطا، ۰ هشدار)
- بررسی خروجی `dist/`: ۰ لینک داخلی شکسته، ۰ `TODO_VERIFY`، تطابق لنگر هیرو `#spreads-matrix`.

## ۲. بررسی بازرس مستقل (Independent Verifier)
- **نتیجه بازبینی مستقل (کانتکست تازه — Subagent `8d49c385`):** **PASS / APPROVED** پس از اعمال اصلاحات نهایی.
- تطابق ۱۰۰٪ جدول ۱۱ نماد `Pro ECN MT5`، محاسبات `EURUSD` (`$16.50`/`$8.54`/`$6.00`)، کمیسیون ۶ طبقه دارایی (شامل سهام امارات `0.04%` و شفاف‌سازی ابهام `$18` در میلیون فلزات)، تفاوت کسر MT4/MT5 و هزینه‌های غیرمعاملاتی.
- حذف `.ltr-isolate` از روی واژه‌های فارسی در `SpreadsMatrix.astro` و `guides/[id].astro`، اصلاح تیتر «جدول زنده» به «جدول مشخصات قراردادها» و جایگزینی تمام افعال اداری تأیید شد.

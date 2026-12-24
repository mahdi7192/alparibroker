# گزارش راستی‌آزمایی مستقل — `content-alpari-gold-xauusd-spread`

- **مسیر / نوع:** `content/new-article` (`/guides/alpari-gold-xauusd-spread`)

## ۱. گیت‌های ماشینی
- `pnpm check`: PASS (۰ خطا، ۰ هشدار در ۳۸ فایل)
- `pnpm build`: PASS (۲۱ صفحه استاتیک، ۰ کیلوبایت JS اضافه)
- `pnpm run seo:audit`: PASS (تطابق ۱۰۰٪ ۷ منبع Tier 2–3 در `<SourcesBox />` و JSON-LD `citation`، عبور گیت‌های ۱ تا ۵ هم‌نوع‌خواری)
- `pnpm run spec:validate`: PASS (۰ خطا، ۰ هشدار)
- بررسی خروجی `dist/`: ۰ لینک داخلی شکسته، ۰ `TODO_VERIFY`، تطابق لنگر هیرو `#gold-spread-matrix`.

## ۲. بررسی بازرس مستقل (Independent Verifier)
- **نتیجه بازبینی مستقل (کانتکست تازه — Subagent `8d49c385`):** **PASS / APPROVED** پس از اعمال اصلاحات نهایی.
- تطابق ۱۰۰٪ اعداد طلا (`35.9`، `31.9`، `9.08` پوینت، `XAUUSD`/`XAUUSD_i`/`XAUUSD_m`، `DMR` روزانه `1:200` و جمعه `1:100`، سواپ‌فری `3`/`30` روز و کارمزد `-60`) و محاسبات هر دو سناریوی کمیسیون `$18` در میلیون با افشای شفاف ابهام مستندات رسمی.
- اصلاح BiDi هیرو در `guides/[id].astro`، ایزوله‌سازی مقادیر `$` و فارسی‌سازی `swapFreeDays` در `GoldSpreadComparison.astro` و اصلاح فعل اداری تأیید شد.

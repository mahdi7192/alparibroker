# گزارش راستی‌آزمایی مستقل — `content-alpari-regulation-credibility`

- **مسیر / نوع:** `content/new-article` (`/guides/alpari-regulation-credibility`)

## ۱. گیت‌های ماشینی
- `pnpm check`: PASS (۰ خطا، ۰ هشدار در ۳۸ فایل)
- `pnpm build`: PASS (۲۱ صفحه استاتیک، ۰ کیلوبایت JS اضافه)
- `pnpm run seo:audit`: PASS (تطابق ۱۰۰٪ ۷ منبع Tier 1–2 در `<SourcesBox />` و JSON-LD `citation`، نبود ادعای جعلی یا کم‌نمایی رگولاتوری آفشور، عبور گیت‌های ۱ تا ۵ هم‌نوع‌خواری)
- `pnpm run spec:validate`: PASS (۰ خطا، ۰ هشدار)
- بررسی خروجی `dist/`: ۰ لینک داخلی شکسته، ۰ `TODO_VERIFY`، تطابق لنگر هیرو `#regulation-timeline`.

## ۲. بررسی بازرس مستقل (Independent Verifier)
- **نتیجه بازبینی مستقل (کانتکست تازه — Subagent `8d49c385`):** **PASS / APPROVED** پس از اعمال اصلاحات نهایی.
- تطابق ۱۰۰٪ تمامی مستندات Tier 1–2 (`Parlance Trading Ltd`، `HY00423015`، `T2023236`، `$250,000`، اسنپ‌شات دسامبر ۲۰۲۴ `mwaliregistrar.net`، PDF مهر ۲۹ می ۲۰۲۵، خروج ۲۷ ژانویه ۲۰۲۴ از فایننشال کامیشن، اطلاعیه ۱۰ دسامبر ۲۰۲۵ BCC، پذیرش ایران در `ALPARI500`، نبود تضمین NBP).
- ایزوله‌سازی BiDi مقدار `$250,000` و `HY00423015` در `RegulationTimeline.astro` و `guides/[id].astro` و خروجی `dist/` تأیید شد.

# گزارش راستی‌آزمایی مستقل — `tech-design-system-v2-and-landing-layouts`

- **مسیر / نوع:** `tech/tech-design`
- **تاریخ اجرای گیت ماشینی:** `2026-12-23`

## ۱. گیت‌های ماشینی
- **`pnpm check`:** ✅ Passed — `0 errors`, `0 warnings`, `1 hint` (pre-existing Zod `.url()` deprecation hint in `src/content.config.ts`).
- **`pnpm build`:** ✅ Passed — 14 static pages built, `sitemap-index.xml` and `llms.txt` generated, **0 external `.js` bundles** emitted (`0 KB` client JS on `/`, hubs, and all 4 trust pages; inlined zero-dep Vanilla TS on `/guides/alpari-accounts/` = `867 B` gzipped).
- **`pnpm run seo:audit`:** ✅ Passed — 8 indexable pages, 5 `/go/` redirect routes, 42 mapped routes, Trust/YMYL checks, 1:1 visible citation parity inside collapsed `<details class="sources-drawer">`, zero affiliate `/go/` leaks on trust pages, `sitemap-index.xml`, `robots.txt`, and `llms.txt` verified.
- **`pnpm run spec:validate`:** ✅ Passed — zero errors, zero warnings.
- **فونت‌های متغیر (`public/fonts/`):**
  - `Vazirmatn-Arabic-VF.woff2`: `46,272` bytes (`45.2 KB`, valid WOFF2 TrueType, `400..800`, Arabic/Persian + `U+200C-200E`)
  - `Inter-Latin-VF.woff2`: `48,260` bytes (`47.1 KB`, valid WOFF2 TrueType, `400..800`, Basic Latin/digits/currency, excluding `U+200C`)
  - مجموع حجم فونت: **`94,532` bytes (`92.32 KB <= 120 KB`)** در ۲ فایل preloaded؛ فایل‌های قدیمی `Samim-*.woff2` حذف شدند.
- **تست `src/lib/format.ts` در Node:** `formatJalaliMonthYear('2026-12-22') === 'دی ۱۴۰۵'`، `formatJalaliMonthYear('2026-12-21') === 'آذر ۱۴۰۵'`، `toPersianDigits(20) === '۲۰'`.
- **بررسی CSS و RTL:** قوانین `.prose` به‌صورت unlayered خروجی گرفتند؛ `.header-frosted` دارای شفافیت `0.97`؛ aliasهای منسوخ موج A (`--color-primary`، `--color-violet`، `.band-dark-hero`) و `AlpariAccountsTiersChart.astro` پاک‌سازی شدند؛ صفر نقض CSS فیزیکی در کل `src/`.

## ۲. بررسی بازرس مستقل (Independent Verifier — Wave C)
- **بازرس مستقل Maker-Checker (`@challenger`، پیام #19):** تایید صحت تمام گیت‌ها، صفر نشت اصطلاحات داخلی/افیلیت، تایید ریاضیات `EURUSD` (`$16.50` / `$8.54` / `$6.00`) و هر ۲۷ حالت `#account-finder`. تمامی موارد P1/P2 (تصحیح تعداد `۵ حساب فعال` در متا دیسکریپشن `/`، حذف تاریخ ISO نمایان `(2024-01-27)` در `/`، اصلاح ۷ مورد نیم‌فاصله `به‌ازای` و `به‌صورت سنتی`، حذف کدهای بلااستفاده و همگام‌سازی `spec/truth/`) اعمال و مجدداً تایید شد.
- **بازرس بصری و تعاملی (`@visual-auditor`، پیام #20):** تایید رفع تمامی باگ‌های P0/P1 موج پیشین، کاهش ۵۶٪ ارتفاع دسکتاپ و ۴۶٪ ارتفاع موبایل `/guides/alpari-accounts/`، تست زنده ۲۷ حالت `#account-finder` با `0` خطای کنسول و `CLS = 0`. تمامی موارد P1/P2 بصری (فاصله `fieldset`های `#account-finder` و قفل ارتفاع `lg:min-h-[32.5rem]`، حذف پرانتزهای شکسته در کارت ۲×۲ هیرو موبایل، تراز ردیف دوم `AccountCardsGrid` موبایل، تراز هدر ۴ کارت صفحه اصلی با `md:min-h-[4.25rem]` و جداسازی BiDi ارقام `$` با `\u2066...\u2069`) اعمال شد.

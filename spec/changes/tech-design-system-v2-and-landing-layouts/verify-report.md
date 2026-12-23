# گزارش راستی‌آزمایی مستقل — `tech-design-system-v2-and-landing-layouts`

- **مسیر / نوع:** `tech/tech-design`
- **تاریخ اجرای گیت ماشینی:** `2026-12-23`

## ۱. گیت‌های ماشینی
- **`pnpm check`:** ✅ Passed — 30 files checked, `0 errors`, `0 warnings`, `1 hint` (pre-existing Zod `.url()` deprecation hint in `src/content.config.ts`).
- **`pnpm build`:** ✅ Passed — 14 static pages built in `472ms`, `sitemap-index.xml` and `llms.txt` generated, **0 `.js` bundles** emitted (`0 KB` default client JS).
- **`pnpm run seo:audit`:** ✅ Passed — 8 indexable pages, 5 `/go/` redirect routes, 42 mapped routes, Trust/YMYL checks, 1:1 visible citation parity inside collapsed `<details class="sources-drawer">`, zero affiliate `/go/` leaks on trust pages, `sitemap-index.xml`, `robots.txt`, and `llms.txt` verified.
- **`pnpm run spec:validate`:** ✅ Passed — zero errors, zero warnings.
- **فونت‌های متغیر (`public/fonts/`):**
  - `Vazirmatn-Arabic-VF.woff2`: `46,272` bytes (`45.2 KB`, valid WOFF2 TrueType, `400..800`, Arabic/Persian + `U+200C-200E`)
  - `Inter-Latin-VF.woff2`: `48,260` bytes (`47.1 KB`, valid WOFF2 TrueType, `400..800`, Basic Latin/digits/currency, excluding `U+200C`)
  - مجموع حجم فونت: **`94,532` bytes (`92.32 KB <= 120 KB`)** در ۲ فایل preloaded؛ فایل‌های قدیمی `Samim-*.woff2` حذف شدند.
- **تست `src/lib/format.ts` در Node:** `formatJalaliMonthYear('2026-12-22') === 'دی ۱۴۰۵'`، `formatJalaliMonthYear('2026-12-21') === 'آذر ۱۴۰۵'`، `toPersianDigits(20) === '۲۰'`.
- **بررسی CSS و RTL:** قوانین `.prose` به‌صورت unlayered خروجی گرفتند (`font-style: normal`، `quotes: none`، `content: none` روی `code::before/after`)؛ `.header-frosted` دارای شفافیت `0.97` (`#fffffff7`)؛ صفر نقض CSS فیزیکی (`ml-`/`mr-`/`pl-`/`pr-`) در فایل‌های تغییریافته؛ کلیدهای خام `pubDate`/`updatedDate`/`lastVerified` از `/editorial-policy` حذف شدند.

## ۲. بررسی بازرس مستقل (Independent Verifier)
در انتظار بررسی مستقل موج C (Wave C Visual QA + Maker-Checker) پیش از آرشیو بسته تغییر.

---
specId: foundation
track: tech
status: live
phase: "Phase 0 + Phase 1 Complete"
lastVerified: 2026-12-23
designLocked: false
---

# مشخصات زنده زیرساخت فنی (Tech Foundation Baseline)

این سند آیینه وضعیت فعلی زیرساخت فنی و سیستم طراحی وب‌سایت پس از تکمیل فاز ۱ (دیزاین سیستم) و در آستانه ورود به فاز ۲ (مسیرهای داینامیک، مقالات موج ۱ و ابزارها) است.

## ۱. استک و پیکربندی بیلد
- **فریم‌ورک:** Astro `7.5.x` با خروجی تمام‌استاتیک (`output: 'static'`)، بدون اسلش پایانی (`trailingSlash: 'never'`) و `compressHTML: true`.
- **کامپایلر و اسکیما:** کامپایلر Rust در `.astro` (الزام بستن دقیق تمام تگ‌ها)، اسکیمای یکپارچه Content Layer در `src/content.config.ts` با `glob()` از `astro/loaders` و `z` از `astro/zod`. مسیر `src/fetch.ts` رزرو Astro 7 است و نباید ساخته شود.
- **استایلینگ و دیزاین سیستم:** Tailwind CSS v4 (`@tailwindcss/vite` + `@tailwindcss/typography`) در `src/styles/global.css` مطابق `DESIGN.md` نهایی‌شده (تم تضاد عمیق `#02091D` + فونت محلی `Samim` `.woff2` در `public/fonts/` + گرید ۱۲ ستونه `max-w-[75rem]` + CSS ۱۰۰٪ منطقی RTL).
- **جاوااسکریپت سمت کلاینت:** صفر پیش‌فرض (`0 KB` در صفحات متنی). ابزارهای تعاملی آینده فقط با `client:visible` یا `client:idle` بارگذاری می‌شوند.

## ۲. مسیرها و کامپوننت‌های فعال کنونی (Phase 0 + Phase 1)
- **صفحه‌های زنده (`5` صفحه ایندکس‌پذیر):** `/`، `/about`، `/editorial-policy`، `/affiliate-disclosure`، `/contact`.
- **زیرساخت غیرقابل ایندکس و خزش:** `/go/[slug]` (`noindex, nofollow` + ریدایرکت مرکزی بر پایه `src/data/affiliate.json`)، `/404`، `public/favicon.svg`، `public/robots.txt`، `sitemap-index.xml`، و `/llms.txt` (`src/pages/llms.txt.ts`).
- **لایه‌ها و کامپوننت‌های هسته:** `BaseLayout.astro`، `ArticleLayout.astro`، `BrandMark.astro`، `SEOHead.astro`، `JsonLd.astro` (گراف `@graph` با سیاست‌های تحریریه و citation parity)، `AffiliateLink.astro`، `AffiliateDisclosure.astro`، و `SourcesBox.astro`.

## ۳. بودجه عملکرد و گیت‌های کیفیت
- **هدف Lighthouse:** ۹۸ تا ۱۰۰ روی موبایل و دسکتاپ، `CLS = 0`، زبان `lang="fa" dir="rtl"`.
- **گیت انتشار اجباری:**
  ```bash
  pnpm check && pnpm build && pnpm run seo:audit
  ```
- **مکان‌های پیکربندی در انتظار (`TODO_CONFIGURE`):** لینک‌های نهایی در `src/data/affiliate.json` و ایمیل تماس در `src/data/site.ts`.

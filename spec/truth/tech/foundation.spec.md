---
specId: foundation
track: tech
status: live
phase: "Phase 0 & Phase 0.5"
lastVerified: 2026-12-18
designLocked: true
---

# مشخصات زنده زیرساخت فنی (Tech Foundation Baseline)

این سند آیینه وضعیت فعلی زیرساخت فنی و قوانین مهندسی وب‌سایت پیش از شروع فاز ۱ (دیزاین) و فاز ۲ (تولید محتوا و ابزارها) است.

## ۱. استک و پیکربندی بیلد
- **فریم‌ورک:** Astro `7.5.x` با خروجی تمام‌استاتیک (`output: 'static'`)، بدون اسلش پایانی (`trailingSlash: 'never'`) و `compressHTML: true`.
- **کامپایلر و اسکیما:** کامپایلر Rust در `.astro` (الزام بستن دقیق تمام تگ‌ها)، اسکیمای یکپارچه Content Layer در `src/content.config.ts` با `glob()` از `astro/loaders` و `z` از `astro/zod`. مسیر `src/fetch.ts` رزرو Astro 7 است و نباید ساخته شود.
- **استایلینگ:** Tailwind CSS v4 (`@tailwindcss/vite` + `@tailwindcss/typography`) در `src/styles/global.css`. فایل `DESIGN.md` در وضعیت انتظار فاز ۱ قفل است؛ افزودن رنگ، توکن یا فونت سفارشی پیش از نهایی شدن `DESIGN.md` ممنوع است.
- **جاوااسکریپت سمت کلاینت:** صفر پیش‌فرض (`0 KB` در صفحات متنی). ابزارهای تعاملی آینده فقط با `client:visible` یا `client:idle` بارگذاری می‌شوند.

## ۲. مسیرها و کامپوننت‌های فعال کنونی (Phase 0 + 0.5)
- **صفحه‌های زنده (`5` صفحه ایندکس‌پذیر):** `/`، `/about`، `/editorial-policy`، `/affiliate-disclosure`، `/contact`.
- **زیرساخت غیرقابل ایندکس و خزش:** `/go/[slug]` (`noindex, nofollow` + ریدایرکت مرکزی بر پایه `src/data/affiliate.json`)، `/404`، `public/robots.txt`، `sitemap-index.xml`، و `/llms.txt` (`src/pages/llms.txt.ts`).
- **کامپوننت‌های هسته:** `BaseLayout.astro`، `SEOHead.astro`، `JsonLd.astro` (گراف `@graph` با سیاست‌های تحریریه و citation parity)، `AffiliateLink.astro`، `AffiliateDisclosure.astro`، و `SourcesBox.astro`.

## ۳. بودجه عملکرد و گیت‌های کیفیت
- **هدف Lighthouse:** ۹۸ تا ۱۰۰ روی موبایل و دسکتاپ، `CLS = 0`، زبان `lang="fa" dir="rtl"`.
- **گیت انتشار اجباری:**
  ```bash
  pnpm check && pnpm build && pnpm run seo:audit
  ```
- **مکان‌های پیکربندی در انتظار (`TODO_CONFIGURE`):** لینک‌های نهایی در `src/data/affiliate.json` و ایمیل تماس در `src/data/site.ts`.

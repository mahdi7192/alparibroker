---
specId: tech-dynamic-routes-and-nav
track: tech
changeType: tech-infra
status: live
lastVerified: 2026-12-23
---

# مسیرهای پویا، هاب‌های راهنما و مقایسه و ناوبری اصلی فاز ۲

- **تغییر بایگانی‌شده:** `tech-dynamic-routes-and-nav`
- **تاریخ بایگانی:** `2026-12-23`

# پروپوزال تغییر فنی: مسیرهای پویا، هاب‌های راهنما و مقایسه و ناوبری اصلی (`tech-dynamic-routes-and-nav`)

- **نوع تغییر:** `tech-infra`
- **مسیرهای کلیدی:** `/guides`، `/guides/[id]`، `/comparisons`، `/comparisons/[id]`، ناوبری اصلی و `/llms.txt`

## ۱. مسئله و هدف تغییر
در پایان فاز ۱، سیستم طراحی بصری (`DESIGN.md`)، صفحه اصلی و صفحات اعتماد راه‌اندازی شدند؛ اما برای انتشار موج اول مقالات فاز ۲ هنوز مسیرهای پویا برای رندر ورودی‌های Astro 7 Content Layer (`guides` و `comparisons`)، صفحات هاب پشتیبان منوی ناوبری اصلی و منوی ریسپانسیو بدون جاوااسکریپت پیاده‌سازی نشده‌اند.

**اهداف و معیارهای موفقیت:**
- رندر کامل و تایپ‌سیف مقالات MDX/Markdown در `/guides/[id]` و `/comparisons/[id]` با پشتیبانی ایمن از حالت ۰ مقاله منتشرشده.
- هم‌ترازی کامل داده‌های ساختاریافته (`Article` + `citation` + `isBasedOn` + `BreadcrumbList` + `FAQPage`) با الزامات `scripts/seo-audit.mjs`.
- راه‌اندازی صفحات هاب `/guides` و `/comparisons` با اسکیمای `CollectionPage`، داده‌های راستی‌آزمایی‌شده از `src/data/alpari.json` و صفر لینک شکسته (۴۰۴).
- به‌روزرسانی ناوبری اصلی (`SITE.navigation`) و هدر `BaseLayout.astro` با وضعیت فعال `aria-current="page"` و منوی موبایل کاملاً بدون جاوااسکریپت (`0 KB` client JS، `CLS = 0`).
- پاس شدن کامل `pnpm check && pnpm build && pnpm run seo:audit && pnpm run spec:validate tech-dynamic-routes-and-nav`.

## ۲. فایل‌ها و مسیرهای درگیر
- `src/pages/guides/[id].astro` (جدید) — مسیر پویا برای راهنماهای منتشرشده
- `src/pages/comparisons/[id].astro` (جدید) — مسیر پویا برای مقایسه‌های منتشرشده
- `src/pages/guides/index.astro` (جدید) — هاب خوشه‌های راهنمای آلپاری
- `src/pages/comparisons/index.astro` (جدید) — هاب مقایسه‌های حساب و بروکر
- `src/data/site.ts` — به‌روزرسانی `SITE.navigation` و نگاشت متادیتای فارسی خوشه‌ها
- `src/layouts/BaseLayout.astro` — پشتیبانی `extraNodes` برای JSON-LD، وضعیت فعال `aria-current="page"`، منوی موبایل `<details>` بدون JS و همگام‌سازی فوتر
- `src/layouts/ArticleLayout.astro` — نمایش دامنه راستی‌آزمایی، فهرست مطالب موبایل بدون JS و بخش مطالب مرتبط خوشه
- `src/pages/llms.txt.ts` — افزودن فهرست هاب‌های زنده و خروجی شفاف مقالات منتشرشده
- `src/styles/global.css` — استایل‌های منطقی RTL برای منوی موبایل و جداول/نقل‌قول‌های MDX بدون نقض `DESIGN.md`

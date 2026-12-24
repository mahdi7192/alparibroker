---
specId: tech-visual-identity-icons
track: tech
changeType: tech-feature
status: live
lastVerified: 2026-12-24
---

# Editorial visual identity, Nano Banana topic artwork & zero-JS SVG icon system

> **Superseded (Visual Artwork):** All 3D/raster topic artworks in this spec are retired and superseded by [tech-obsidian-alpine-editorial-v3.spec.md](./tech-obsidian-alpine-editorial-v3.spec.md) (`DESIGN.md` v3.0 — **Obsidian Financial Data-Plates**). Only `src/components/Icon.astro` (zero-JS SVG icon system) remains active.

- **تغییر بایگانی‌شده:** `tech-visual-identity-icons`
- **تاریخ بایگانی:** `2026-12-24`

# پروپوزال تغییر فنی: Editorial visual identity, Nano Banana topic artwork & zero-JS SVG icon system (`tech-visual-identity-icons`)

- **نوع تغییر:** `tech-feature`

## ۱. مسئله و هدف تغییر
در وضعیت فعلی، ساختار محتوایی، تایپوگرافی و چیدمان Direction A کیفیت بالایی دارد اما نبود کامل تصاویر اختصاصی و نبود سیستم آیکون یکپارچه باعث شده صفحات داخلی (`DecisionLandingLayout` و `ArticleLayout`) و کارت‌های فهرست صرفاً با متن تفکیک شوند و از نظر بصری شبیه هم به نظر برسند. همچنین فایل `public/og-default.png` که در `SITE.defaultOg.image` ارجاع شده بود وجود فیزیکی نداشت.

**هدف و معیار موفقیت:**
1. تعریف هویت بصری اختصاصی و یکپارچه (Architectural Glass & Slate — هماهنگ با پالت Direction A) و تولید ۹ اثر اختصاصی بدون متن با Nano Banana برای تفکیک واضح هر صفحه و خوشه موضوعی + ایجاد `public/og-default.png` واقعی (`1200×630`).
2. ساخت پک آیکون یکپارچه و بدون جاوااسکریپت (`src/components/Icon.astro`) با استایل stroke فین‌تکی (`24×24`, `stroke-width="1.75"`, `currentColor`) و استفاده هدفمند در ناوبری، کارت‌های صفحه اصلی، صفحات تصمیم‌گیری، راهنماها، مقایسه‌ها، ابزار و منابع.
3. حفظ کامل گاردریل‌های پروژه: `0 KB` جاوااسکریپت پیش‌فرض، `CLS = 0`، خروجی بهینه `AVIF/WebP` از طریق `astro:assets` (`<Picture>`), کنتراست WCAG 2.1 AA/AAA و پرهیز از شلوغی فوتر یا متن مقاله با تصاویر پس‌زمینه مزاحم.

## ۲. فایل‌ها و مسیرهای درگیر
- مستندات دیزاین: `DESIGN.md` (بخش ۵ — هویت بصری و آیکون)
- دارایی‌های تصویری: `src/assets/visuals/*.jpg` (۹ فایل)، `public/og-default.png`
- رجیستری و کامپوننت‌های جدید: `src/data/visuals.ts`, `src/components/Icon.astro`, `src/components/TopicArtwork.astro`
- لایه‌ها و استایل: `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/layouts/DecisionLandingLayout.astro`, `src/layouts/ArticleLayout.astro`, `src/components/SourcesBox.astro`
- صفحه اصلی و هاب‌ها: `src/pages/index.astro`, `src/components/home/*`, `src/pages/guides/index.astro`, `src/pages/guides/[id].astro`, `src/pages/comparisons/index.astro`, `src/pages/comparisons/[id].astro`, `src/pages/tools/spread-commission-calculator.astro`

## ۳. بازنگری نسخه دوم (v2 — تاییدشده توسط مالک پروژه)
- **بازطراحی ۸ تصویرسازی موضوعی برای درک فوری:** جایگزینی اشکال بیش‌ازحد انتزاعی با استعاره‌های فین‌تکی قابل تشخیص در همان سبک شیشه مات و سرمه‌ای (پوشه و کارت هویت با تیک سبز برای ثبت‌نام، ۳ کارت عضویت پله‌ای برای حساب‌ها، شمش طلا و کولیس برای اسپرد طلا، ماشین‌حساب و کندل برای اسپرد و کمیسیون، کیف پول و فلش انتقال برای واریز/برداشت، پرونده حقوقی مهرشده و ذره‌بین برای رگولاتوری، دسکتاپ/موبایل متصل به شبکه برای دسترسی متاتریدر، و ترازوی متوازن برای مقایسه‌ها).
- **دقیق‌تر شدن آیکون‌ها:** استفاده از `sprout` برای حساب Micro، `crown` برای Pro ECN، و `globe` یکدست برای دسترسی و نت‌ملی.
- **ارتقای فهرست «در این صفحه» در `ArticleLayout.astro`:** کارت ناوبری مشخص با خط عمودی سمت راست، نشانگر نقطه‌ای، و هایلایت فعال حین اسکرول و کلیک (`scroll-target-group: auto` + `:target-current` همراه با fallback سبک `IntersectionObserver`).
- **پولیش رابط کاربری:** حذف اسکرول‌بار پیش‌فرض زیر نوار پرش سریع در `DecisionLandingLayout.astro` و ایزوله‌کردن LTR لیست رمزارزها در `HomeVerdictBand.astro`.


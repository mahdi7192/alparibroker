---
specId: tech-design-system-v2-and-landing-layouts
track: tech
changeType: tech-design
status: live
lastVerified: 2026-12-23
---

# Design System v2, Variable Fonts, Core Layouts & Components

> **Superseded (Visual Tokens & Hero):** Visual tokens, palette, CTA hierarchy, and Dark Hero rules in this spec are superseded by [tech-obsidian-alpine-editorial-v3.spec.md](./tech-obsidian-alpine-editorial-v3.spec.md) and `DESIGN.md` v3.0 (**Obsidian Alpine Editorial**). Variable fonts (`Vazirmatn` + `Inter`) and core layout archetypes remain active.

- **تغییر بایگانی‌شده:** `tech-design-system-v2-and-landing-layouts`
- **تاریخ بایگانی:** `2026-12-23`

# پروپوزال تغییر فنی: Design System v2, Variable Fonts, Core Layouts & Components (`tech-design-system-v2-and-landing-layouts`)

- **نوع تغییر:** `tech-design`
- **تایید مالک پروژه:** ۴ تصمیم کلیدی (جهت بصری A، هیرو روشن + CTA داخلی هدر، محدوده ویجت بدون JS پیش‌فرض، استاندارد اعداد فارسی/لاتین) در `2026-12-23` تایید شد.

## ۱. مسئله و هدف تغییر
طراحی فاز ۱ (پالت تیره بنفش/نئون `#02091D` + فونت `Samim` + چیدمان بلاگ ۸ ستونه برای همه صفحات) باعث چند مشکل محسوس برای معامله‌گران ایرانی شده بود:
1. ظاهر شبیه قالب توسعه‌دهندگان/کریپتو (بنفش نئون و هدر تیره سنگین روی موبایل `390px`) و نبود رنگ اقدام مالی واضح (CTA).
2. باگ اولویت لایه در Tailwind v4 (`@tailwindcss/typography`) که نقل‌قول‌های فارسی را کج (italic) و `<code>` را با بک‌تیک نمایش می‌داد.
3. بریدگی افقی جداول در چیدمان ۸ ستونه مقالات و حجیم شدن پایین صفحه با ۲۰ کارت منبع بازشده.
4. تکرار مکرر عبارات تدافعی («بدون تست لایو»، «مرجع مستقل آموزشی»، نام کلیدهای داخلی) و نمایش معکوس تاریخ شمسی در صورت استفاده نادرست از `Intl.DateTimeFormat.format()`.

**هدف (Packet 1 — Wave A):** استقرار **Design System v2 (Direction A — Fintech Precision Editorial)**، مهاجرت به دو فونت متغیر سبک خودمیزبان (`Vazirmatn` + `Inter` با حجم کل `<= 120 KB`)، رفع کامل باگ `.prose` و شفافیت هدر، افزودن `DecisionLandingLayout.astro` و فیلد `archetype`، بازطراحی `ArticleLayout.astro`، `BaseLayout.astro`، `BrandMark.astro`، `SourcesBox.astro`، `AffiliateDisclosure.astro` و صفحات اعتماد بدون افزودن حتی ۱ بایت JS پیش‌فرض.

## ۲. فایل‌ها و مسیرهای درگیر
- اسناد حاکمیتی: `DESIGN.md`، `docs/seo-playbook.md` (§7.1 و §7.4)، `docs/content-strategy.md` (۹ قانون لحن تحریریه)
- فونت‌ها و آیکون: `public/fonts/Vazirmatn-Arabic-VF.woff2`، `public/fonts/Inter-Latin-VF.woff2` (حذف `Samim-*.woff2`)، `public/favicon.svg`
- استایل و ابزارک‌ها: `src/styles/global.css`، `src/lib/format.ts`، `src/content.config.ts`، `src/data/site.ts`
- کامپوننت‌ها و چیدمان‌ها: `src/components/BrandMark.astro`، `src/components/AffiliateLink.astro`، `src/components/AffiliateDisclosure.astro`، `src/components/SourcesBox.astro`، `src/layouts/BaseLayout.astro`، `src/layouts/DecisionLandingLayout.astro` (جدید)، `src/layouts/ArticleLayout.astro`
- مسیرها و صفحات اعتماد: `src/pages/guides/[id].astro`، `src/pages/comparisons/[id].astro`، `src/pages/about.astro`، `src/pages/editorial-policy.astro`، `src/pages/affiliate-disclosure.astro`، `src/pages/contact.astro`، `src/pages/404.astro`

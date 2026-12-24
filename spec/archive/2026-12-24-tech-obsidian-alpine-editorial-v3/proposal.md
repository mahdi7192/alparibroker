# پروپوزال تغییر فنی: Obsidian Alpine Editorial v3.0 — Dark Hero, CTA Hierarchy & Data-Plates (`tech-obsidian-alpine-editorial-v3`)

- **نوع تغییر:** `tech-design`

## ۱. مسئله و هدف تغییر
- هماهنگ‌سازی کامل هویت بصری سایت با لوگوی واقعی آلپاری (زمینه ابسیدین مات `#141416` و سه قله چندوجهی سبز `#00D624`، بنفش `#7A00D8` و نارنجی `#F25400`) با صفر درصد شباهت به پنل‌های آبی‌سرمه‌ای/زمردی دارای گرید پس‌زمینه.
- بازگرداندن هیروی تیره ابسیدین (`#111113 -> #141416`) در صفحه اصلی در کنار بدنه روشن تحریریه (`#FFFFFF` / `#F6F6F8`) و رنگ اقدام امضایی قرمز-نارنجی شعله‌ای آلپاری (`#C83E00` با کنتراست تاییدشده WCAG 2.1).
- رفع کامل خستگی دکمه‌ها (حذف ۶ دکمه یکسان توپر در یک نمای صفحه) از طریق سلسله‌مراتب سخت‌گیرانه سه‌سطحی (حداکثر ۱ دکمه Primary توپر در هر نما/بخش) و تراز افقی دقیق کارت‌های حساب.
- یکپارچه‌سازی بصری هر ۸ موضوع کلیدی در قالب «Obsidian Financial Data-Plates» متصل به `src/data/alpari.json` بدون عکس‌های استوک نامرتبط، بدون اشیای سه‌بعدی کلیشه‌ای و با حذف باکس‌های فشرده `112×64` و اصلاح نسبت‌های تصویر برای جلوگیری از بریدگی (`CLS = 0` و `0 KB` جاوااسکریپت پیش‌فرض).

## ۲. فایل‌ها و مسیرهای درگیر
- سیستم طراحی و استایل‌ها: `DESIGN.md`، `src/styles/global.css`، `src/components/BrandMark.astro`، `public/favicon.svg`، `src/components/AffiliateLink.astro`
- کامپوننت‌های صفحه اصلی و CTA: `src/components/home/HomeDarkHero.astro`، `src/components/home/HomeAccountsStrip.astro`، `src/components/home/HomeTopicDirectory.astro`، `src/components/AccountCardsGrid.astro`، `src/components/ClosingCtaBand.astro`
- لایه‌ها و صفحات هاب/داینامیک: `src/layouts/BaseLayout.astro`، `src/layouts/DecisionLandingLayout.astro`، `src/layouts/ArticleLayout.astro`، `src/pages/guides/index.astro`، `src/pages/guides/[id].astro`، `src/pages/comparisons/index.astro`، `src/pages/comparisons/[id].astro`
- سامانه گرافیکی یکپارچه (توسط `visual-craftsman`): `src/data/visuals.ts`، `src/components/TopicArtwork.astro`، `src/components/visuals/*`، `public/og-default.png`

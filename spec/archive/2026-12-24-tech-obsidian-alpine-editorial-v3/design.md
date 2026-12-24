# طراحی فنی و معماری — `tech-obsidian-alpine-editorial-v3` (tech)

## ۱. سیستم رنگ و کنتراست (Obsidian Alpine Editorial v3.0)
- **سطوح تیره ابسیدین خالص (بدون ته‌رنگ آبی/بنفش و بدون گرید):** `--color-dark: #111113`، `--color-dark-surface: #1A1A1E`، `--color-dark-tile: #141416`، متن اصلی `#FFFFFF` (`18.86:1 AAA`) و متن ثانویه `#B4B4BE` (`9.17:1 AAA`).
- **بدنه روشن تحریریه:** `--color-canvas: #FFFFFF`، `--color-surface-alt: #F6F6F8`، `--color-hero-wash: #F4F4F6`، خطوط جداکننده `#E4E4E7` / `#D4D4D8`، جوهر متن `#111113` و `#52525B`.
- **رنگ اقدام امضایی (Alpari Flame Vermilion):** `--color-cta: #C83E00` (هاور `#A83300`)، `--color-brand: #B53700` (هاور `#9A2F00`)، `--color-brand-soft: #FFF4EE` و `--color-brand-on-dark: #FF7A33` با رعایت قاعده ۹۰٪ مونوکروم / ۸٪ وضعیت معنایی / ۲٪ رنگ اقدام.

## ۲. سلسله‌مراتب سه‌سطحی CTA
- **Tier 1 (`.btn-primary` / alias `.btn-emerald` و `AffiliateLink variant="primary" | "dark-primary"`):** حداکثر یک دکمه توپر در هر نما (هیرو، تنها کارت محبوب `Standard` در شبکه‌های حساب، نوار پایانی و راهنمای شاخص شماره ۱).
- **Tier 2 (`.btn-secondary` / `.btn-outline` / `.btn-dark-secondary` و `variant="secondary" | "dark-secondary"`):** دکمه خط‌دار خنثی با هاور ابسیدین برای هدر چسبان (`حساب‌یاب سریع`)، کارت‌های غیرشاخص (`Micro`، `ECN`، `Pro ECN`) و اقدام ثانویه هیروها.
- **Tier 3 (`.btn-tertiary` و `variant="inline"`):** لینک متنی بولد همراه با فلش RTL برای کارت‌های فهرست `/guides`، نوار یادداشت نانو و لینک‌های متنی.

## ۳. قرارداد مشترک Data-Plates، RTL و بودجه JS
- **بودجه JS و CLS:** صفر کیلوبایت جاوااسکریپت پیش‌فرض در تمام کامپوننت‌های جدید؛ تمام Data-Plates به‌صورت SSR SVG/HTML با ابعاد ثابت (`min-h-[250px]` در `hero` و `min-h-[220px]` در `card`) و بدون تگ هدینگ درونی رندر می‌شوند.
- **اصلاح جانمایی تصاویر:** حذف کامل باکس `112×64` از `HomeTopicDirectory.astro`، ارتقای هدر `ArticleLayout.astro` و `DecisionLandingLayout` به اسلات جادار `lg:col-span-5` (`variant="hero"`) بدون تکرار جدول KPI اضافه، و تبدیل فهرست `/guides` به کارت شاخص `7/5` + شبکه تحریریه ۲ ستونه (`md:grid-cols-2`) با `variant="card"`.
- **ایزوله‌سازی برند و RTL:** صددرصد کلاس‌های منطقی RTL (`ms-*`، `border-s-*`، `text-start`)، حفظ کامل `SITE.disclaimer` در فوتر و هدایت مرکزی تمام لینک‌های همکاری از `/go/[slug]`.

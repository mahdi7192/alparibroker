---
specId: tech-obsidian-alpine-editorial-v3
track: tech
changeType: tech-design
status: live
lastVerified: 2026-12-24
---

# Obsidian Alpine Editorial v3.0 — Dark Hero, CTA Hierarchy & Data-Plates

- **تغییر بایگانی‌شده:** `tech-obsidian-alpine-editorial-v3`
- **تاریخ بایگانی:** `2026-12-24`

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

## ۳. قراردادهای اجرایی قفل‌شده برای اسپک‌ها و مقالات آینده
- **منبع مرجع رسمی:** `DESIGN.md` (نسخه `v3.0 — Obsidian Alpine Editorial`) جایگزین کامل نسخه‌های `v2.x` است؛ هرگونه پس‌زمینه آبی‌سرمه‌ای (`#0B1220`/`#0F172A`)، هاله زمردی/بنفش یا گرید پس‌زمینه ممنوع است.
- **سلسله‌مراتب سه‌سطحی CTA:** حداکثر ۱ دکمه Primary توپر (`#C83E00`) در هر نما/بخش؛ هدر چسبان و کارت‌های غیرشاخص (`Micro`، `ECN`، `Pro ECN`) از Tier-2 خنثی و کارت‌های فهرست `/guides` و نوار نانو از لینک Tier-3 استفاده می‌کنند.
- **پلیت‌های داده‌ای ابسیدین (`Obsidian Financial Data-Plates`):** تمام ۸ موضوع کلیدی از طریق `TopicArtwork.astro` (`variant="hero" | "card"`) -> `DataPlateShell.astro` و `src/components/visuals/plates/*.astro` با داده زنده `src/data/alpari.json` رندر می‌شوند؛ استفاده از عکس استوک نامرتبط، اشیای سه‌بعدی AI، تگ هدینگ درونی (`h1`–`h6`) و کانتینرهای `aspect-*` سفت ممنوع است (همواره از `w-full min-w-0` با ارتفاع طبیعی بدون بریدگی و `CLS = 0` استفاده شود).
- **وضعیت راستی‌آزمایی:** تاییدشده در `pnpm check`، `pnpm build`، `pnpm run seo:audit`، `pnpm run spec:validate` و ۱۸ نمای زنده Chrome دسکتاپ (`1440px`) و موبایل (`390px`) با `CLS = 0.0000` و صفر سرریز افقی/عمودی.

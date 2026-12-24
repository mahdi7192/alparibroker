---
specId: tech-categorized-navigation-and-ia
track: tech
changeType: tech-infra
status: live
lastVerified: 2026-12-23
---

# Categorized zero-JS pillar navigation, footer IA, and homepage pillar links

- **تغییر بایگانی‌شده:** `tech-categorized-navigation-and-ia`
- **تاریخ بایگانی:** `2026-12-23`

# پروپوزال تغییر فنی: Categorized zero-JS pillar navigation, footer IA, homepage redesign & brand alignment (`tech-categorized-navigation-and-ia`)

- **نوع تغییر:** `tech-infra` (با تایید صریح مالک پروژه برای ارتقای `DESIGN.md` به نسخه `v2.1`)

## ۱. مسئله و هدف تغییر
- هدر قبلی تنها ۳ لینک کلی (`حساب‌ها`، `راهنماها`، `مقایسه‌ها`) داشت که نه برای کاربر گویا بود و نه دسترسی مستقیم ۱-کلیکه به ۸ مقاله ستون فقرات موج ۱ می‌داد.
- صفحه اصلی (`/`) با هیروی روشن، چیدمان تکراری شبیه صفحات لندینگ داخلی و کارت‌های قدیمی «در حال آماده‌سازی» نتوانسته بود نقش پورتال اصلی «بروکر آلپاری» را ایفا کند.
- برند سایت باید به «آلپاری بروکر» تغییر یابد و نوار یک‌خطی افیلیت از سراسر صفحات حذف شده و صرفاً در صفحه واحد `/affiliate-disclosure` متمرکز بماند.

## ۲. فایل‌ها و مسیرهای درگیر
- `DESIGN.md` (ارتقا به v2.1: هیروی تیره اختصاصی صفحه اصلی، برند «آلپاری بروکر»، هدر ۴ دسته‌ای بدون JS و فوتر ۴ ستونه)
- `src/data/site.ts` (تعریف `navGroups`، `footerColumns`، برند «آلپاری بروکر»، بازنویسی `disclaimer` و عنوان لینک `شفافیت و قوانین`)
- `src/styles/global.css` (کلاس‌های `.band-dark-hero`، `.nav-dropdown` بدون JS و انیمیشن تدریجی `.faq-item::details-content`)
- `src/layouts/BaseLayout.astro` (هدر کشویی ۴ دسته‌ای بدون JS، منوی موبایل دسته‌بندی‌شده و فوتر ۴ ستونه)
- `src/layouts/DecisionLandingLayout.astro`, `src/layouts/ArticleLayout.astro`, `src/pages/guides/[id].astro`, `src/pages/comparisons/[id].astro`, `src/pages/guides/index.astro`, `src/pages/comparisons/index.astro` (حذف نوار یک‌خطی `<AffiliateDisclosure />`)
- `src/pages/about.astro`, `src/pages/editorial-policy.astro`, `src/pages/affiliate-disclosure.astro`, `src/pages/contact.astro` (همسان‌سازی برند «آلپاری بروکر»)
- `src/pages/index.astro` و کامپوننت‌های `src/components/home/{HomeDarkHero,HomeVerdictBand,HomeAccountsStrip,HomeTopicDirectory}.astro`

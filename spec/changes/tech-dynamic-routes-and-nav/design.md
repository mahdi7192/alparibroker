# طراحی فنی و معماری — `tech-dynamic-routes-and-nav` (tech)

## ۱. معماری مسیرهای پویا (Astro 7 Content Layer)
- **`src/pages/guides/[id].astro` و `src/pages/comparisons/[id].astro`:**
  - دریافت ورودی‌ها صرفاً با `getCollection('guides', ({ data }) => !data.draft)` و `getCollection('comparisons', ({ data }) => !data.draft)`؛ در حالت ۰ مقاله منتشرشده، آرایه خالی بازگردانده می‌شود و بیلد استاتیک بدون خطا انجام می‌گیرد.
  - مسیر بر پایه `params: { id: entry.id }` و رندر محتوا از طریق `const { Content, headings } = await render(entry)`.
  - نگاشت `entry.data.cluster` از طریق `CLUSTER_META` در `src/data/site.ts` به برچسب فارسی معتبر برای `clusterLabel`.
  - ارسال کامل پراپ‌های `ArticleLayout.astro`:
    - `title`, `description`, `clusterLabel`, `lastVerified`, `pubDate`, `updatedDate`, `verificationScope`
    - `breadcrumbs`: `صفحه اصلی` ← `راهنماها` (`/guides`) یا `مقایسه‌ها` (`/comparisons`) ← عنوان مقاله
    - `article` (`ArticleSchemaInput`): شامل `sources` برای تولید خودکار `citation` (هم‌ارز ۱:۱ با لینک‌های `<SourcesBox />` در بدنه) و `isBasedOn` (برای منابع Tier 1–3)
    - `headings`, `sources`, `discrepancyNotes`, `aiAssisted`, `showAffiliateDisclosure={entry.data.hasAffiliateLinks}`, `faqs`, `noindex={entry.data.noindex}`
    - `relatedLinks`: حداکثر ۳ مقاله منتشرشده و قابل ایندکس دیگر در همان خوشه (مرتب‌شده بر اساس `updatedDate` نزولی).

## ۲. معماری هاب‌های `/guides` و `/comparisons`
- **انطباق کامل با `DESIGN.md`:**
  - هدر کنتراست عمیق (`band-dark-hero` با `#02091D`)، ستون واحد `max-w-[75rem]`، ردیف‌های خط‌مو (`divide-y divide-hairline`) بدون چیدمان جعبه‌ای تکراری، فونت Self-hosted `Samim` و کنتراست WCAG 2.1 AA/AAA.
  - داده‌های ساختاریافته: ارسال `CollectionPage` (و در صورت وجود مقاله، `mainEntity: ItemList`) از طریق پراپ `extraNodes` در `BaseLayout.astro` بدون تغییر در `JsonLd.astro`، همراه با `BreadcrumbList`.
- **رفتار هوشمند در حالت ۰ مقاله و پس از انتشار:**
  - در `/guides`: نمایش فهرست مقالات منتشرشده (مرتب بر اساس `updatedDate` نزولی) + دایرکتوری ۵ خوشه اصلی راهنما (`accounts`، `costs`، `signup-deposit`، `access-platforms`، `cashback`) همراه با خلاصه ارقام راستی‌آزمایی‌شده از `src/data/alpari.json` و صفر لینک شکسته به صفحات ساخته‌نشده.
  - در `/comparisons`: نمایش فهرست مقایسه‌های منتشرشده (در صورت وجود) + ماتریس زنده مقایسه داخلی حساب‌های فعال آلپاری مستقیم از `src/data/alpari.json` (شامل نمونه‌های `Contract Specifications` برای `EURUSD` و `XAUUSD`) + نقشه راه بدون لینک شکسته برای دوئل‌های رقبا در نوبت انتشار + `<SourcesBox />` و `<AffiliateDisclosure />`.

## ۳. ناوبری اصلی و بودجه صفر جاوااسکریپت (`0 KB` JS & `CLS = 0`)
- **`SITE.navigation` در `src/data/site.ts`:**
  - ۴ مسیر زنده و بدون ۴۰۴: `صفحه اصلی` (`/`)، `راهنماها` (`/guides`)، `مقایسه‌ها` (`/comparisons`)، `شفافیت و منابع` (`/editorial-policy`).
- **ناوبری دسکتاپ و موبایل در `BaseLayout.astro`:**
  - دسکتاپ (`hidden md:flex`): فهرست افقی با نشانگر وضعیت فعال `aria-current="page"` برای مسیر دقیق و استایل کنتراست AAA (`bg-violet-soft text-violet font-bold`، نسبت `8.97:1`) برای مسیر یا بخش فعال.
  - موبایل (`md:hidden`): استفاده از `<details class="mobile-nav relative">` و `<summary>` استاندارد HTML با پنل بازشوی `position: absolute` (`end-0`) تا باز و بسته شدن منو **۰ جاوااسکریپت** و **۰ جابه‌جایی چیدمان (`CLS = 0`)** داشته باشد.
  - همگام‌سازی فوتر: جلوگیری از تکرار `/editorial-policy` میان ستون «بخش‌های اصلی» و ستون «اعتماد، شفافیت و تحریریه» با حفظ کامل هر ۴ لینک الزامی اعتماد (`REQUIRED_TRUST_ROUTES`).

## ۴. استانداردهای RTL منطقی، Prose و Astro 7
- استفاده ۱۰۰٪ از ویژگی‌های منطقی RTL (`ms-*`, `me-*`, `ps-*`, `pe-*`, `end-*`, `text-start`, `border-s-*`, `padding-inline-start`, `border-inline-start`) بدون هرگونه ویژگی فیزیکی `left`/`right`.
- افزودن استایل‌های منطقی `.prose` در `src/styles/global.css` برای جداول اسکرول‌پذیر موبایل، نقل‌قول‌های پاسخ کوتاه (`border-inline-start: 2px solid var(--color-violet)`) و `scroll-margin-top` تیترها.
- بستن صریح تمامی تگ‌های HTML برای سازگاری کامل با کامپایلر Rust در Astro 7 و حفظ `compressHTML: true`.

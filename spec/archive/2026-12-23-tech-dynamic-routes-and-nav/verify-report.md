# گزارش راستی‌آزمایی مستقل — `tech-dynamic-routes-and-nav`

- **مسیر / نوع:** `tech/tech-infra`
- **شاخه و کامیت تاییدشده پیش از ادغام:** `swarm-routes-dev-0007bc0c` @ `3288e6274a050d49408c397110569dff4a037355` (شامل کامیت اولیه `6aa17ce` و رفع هر ۴ یافته لایه دوم)
- **تاریخ بررسی مستقل و ادغام:** `2026-12-23`

## ۱. گیت‌های ماشینی (Layer 1 — پیش و پس از ادغام روی `main`)

### الف) اجرای مستقل پیش از ادغام روی `swarm-routes-dev-0007bc0c`
- `pnpm check`: **PASS** (`0` خطا، `0` هشدار؛ تنها ۱ راهنمای پیشین Zod `.url()` در `src/content.config.ts:46`).
- `pnpm build`: **PASS** (`13` صفحه استاتیک در `430ms`).
- `pnpm run seo:audit`: **PASS** (`7` صفحه ایندکس‌پذیر، `5` مسیر `/go/`، `42` مسیر نقشه‌برداری‌شده، کنترل‌های Trust/YMYL، `sitemap-index.xml`، `robots.txt` و `llms.txt` بدون هشدار).
- `pnpm run spec:validate tech-dynamic-routes-and-nav`: **PASS**.
- بودجه جاوااسکریپت کلاینت: `0` فایل `.js`/`.mjs`/`.cjs` در `dist/` و `0` تگ `<script>` غیراز `application/ld+json`.

### ب) اجرای یکپارچه پس از ادغام با `content-alpari-accounts` (`draft: false`) روی `main`
- `pnpm check`: **PASS** (`0` خطا، `0` هشدار در ۲۸ فایل، ۱ راهنمای پیشین Zod `.url()`).
- `pnpm build`: **PASS** (`14` صفحه استاتیک در `504ms` شامل `/guides/index.html`، `/guides/alpari-accounts/index.html`، `/comparisons/index.html`، `/llms.txt`، `sitemap-index.xml` و `sitemap-0.xml`).
- `pnpm run seo:audit`: **PASS** (`8` صفحه ایندکس‌پذیر، `5` مسیر `/go/`، `42` مسیر نقشه‌برداری‌شده، بدون خطا و بدون هشدار).
- بازرسی مستقیم HTML خروجی (`dist/`):
  - `0` فایل `.js`/`.mjs`/`.cjs` در کل `dist/` و `0` اسکریپت غیراز `application/ld+json` در صفحات اصلی و هاب‌ها.
  - `0` لینک داخلی شکسته در `dist/index.html`، `dist/guides/index.html`، `dist/guides/alpari-accounts/index.html` و `dist/comparisons/index.html`.
  - اسکیمای `@graph` معتبر: `CollectionPage` + `BreadcrumbList` روی `/guides` و `/comparisons`، و `Article` (`20` citation / `20` isBasedOn) + `FAQPage` (`6` پرسش) + `BreadcrumbList` روی `/guides/alpari-accounts`.
  - نمایش زنده کارت راهنمای `/guides/alpari-accounts` در هاب `/guides` و ثبت کامل آن در `dist/llms.txt` و `dist/sitemap-0.xml`.

## ۲. بررسی بازرس مستقل (Layer 2 — Independent Verifier `#11`)

- **مسیرهای پویای Astro 7 (`src/pages/guides/[id].astro` و `src/pages/comparisons/[id].astro`):** استفاده استاندارد از Content Layer (`getCollection`، `render(entry)`، `entry.id`)، فیلتر `!data.draft`، بیلد تمیز با صفر مقاله منتشرشده در `comparisons`، برچسب‌های فارسی `CLUSTER_META`، ارسال کامل ویژگی‌های `ArticleLayout` (`citation`، `isBasedOn`، `BreadcrumbList`، `FAQPage`، `relatedLinks`) و پیش‌فرض‌گذاری `pageType = undefined` در `ArticleLayout` برای جلوگیری از تداخل `WebPage.mainEntity = #organization` روی مقالات.
- **صفحات هاب (`/guides` و `/comparisons`) و ناوبری اصلی (`site.ts`، `BaseLayout.astro`، `llms.txt.ts`، `global.css`):**
  - تطابق کامل با `DESIGN.md`: هیرو `#02091D`، ستون واحد `max-w-[75rem]`، خطوط جداکننده بدون کادربندی سنگین، کنتراست WCAG AA/AAA، فونت خودمیزبان `Samim`، `0` توکن CSS فیزیکی چپ/راست، محافظت قواعد `.prose` در `@layer components` با `:not(:where(.not-prose, .not-prose *))` و `:not(.data-table)`.
  - بهداشت RTL و BiDi: جداسازی تمامی کدها، نسبت‌ها، ارزها، تاریخ‌ها و دامنه‌ها با `.ltr-isolate` و `.num-tabular` و تفکیک مستقل `marginCall` و `stopOut` هم‌راستا با ترتیب ستون‌های RTL.
  - منوی موبایل بدون جاوااسکریپت (`<details class="mobile-nav">`): `aria-current="page"` روی مسیر فعال، `aria-label="منوی ناوبری"`، تراز `end-0` به داخل قاب RTL، `position: absolute` برای `CLS = 0`، و حفظ هر ۴ لینک اعتماد در فوتر بدون تکرار اضافه.
  - تک‌منبع‌حقیقت (SSOT) و لینک‌ها: ۱۰۰٪ ارقام و سرورها به‌صورت پویا از `src/data/alpari.json` خوانده می‌شوند، صفر لینک افیلیت خام و صفر لینک شکسته.
- **تایید نهایی پس از ادغام (`#16`):** بازبینی مستقل روی خروجی زنده `dist/` در `main` توسط `@verifier` انجام و **تایید شد** (`CollectionPage` + `ItemList` با `numberOfItems: 1` روی `/guides`، `CollectionPage` + `BreadcrumbList` روی `/comparisons`، `8` URL کانونیکال در `sitemap-0.xml`، `0` فایل JS در `dist/`، `0` لینک یا `#hash` شکسته در کل صفحات زنده). آماده آرشیو.

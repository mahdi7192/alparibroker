# گزارش راستی‌آزمایی مستقل — `content-alpari-accounts`

- **مسیر / نوع:** `/guides/alpari-accounts` (`content/new-article`)
- **شاخه و کامیت تاییدشده پیش از ادغام:** `swarm-article-author-1d1b04b1` @ `8d0c07caca4cf7591a56a2bfdcd25b31e4cba160` (شامل کامیت اولیه `9c3b64db` و رفع کامل هر ۷ یافته لایه دوم)
- **تاریخ بررسی مستقل و انتشار پس از ادغام:** `2026-12-23`

## ۱. گیت‌های ماشینی (Layer 1 — پیش و پس از ادغام روی `main`)

### الف) اجرای مستقل پیش از ادغام روی `swarm-article-author-1d1b04b1`
- `pnpm check`: **PASS** (`0` خطا، `0` هشدار؛ تنها ۱ راهنمای پیشین Zod `.url()` در `src/content.config.ts:46`).
- `pnpm build`: **PASS** (`11` صفحه استاتیک در `483ms`).
- `pnpm run seo:audit`: **PASS** (`5` صفحه ایندکس‌پذیر، `5` مسیر `/go/`، `42` مسیر نقشه‌برداری‌شده، `0` هشدار).
- `pnpm run spec:validate content-alpari-accounts`: **PASS** (`0` خطا، `0` هشدار نیم‌فاصله).
- بودجه جاوااسکریپت: `0` فایل JS در `dist/` و `0` تگ `<script>` یا دستور `client:*` در MDX و کامپوننت‌ها.

### ب) اجرای یکپارچه پس از ادغام با `routes-dev` و تغییر `draft: false` روی `main`
- `pnpm check`: **PASS** (`0` خطا، `0` هشدار در ۲۸ فایل، ۱ راهنمای پیشین Zod `.url()`).
- `pnpm build`: **PASS** (`14` صفحه استاتیک در `504ms`؛ تولید کامل `dist/guides/alpari-accounts/index.html` به حجم `128,585` بایت).
- `pnpm run seo:audit`: **PASS** (`8` صفحه ایندکس‌پذیر، `5` مسیر `/go/`، `42` مسیر نقشه‌برداری‌شده، تطابق `Article` JSON-LD `citation`، نبود عبارت‌های تست جعلی، نبود لینک افیلیت خام و تایید `SITE.disclaimer` با `0` خطا و `0` هشدار).
- بازرسی مستقیم خروجی زنده `dist/guides/alpari-accounts/index.html`:
  - `0` اسکریپت کلاینت غیراز `application/ld+json` و `0` فایل `.js`/`.mjs`/`.cjs` در کل `dist/`.
  - `0` نشانگر `TODO_VERIFY`، `0` مقدار `NaN` و `0` مقدار `undefined` در HTML رندرشده.
  - `0` لینک داخلی شکسته؛ لینک‌دهی صحیح به `/`، `/guides`، `/comparisons`، `/editorial-policy`، `/affiliate-disclosure`، `/contact#report-error` و ۵ CTA استاندارد `/go/*`.
  - اسکیمای `@graph` کامل: `Organization`، `WebSite`، `BreadcrumbList`، `Article` (با `20` `citation` و `20` `isBasedOn` منطبق با `sources[]`) و `FAQPage` (با `6` پرسش و پاسخ).
  - ثبت در `dist/sitemap-0.xml`، `dist/llms.txt` و فهرست زنده `dist/guides/index.html`.

## ۲. بررسی بازرس مستقل (Layer 2 — Independent Content Verifier `#13`)

- **انطباق داده‌ها و منابع رسمی (SSOT & Tier 1–3 Parity):** تطابق ۱۰۰٪ تمامی مشخصات ۶ حساب (`Micro MT4`، `Standard MT4/MT5`، `ECN MT4`، `Pro ECN MT4/MT5` و `Nano MT4` متوقف‌شده) با `src/data/alpari.json` و `evidence.md`، شامل حداقل واریزها، اسپردهای تیتر در برابر `Contract Specifications` (`stdEurusdPips = 1.65` و `ecnEurusdPips = 0.854` بدون خطای ممیز شناور IEEE-754)، ساختار کمیسیون `Pro ECN` بر اساس کلاس دارایی و زمان کسر در MT4/MT5، محاسبات کف هزینه ۱ لات `EURUSD` (`$16.50`، `$8.54`، از `$5.00` و `$6.00`)، پنجره‌های `DMR`، محدودیت `3/30` و `1/3` روزه سواپ‌فری، `Alpari Rewards` (`500 pts = $1`)، بونوس `ALPARI500`، سقف `10/10` حساب لایو/دمو و حذف ۱۴ روزه دمو، کارمزد `$10/ماه` پس از ۳ ماه عدم فعالیت و `3%` برداشت بدون معامله، تضمین‌نشدن `NBP`، نهاد `Parlance Trading Ltd` (`HY00423015` / `T2023236`) و خروج از فایننشال کامیشن (`2024-01-27`).
- **تطابق منابع (`sources[]`):** `20/20` آدرس رسمی HTTPS سطح ۱ تا ۳ با `tier` و `verifiedDate` منطبق با `src/data/alpari.json` و بخش ۳ `research.md` (`0` مغایرت).
- **ارزش افزوده، ضد محتوای مصنوعی و مرز ضد هم‌نوع‌خواری:** تکمیل کامل `research.md` (با ۵ آدرس واقعی رقیب گوگل فارسی)، `brief.md`، `tasks.md` و `meta.json` بدون نشانگرهای ناتمام؛ مقدمه پاسخ‌محور؛ شفافیت صریح `official-sources-only` بدون ادعای تست حساب لایو؛ صفر کلیشه هوش مصنوعی؛ رعایت دقیق مرز پیلار در `keyword-map.json` (هم‌پوشانی Gate 2 برابر صفر و شباهت Jaccard با ۴۱ مسیر دیگر کمتر از `0.40`) و ثبت ۱۶ مسیر برنامه‌ریزی‌شده در `pendingLinks` بدون ایجاد لینک مرده.
- **نگارش فارسی، RTL و طراحی (`DESIGN.md`):** رعایت دقیق نیم‌فاصله (U+200C)، نشانه‌گذاری فارسی (`،`، `؟`)، صفر کاراکتر عربی `ي`/`ك`، حذف تکرار «حساب»، صفر توکن CSS فیزیکی، جداسازی تمیز `.ltr-isolate` و `.num-tabular` (بدون متن فارسی درون `.ltr-isolate`، تفکیک مستقل `marginCall`/`stopOut` و کدهای نماد)، نمایش یکدست `—` در ردیف `Nano MT4` متوقف‌شده، و کنتراست استاندارد نوارهای SVG (`rgba(2, 9, 29, 0.1)` روی `#FFFFFF` با `CLS = 0`).
- **تایید نهایی پس از ادغام (`#16`):** بازبینی مستقل روی خروجی زنده `dist/guides/alpari-accounts/index.html` در `main` توسط `@verifier` انجام و **تایید شد** (`Article` با `20` `citation`/`isBasedOn` هم‌تراز با لینک‌های قابل‌مشاهده، `FAQPage` با `6` پرسش هم‌تراز با `<details>`، `15/15` لینک `#slug` فهرست مطالب معتبر، `223` اسپن `.ltr-isolate` با `0` نشت فارسی، `0` نشت `TODO_VERIFY`/`NaN`/`undefined`/`0.853999`، و ثبت در `/guides`، `sitemap-0.xml` و `llms.txt`). آماده انتقال به `ready-to-publish` و آرشیو.

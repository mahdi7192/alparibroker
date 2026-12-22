# گزارش راستی‌آزمایی مستقل (`verify-report.md`)

- **شناسه تغییر:** `fact-verify-alpari-core`
- **تاریخ راستی‌آزمایی:** `2026-12-22` (نوبت اول: `2026-12-18`، نوبت نهایی: `2026-12-22`)
- **مدل بازرسی:** دو-لایه‌ای (گیت‌های ماشینی خودکار + بازرس مستقل ایجنتی در کانتکست مجزا روی منابع سطح ۱ تا ۴)
- **وضعیت بسته:** تأییدشده و آماده بایگانی (`TODO_VERIFY = 0` در `src/data/alpari.json`؛ تمامی گیت‌های Layer 1 و Layer 2 با موفقیت سپری شد)

## ۱. نتایج گیت‌های ماشینی (Layer 1)

خروجی نهایی دستور `pnpm check && pnpm build && pnpm run seo:audit && pnpm run spec:validate fact-verify-alpari-core && pnpm run spec:status` (پس از اصلاحات نوبت دوم) با کد خروج `0`:

- **`pnpm check` (`astro check`):** با موفقیت کامل (`20 files: 0 errors, 0 warnings, 1 hint` — هشدار غیرمرتبط `url()` منسوخ در `src/content.config.ts`).
- **`pnpm build` (`astro build`):** بیلد استاتیک کامل `11` صفحه (`/index.html`، `/about`، `/affiliate-disclosure`، `/contact`، `/editorial-policy`، `/404.html`، `/llms.txt`، ۵ مسیر `/go/*` و `sitemap-index.xml`).
- **`pnpm run seo:audit`:** تأیید کامل `5` صفحه ایندکس‌پذیر، `5` مسیر `/go/`، `42` مسیر نقشه‌برداری‌شده، برچسب‌های RTL (`lang="fa" dir="rtl"`)، اسکیمای JSON-LD، `SITE.disclaimer` و نبود نشت افیلیت.
- **`pnpm run spec:validate fact-verify-alpari-core`:** تأیید کامل قوانین مرحله‌ای و نبود نشانگرهای پرنشده.
- **`pnpm run spec:status`:** کاهش شمارنده `TODO_VERIFY` در `src/data/alpari.json` از **`48` به `0`** (`38` منبع رسمی، `0` ارجاع `sourceRef`/`sourceRefs` شکسته).

## ۲. تطبیق مستقل داده‌های `src/data/alpari.json` با منابع اولیه (Layer 2 Maker-Checker)

- **نوبت اول (`2026-12-18` — `VERDICT: PASS` پس از اصلاح):** بازرس مستقل یک مغایرت در `operations.leverageDmr.sessionCloseWindow` کشف کرد که با استعلام مستقیم `understanding-dynamic-margin-requirement` و `leverage-margin` اصلاح شد؛ همچنین `sourceRefs` حساب `micro-mt4`، هم‌ترازی سطح ۲ و ۳ در `editorial-policy.astro` و نیم‌فاصله‌ها تکمیل و تأیید شدند (۴۴ از ۴۸ مورد).
- **نوبت دوم (`2026-12-22` — بررسی بخش‌های کاربردی معامله‌گران ایرانی و بستن ۴ مورد آخر):** بازرس مستقل تازه‌نفس فایل‌های `evidence.md`، `src/data/alpari.json`، `src/pages/index.astro`، `src/pages/llms.txt.ts`، `spec/truth/pages/index.spec.md`، `spec/truth/clusters/index.md` و `DESIGN.md` را بررسی کرد:
  - **ایراد مسدودکننده کشف‌شده و اصلاح‌شده:** در جدول `spec/truth/clusters/index.md` هاب `/comparisons` هم در `site-wide` و هم در `comparisons` شمارش شده بود (جمع `43` به‌جای `42`). این جدول با `src/data/keyword-map.json` هم‌تراز شد (`site-wide: 7`، `comparisons: 6`، جمع دقیق `42`) و عبارت کارمزد عدم فعالیت (`10/3m`) و برداشت بدون معامله (`3%`) تفکیک گردید.
  - **بهبودهای دقیق و شفافیت:** اصلاح `به ازای` به `به‌ازای` در `evidence.md`، افزودن کد بنر **`ALPARI10K`** صفحه اصلی انگلیسی به تناقض شماره ۱۱ (`evidence.md` و `alpari.json`) و تغییر برچسب تاریخ `nano-mt4-discontinued` به مقدار خنثی و صادقانه `"discontinued-date-unpublished"`.
  - **تأیید نهایی (`VERDICT: PASS`):**
    1. **انطباق داده‌های کلیدی و کاربردی:** هر ۵ حساب فعال + وضعیت `Nano MT4`، جدول `Contract Specifications`، رگولاتوری (`mwaliregistrar.net`، PDF رسمی `2025-05-29` برای `Parlance Trading Ltd`، چالش Cloudflare روی `www.mwaliregistrar.com`، اطلاعیه `2025-12-10` بانک مرکزی کوموروس و خروج `2024-01-27` فایننشال کامیشن)، بخش‌های متغیرمحور `onboardingAndKyc`، `fundingAndWithdrawals`، `offersAndRewards` (`ALPARI500` با درج صریح ایران در `Eligible Country` و ۶ سطح `Alpari Rewards`) و `tradingLimitsAndProtections` تأیید شدند.
    2. **محدودیت‌های شفاف و ثبت‌شده:** سه URL در محیط بررسی خودکار در دسترس مستقیم نبودند (`www.mwaliregistrar.com` پشت Cloudflare `403`، لینک PDF روی `cdn.builder.io` که در مرورگر رسمی بررسی و مستند شده است، و `how-to-add-funds-to-a-practice-account/`) و این موارد صادقانه با وضعیت `verified-with-limitations` / `verified-via-evidence` ثبت شده‌اند.
    3. **صفر `TODO_VERIFY` و رعایت گاردریل‌ها:** `TODO_VERIFY = 0` در `src/data/alpari.json`؛ `38` منبع منحصراً Tier 1–4 بدون سایت‌های نقدوبررسی شخص ثالث؛ تطبیق کامل مسیرهای `index.astro` (`35/35`) و `llms.txt.ts` (`85/85`) با SSOT؛ رعایت کامل قفل `DESIGN.md` (صفر رنگ/فونت/توکن سفارشی)؛ حفظ `SITE.disclaimer`؛ صفر نشت لینک افیلیت و صفر ادعای جعلی تست حساب لایو.

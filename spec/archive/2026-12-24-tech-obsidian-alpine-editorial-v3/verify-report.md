# گزارش راستی‌آزمایی مستقل — `tech-obsidian-alpine-editorial-v3`

- **مسیر / نوع:** `tech/tech-design`

## ۱. گیت‌های ماشینی
- `pnpm check`: **PASS** (۰ خطا، ۰ هشدار در ۵۸ فایل Astro/TS)
- `pnpm build`: **PASS** (۲۲ صفحه استاتیک، صفر کیلوبایت جاوااسکریپت پیش‌فرض؛ تنها باندل ۱۱ کیلوبایتی مختص `/tools/spread-commission-calculator`)
- `pnpm run seo:audit`: **PASS** (۱۶ صفحه قابل ایندکس، ۵ مسیر `/go/`، سلامت `SITE.disclaimer` و قواعد YMYL/Trust، `sitemap-index.xml`، `robots.txt` و `llms.txt`)
- `pnpm run spec:validate tech-obsidian-alpine-editorial-v3`: **PASS**

## ۲. بررسی بازرس مستقل (Independent Verifier — Chrome DevTools QA)
- **بازبینی زنده در ۱۸ نمای دسکتاپ (`1440px`) و موبایل (`390px`):** ۰ خطای کنسول، ۰ درخواست ناموفق، ۰ تصویر شکسته، `CLS = 0.0000` در تمام صفحات، `overflowX = 0` و `overflowY = 0` روی تمام ۸ پلیت داده‌ای، ۰ تگ هدینگ داخل `role="img"`، ۰ نشت SSOT/ISO/`TRC20`، سلامت `lang="fa" dir="rtl"` و بارگذاری فونت‌های `Vazirmatn` + `Inter`.
- **تایید ۵ معیار اصلی:**
  1. **هیروی تیره ابسیدین در صفحه اصلی (`/`):** سطح ابسیدین مات خالص (`#111113` / `#141416`) همراه با نوار منشوری سه‌قله و سیلوئت ملایم کوهستان، بدون گرید و بدون هیچ شباهتی به پنل‌های آبی‌سرمه‌ای/زمردی.
  2. **سلسله‌مراتب سه‌سطحی CTA:** کاهش دکمه‌های توپر `HomeAccountsStrip` + هدر چسبان از ۶ به ۱ (فقط کارت شاخص `Standard`)، هم‌ترازی افقی کامل باکس‌های `$30/$100/$300/$500`، حذف دیوار دکمه‌های `/guides` و اعمال تک‌دکمه اصلی در `AccountCardsGrid` و `/comparisons`.
  3. **سامانه گرافیکی یکپارچه ۲۰۲۶:** حذف کامل ۴ عکس استوک نامرتبط، `StripeMiniUi` و تامبنیل‌های فشرده `112×64`؛ یکپارچه‌سازی هر ۸ پلیت داده‌ای ابسیدین (`accounts`، `gold`، `spreads`، `funding`، `onboarding`، `regulation`، `access`، `comparison`) متصل به `src/data/alpari.json` بدون بریدگی و بدون هم‌پوشانی `VS`، و بازطراحی `public/og-default.png`.
  4. **هماهنگی با هویت آلپاری و استقلال حقوقی:** هماهنگی `BrandMark.astro` و `public/favicon.svg` با زمینه `#141416` و سه قله منشوری همراه با حفظ کامل پیام استقلال و `SITE.disclaimer` در فوتر تمام صفحات.
  5. **پالایش RTL و موبایل (`390px`):** رفع کامل سرریز افقی موبایل (`headerBounds=[0, 390]`، `h1Bounds=[20, 370]`) و نمایش تمیز کپسول بالای هیروی موبایل.

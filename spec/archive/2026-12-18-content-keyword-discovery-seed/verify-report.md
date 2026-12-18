# گزارش راستی‌آزمایی مستقل (`verify-report.md`)

- **شناسه تغییر:** `content-keyword-discovery-seed`
- **مدل بازرسی:** دو-لایه‌ای (اسکریپت خودکار + بازرس مستقل ایجنتی)

## ۱. نتایج گیت‌های ماشینی
- **تاریخ اجرا:** `2026-12-18` (۲۷ آذر ۱۴۰۵) — پس از آخرین اصلاحات ویرایشی و هم‌ترازی فایل‌ها
- **`pnpm check`:** خروج با کد `0` — بررسی `20` فایل بدون خطا و هشدار (`0 errors`, `0 warnings`, `1 hint`)
- **`pnpm build`:** خروج با کد `0` — ساخت استاتیک `11` صفحه در `2.53s` به همراه تولید `sitemap-index.xml` و `llms.txt`
- **`pnpm run seo:audit`:** خروج با کد `0` — تایید `5` صفحه ایندکس‌پذیر، `5` مسیر `/go/`، `42` مسیر نقشه‌کشی‌شده، قواعد `Trust/YMYL`، `sitemap-index.xml`، `robots.txt` و `llms.txt`
- **`pnpm run spec:validate content-keyword-discovery-seed`:** خروج با کد `0` — انطباق کامل ساختار بسته تغییر، وضعیت و سیگنال‌ها

## ۲. بررسی بازرس مستقل (Independent Verifier)
- **بازرس مستقل (`SEO Research Verifier` — ارزیابی دو مرحله‌ای پس از اصلاح نهایی):** **PASS (تایید کامل تمام ۵ بررسی)**
- **چک ۱ (بهداشت فرمت و URL زنده):** **PASS** — ثبت دقیق ۴۵ کوئری SERP و ۱۰ صفحه رقیب زنده با تاریخ `2026-12-18` و تایید وضعیت `serp-validated`
- **چک ۲ (ضدهم‌نوع‌خواری و تطابق ریاضی):** **PASS** — انطباق ۱۰۰٪ در ۴۲ مسیر `keyword-research.json`، `src/data/keyword-map.json`، `docs/keyword-map.md`، `spec/state.json` (۹/۱۳/۱۵ موج ۱ تا ۳) و ردیف‌های جدول `research.md` (`37/37`)
- **چک ۳ (انضباط محدوده پروژه):** **PASS** — رد صریح ۴ خوشه ممنوعه و عدم ویرایش `src/data/alpari.json`
- **چک ۴ (راستی‌آزمایی زنده وب و صداقت `TODO_VERIFY`):** **PASS** — تایید شواهد واقعی رقبا (`iranbroker`، `parsiforex`، `tradingfinder`، `tradersho`، `iranalpari`، `iranrebate`) و ثبت ۸ تناقض در صف `fact-verify-alpari-core`
- **چک ۵ (بهداشت نگارشی فارسی و نیم‌فاصله):** **PASS** — حذف کامل ویرگول لاتین در متن فارسی، اصلاح نیم‌فاصله در ترکیب‌ها (`۶‌گانه`، `۴‌تایی`، `۳‌نفره`، `۳‌تایی`، `۶‌سطحی`، `به‌جای`، `سربه‌سر`) و هم‌ترازی کامل ۴ برچسب `Medium` در `research.md` با `keyword-research.json`

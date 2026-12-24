# طراحی فنی و معماری — `hybrid-spread-commission-calculator` (hybrid)

## ۱. معماری کامپوننت و SSOT
- **`src/lib/alpari-math.ts` (گسترش):** افزودن توابع و تایپ‌های محاسباتی بدون وابستگی خارجی:
  - `CALC_SYMBOLS` / `buildSpreadCalcPayload()` خوانده‌شده مستقیم از `src/data/alpari.json` (حداقل اسپرد `Standard`، `ECN MT4`، `Pro ECN MT5`، نرخ کمیسیون فارکس `$2.5/$5`، فلزات `$18/M`، شاخص/کالا `$25/M`، رمزارز `0.03%`، سهام `$0.02` و ETF `$0.01`).
  - `calculateTradeCosts(...)` — تابع خالص قابل اجرا در زمان SSR (برای رندر کامل HTML اولیه) و الگوهای تست‌محور.
- **`src/components/SpreadCommissionCalculator.astro`:**
  - رندر اولیه سمت سرور (SSR) با تنظیمات پیش‌فرض `XAUUSD`، `0.10 lot`، قیمت طلا `$3,000`، `20` معامله ماهانه و مبنای فلزات `round-turn` (`$18/M`) تا حتی با غیرفعال بودن JS، تمام نتایج واقعی و جدول مقایسه نمایش داده شوند.
  - تعامل‌پذیری سبک با Vanilla TypeScript `<script>` (بدون React/Vue/کتابخانه خارجی؛ فقط منطق حسابی سبک، `< 5 KB` فشرده / `~10 KB` خام).
  - ذخیره تنظیمات پایه از طریق `<script type="application/json">` با escape ایمن (`</` -> `<\/`).
- **`src/pages/tools/spread-commission-calculator.astro`:**
  - پیاده‌سازی در `BaseLayout.astro` با توکن‌های نهایی `DESIGN.md` v2.1 (`#0F172A`, `#0B3B5B`, `#047857`, `Vazirmatn` + `Inter`, 100% منطق CSS RTL `ms-*`/`me-*`/`ps-*`/`pe-*`).
  - اسکیمای JSON-LD: `pageType="WebPage"`, `breadcrumbs`, `softwareApp`, `faqs`.

## ۲. بودجه عملکرد، دسترسی‌پذیری و الگوهای وب مدرن
- **Zero Default JS روی سایر صفحات:** اسکریپت ماشین‌حساب منحصراً روی `/tools/spread-commission-calculator` بارگذاری می‌شود (`0 KB` روی تمام صفحات راهنما، مقایسه، اعتماد و صفحه اصلی).
- **`CLS = 0`:** ارتفاع حداقل پنل نتایج (`min-h`), فونت‌های Variable `Vazirmatn` / `Inter` با `num-tabular` و `.ltr-isolate` روی تمام ارقام دلاری تا هنگام تایپ کاربر هیچ لرزش عرضی رخ ندهد.
- **الگوهای فرم و دسترس‌پذیری (Modern Web Guidance):**
  - کنترل‌های انتخاب انحصاری ۲ تا ۵ گزینه (نماد، مبنای کمیسیون فلزات) با `<input type="radio">` بومی داخل `<fieldset>` و `<legend>` تا ناوبری کلیدهای Arrow و Tab بومی باشد.
  - ورودی‌های عددی با `type="text" inputmode="decimal"` (جلوگیری از باگ اسکرول `type="number"`) و اندازه لمس حداقل `44–48px` (`font-size >= 1rem`).
  - همگام‌سازی `aria-invalid` با `:user-invalid`، افزودن `data-error` به `aria-describedby` صرفاً در زمان نمایش خطا و یک `aria-live="polite"` واحد برای اعلام خطای اعتبارسنجی.
  - جدول کمیسیون ۷گانه با `role="region"`، `tabindex="0"` و `aria-labelledby` روی ظرف اسکرول‌پذیر.
  - تمامی دکمه‌های CTA حساب‌ها منحصراً از مسیر `<AffiliateLink>` / `/go/[slug]?src=spread-calculator` با `rel="nofollow sponsored noopener"`.

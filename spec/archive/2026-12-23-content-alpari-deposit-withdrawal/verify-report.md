# گزارش راستی‌آزمایی مستقل — `content-alpari-deposit-withdrawal`

- **مسیر / نوع:** `content/new-article` (`/guides/alpari-deposit-withdrawal`)

## ۱. گیت‌های ماشینی
- `pnpm check`: PASS (۰ خطا، ۰ هشدار در ۳۸ فایل)
- `pnpm build`: PASS (۲۱ صفحه استاتیک، ۰ کیلوبایت JS اضافه)
- `pnpm run seo:audit`: PASS (تطابق ۱۰۰٪ ۹ منبع Tier 2–3 در `<SourcesBox />` و JSON-LD `citation`، عبور گیت‌های ۱ تا ۵ هم‌نوع‌خواری)
- `pnpm run spec:validate`: PASS (۰ خطا، ۰ هشدار)
- بررسی خروجی `dist/`: ۰ لینک داخلی شکسته، ۰ `TODO_VERIFY`، تطابق لنگر هیرو `#funding-matrix`.

## ۲. بررسی بازرس مستقل (Independent Verifier)
- **نتیجه بازبینی مستقل (کانتکست تازه — Subagent `8d49c385`):** **PASS / APPROVED** پس از اعمال اصلاحات نهایی.
- تطابق ۱۰۰٪ ارقام و قوانین رسمی با `src/data/alpari.json` (حداقل حساب `$30` تا `$500`، کف درگاه `$10`، کارمزد `$3` زیر `$30`، کریپتو `0%` با سقف `$600,000`/`$50,000` و `Wallet Binding`، شرط تست `$10` تاپ‌چنج، قانون حلقه بسته، ساعات کامل بک‌آفیس `GMT+2 / GMT+3 DST` و یکشنبه، کارمزد عدم فعالیت `$10` و برداشت بدون معامله `3%`).
- اصلاح ردیف استاندارد به `MT4 / MT5`، افزودن منطقه زمانی کامل و ساعات یکشنبه، ایزوله‌سازی BiDi در `FundingMethodsMatrix.astro` و `guides/[id].astro` و اصلاح لحن تأیید شد.

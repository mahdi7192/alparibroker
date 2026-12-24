# بریف و اسپک سئو — `content-standard-vs-ecn` (new-article)

- **مسیر هدف:** `/comparisons/standard-vs-ecn`
- **Archetype:** `decision-landing` (`DecisionLandingLayout.astro` با کارت مقایسه سریع روبه‌رو در `hero-aside`)
- **Title پیشنهادی (<= ۶۰ کاراکتر):** مقایسه حساب استاندارد و ECN آلپاری: کدام به‌صرفه‌تر است؟
- **H1 پیشنهادی:** مقایسه حساب استاندارد و ECN آلپاری: کدام به‌صرفه‌تر است؟
- **Meta Description (۱۲۰ تا ۱۵۵ کاراکتر):** مقایسه عددی حساب Standard و ECN آلپاری: تفاوت حداقل واریز ($100 در برابر $300)، اسپرد EURUSD و XAUUSD، تک‌پلتفرمی MT4 و استاپ‌اوت یکسان 20%.

## Information Gain
- **تصحیح ۴ اشتباه رایج رقبای فارسی درباره Standard و ECN:**
  1. هر دو حساب در شرایط فعلی **استاپ‌اوت `20%` و کال‌مارجین `50%`** دارند (نه `60%` برای ECN).
  2. هر دو حساب روی تمام بازارها از جمله بیت‌کوین **بدون کمیسیون (`Commission: No`)** هستند (برخلاف ادعای کمیسیون `$1.5` یا `0.03%` روی ECN).
  3. هر دو حساب از اجرای **Market Execution** و لوریج تا **`1:5000`** استفاده می‌کنند (نه Instant Execution برای Standard).
  4. **مهم‌ترین محدودیت عملی:** حساب `ECN MT4` انحصاراً روی **متاتریدر ۴** فعال است (برخلاف `Standard` که روی هر دو `MT4` و `MT5` عرضه می‌شود) — همراه با افشای شفاف تناقض کارت خلاصه صفحه اختصاصی ECN در سایت آلپاری.
- **محاسبه صرفه‌جویی عددی واقعی در ۱ لات بر پایه جدول مشخصات قراردادها:**
  - `EURUSD`: `16.5` پوینت (`$16.50`) در Standard در برابر `8.54` پوینت (`$8.54`) در ECN -> **صرفه‌جویی `$7.96` در هر لات (۴۸٪ ارزان‌تر)**.
  - `XAUUSD`: `35.9` پوینت (`$35.90`) در Standard در برابر `31.9` پوینت (`$31.90`) در ECN -> **صرفه‌جویی `$4.00` در هر لات (۱۱٪ ارزان‌تر)**.
  - `BITCOIN`: `6190` پوینت در Standard در برابر `3730` پوینت در ECN (هر دو بدون کمیسیون).
- مقایسه عملی **نقطه تصمیم‌گیری**: چه زمانی `$200` سرمایه اضافه برای ورود به `ECN MT4` (از `$100` به `$300`) ظرف چند معامله جبران می‌شود و چه زمانی `Standard` (برای `MT5`، سرمایه زیر `$300` یا امتیاز بالاتر `Alpari Rewards`) برنده است.

## ساختار پیشنهادی (`H2` / `H3`) و دلتای تغییر
- **پاسخ مستقیم (Answer-First):** حکم سریع برای تریدر MT4 با سرمایه `$300+` در برابر تریدر MT5 یا سرمایه `$100–$299`.
- **H2:** جدول مقایسه کامل حساب Standard در برابر ECN MT4 — کامپوننت `StandardVsEcnTable.astro`.
- **H2:** چقدر در هر معامله صرفه‌جویی می‌کنید؟ (مقایسه عددی EURUSD، طلا و بیت‌کوین)
- **H2:** ۴ باور غلط درباره حساب ECN آلپاری (استاپ‌اوت، کمیسیون، پلتفرم MT5 و اجرای بازار)
- **H2:** حساب استاندارد مناسب چه کسی است و ECN مناسب چه کسی؟ (کارت‌های تصمیم‌گیری دو ستونه)
- **H2:** امتیاز پاداش، حساب اسلامی و قوانین مشترک (DMR و بونوس ALPARI500)
- **فیلدهای `alpari.json`:** `accounts[standard-mt4]`، `accounts[standard-mt5]`، `accounts[ecn-mt4]`، `operations.servers`، `operations.leverageDmr`، `offersAndRewards.alpariRewards`.

## Asset Manifest
- **Hero Aside KPI Card** (در `src/pages/comparisons/[id].astro`): مقایسه ۴ شاخص کلیدی روبه‌رو (`$100` در برابر `$300`، اسپرد `EURUSD` برابر `16.5` در برابر `8.54` پوینت، استاپ‌اوت یکسان `20%`، پلتفرم `MT4/MT5` در برابر فقط `MT4`).
- **کامپوننت داده‌محور بدون JS:** `src/components/StandardVsEcnTable.astro` — جدول مقایسه ردیف‌به‌ردیف + نوار مقایسه صرفه‌جویی روی `EURUSD` و `XAUUSD` متصل به `alpari.json`.
- به‌روزرسانی کارت `Standard vs ECN` در `src/pages/comparisons/index.astro` از «در حال آماده‌سازی» به لینک مستقیم `/comparisons/standard-vs-ecn`.

## Internal Link Delta
### لینک‌های خروجی از این صفحه
- متنی به `/guides/alpari-accounts` («مقایسه کامل هر ۵ حساب فعال آلپاری و حساب‌یاب سریع»)
- متنی به `/guides/alpari-gold-xauusd-spread` («بررسی کامل اسپرد و کمیسیون طلا در آلپاری»)
- متنی به `/guides/alpari-spreads-commissions` («جدول کامل اسپرد و کمیسیون همه بازارهای آلپاری»)
- متنی به `/guides/alpari-deposit-withdrawal` («حداقل واریز و روش‌های شارژ حساب آلپاری»)
- ثبت لینک آتی به `/comparisons/ecn-vs-pro-ecn`، `/guides/alpari-standard-account` و `/guides/alpari-ecn-account` در `pendingLinks`.

### لینک‌های برگشتی (Retroactive Inbound Links)
- به‌روزرسانی `/guides/alpari-accounts` برای افزودن لینک داخلی فعال به `/comparisons/standard-vs-ecn` و حذف از `pendingLinks`.
- به‌روزرسانی `src/pages/comparisons/index.astro` برای لینک مستقیم به `/comparisons/standard-vs-ecn`.
- افزودن لینک داخلی متنی از `/guides/alpari-spreads-commissions` و `/guides/alpari-gold-xauusd-spread`.

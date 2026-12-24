# پژوهش SERP، رقبا و منابع رسمی — `content-alpari-spreads-commissions` (new-article)

- **مسیر هدف:** `/guides/alpari-spreads-commissions`
- **کلاستر / نیت:** `costs` / `commercial`
- **کلمه کلیدی اصلی:** اسپرد و کمیسیون آلپاری
- **کلمات کلیدی فرعی:** اسپرد جفت‌ارزها در آلپاری، کمترین اسپرد آلپاری، هزینه معاملات در آلپاری
- **موارد ممنوع (Excludes):** اسپرد طلا در آلپاری، ماشین‌حساب اسپرد و کمیسیون آلپاری

## ۱. بررسی هم‌مسیرهای کلاستر در نقشه سایت
- `/guides/alpari-gold-xauusd-spread` (در حال تولید هم‌زمان در موج ۱): اسپرد طلا در آلپاری
- `/guides/alpari-swap-overnight-fees` (planned): سواپ آلپاری
- `/tools/spread-commission-calculator` (planned): ماشین‌حساب اسپرد و کمیسیون آلپاری
- `/tools/pip-margin-calculator` (planned): ماشین‌حساب پیپ و مارجین آلپاری

## ۲. تحلیل ۵ رقیب برتر گوگل فارسی (SERP Top-5)

| رتبه | دامنه و URL رقیب (`https://`) | نقاط قوت / المان‌ها | خطاها و شکاف‌ها (فرصت Information Gain ما) |
| :--- | :--- | :--- | :--- |
| ۱ | `https://tradingfinder.net/` | جدول مقایسه حساب‌ها و اشاره به شناور بودن اسپرد | درج ارقام قدیمی (`Standard` از `0.3` پیپ و حداقل `$50`، `ECN` از `0.1` پیپ و `Micro` از `1.5` پیپ) بدون تطبیق با جدول زنده Contract Specifications |
| ۲ | `https://tradersho.com/blog/alpari-spread/` | پاسخ کوتاه بالای بخش‌ها و ساختار منظم | رها کردن ردیف‌های جدول با «تایید نشده» و نداشتن محاسبه هزینه دلاری رفت‌وبرگشت در ۱ لات |
| ۳ | `https://safebroker.org/blog/ecn-alpari` | تفکیک صفحات حساب‌ها | **خطای آشکار کمیسیون `ECN`** (درج `$1.5` در هر سمت برای حسابی که در اسناد ۲۰۲۶ بدون کمیسیون است) |
| ۴ | `https://alpariforexfa.org/fa/trading-accounts/` | صفحه رسمی مقایسه فارسی آلپاری | تناقض داخلی تیتر (`1.2` / `0.8` پیپ) با جدول زنده قراردادها (`16.5` / `8.54` پوینت برای `EURUSD`) و کارت صفحه `ECN` (`0.1` پیپ) |
| ۵ | `https://soodup.com/broker/alpari/types-accounts` | جدول‌بندی مشخصات حساب‌ها | ادعای غلط «کارمزد عدم فعالیت: ندارد» (درحالی‌که پس از ۳ ماه `$10` ماهانه و در برداشت بدون معامله تا `3%` قابل اعمال است) |

## ۳. منابع رسمی Tier 1–4 و استعلام `alpari.json`
- **Tier 2 / Tier 3 (مقایسه حساب‌ها):** `https://alpari.com/en/trading-accounts/` و `https://alpari.com/fa/trading-accounts/`
- **Tier 2 / Tier 3 (جدول زنده مشخصات قراردادها):** `https://alpari.com/en/trading-terms/fees/contract-specifications/` و `https://alpari.com/fa/trading-terms/fees/contract-specifications/` (شامل ۱۱ نماد کلیدی `Pro ECN MT5`: `EURUSD` `1`، `GBPUSD` `2`، `USDJPY` `2.04`، `XAUUSD` `9.08`، `XAGUSD` `14`، `NAS100` `10.6`، `US30` `12`، `US500` `1`، `WTI` `1`، `BRN` `2`، `BITCOIN` `0.1` پوینت؛ و مقایسه با `Standard` و `ECN MT4`).
- **Tier 2 / Tier 3 (جدول کمیسیون Pro ECN):** `https://alpari.com/en/help/trading-accounts/account-types-and-conditions/do-you-charge-commission-on-trading-accounts/` و `https://alpari.com/fa/help/trading-accounts/account-types-and-conditions/do-you-charge-commission-on-trading-accounts/` (فارکس `$2.5`/سمت = `$5` رفت‌وبرگشت، فلزات `$18`/میلیون، شاخص و کالا `$25`/میلیون، کریپتو `0.03%`، سهام `$0.02` و ETF `$0.01` در MT5، سهام امارات `0.04%`؛ و تفاوت زمان کسر در MT4 در برابر MT5).
- **Tier 2 (کارمزدهای غیرمعاملاتی):** `https://alpari.com/en/trading-terms/deposit-withdrawals/` و `https://alpari.com/en/help/funds/commissions-and-fees/low-transaction-fee-3-commission-on-transactions-below-30/` (عدم فعالیت `$10` پس از ۳ ماه، برداشت بدون معامله تا `3%`، تراکنش زیر `$30` با کارمزد `$3`).

## ۴. ممیزی هم‌پوشانی با مقالات موجود (Brownfield Overlap Audit)
- `/guides/alpari-accounts` به انتخاب کلی حساب و فقط هزینه ۱ لات `EURUSD` می‌پردازد؛ اما `/guides/alpari-spreads-commissions` مرجع کامل **ساختار هزینه‌های معاملاتی و غیرمعاملاتی آلپاری** در ۶ طبقه دارایی (فارکس، شاخص‌ها، انرژی، سهام/ETF، رمزارزها و اشاره خلاصه به فلزات با ارجاع عمیق به `/guides/alpari-gold-xauusd-spread`) و شفاف‌سازی تناقض‌های رسمی تیتر در برابر جدول قراردادهاست.

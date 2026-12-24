# بریف و اسپک سئو — `content-alpari-spreads-commissions` (new-article)

- **مسیر هدف:** `/guides/alpari-spreads-commissions`
- **Archetype:** `decision-landing` (`DecisionLandingLayout.astro` با کارت خلاصه هزینه‌ها در `hero-aside`)
- **Title پیشنهادی (<= ۶۰ کاراکتر):** اسپرد و کمیسیون آلپاری: جدول هزینه معاملات در ۵ حساب
- **H1 پیشنهادی:** اسپرد و کمیسیون آلپاری: جدول هزینه معاملات در ۵ حساب
- **Meta Description (۱۲۰ تا ۱۵۵ کاراکتر):** مقایسه اسپرد جفت‌ارزها، شاخص‌ها، نفت، سهام و رمزارز در حساب‌های آلپاری، جدول کمیسیون Pro ECN و کارمزدهای غیرمعاملاتی پیش از معامله.

## Information Gain
- افشای مستقیم تناقض‌های عددی میان تیتر صفحه مقایسه آلپاری (`1.2` / `0.8` پیپ) و جدول زنده `Contract Specifications` (`16.5` پوینت برای `Standard`، `8.54` پوینت برای `ECN` و `1` پوینت برای `Pro ECN MT5` در `EURUSD`) و رد ادعای منسوخ «کمیسیون روی ECN».
- نمایش جدول کامل **۱۱ نماد کلیدی** استخراج‌شده از `Contract Specifications` روی `Pro ECN MT5` (`EURUSD`, `GBPUSD`, `USDJPY`, `XAUUSD`, `XAGUSD`, `NAS100`, `US30`, `US500`, `WTI`, `BRN`, `BITCOIN`) همراه با اندازه قرارداد، حداقل حجم، روزهای سواپ‌فری و کارمزد روزانه پس از معافیت.
- تشریح جدول کامل کمیسیون ۶ طبقه دارایی در `Pro ECN` به همراه تفاوت فنی زمان کسر کمیسیون در `MT4` (یکجا هنگام باز شدن) در برابر `MT5` (نصف باز شدن، نصف بسته شدن).
- پوشش شفاف **هزینه‌های غیرمعاملاتی** که رقبای فارسی معمولاً پنهان می‌کنند: کارمزد عدم فعالیت `$10` پس از ۳ ماه، کارمزد تا `3%` برداشت بدون معامله، و کارمزد `$3` برای تراکنش‌های زیر `$30`.

## ساختار پیشنهادی (`H2` / `H3`) و دلتای تغییر
- **پاسخ مستقیم (Answer-First):** کدام حساب‌ها بدون کمیسیون هستند و کمترین هزینه کل در کدام حساب ثبت می‌شود.
- **H2:** مقایسه هزینه واقعی ۱ لات EURUSD در حساب‌های آلپاری — استفاده مجدد از `EurusdCostBar.astro`.
- **H2:** تفاوت عدد تیتر اسپرد با جدول زنده مشخصات قراردادها
- **H2:** جدول اسپرد ۱۱ نماد پرمعامله در آلپاری (فارکس، شاخص‌ها، نفت و بیت‌کوین) — کامپوننت `SpreadsMatrix.astro`.
- **H2:** جدول کامل کمیسیون حساب Pro ECN در ۶ طبقه دارایی (و تفاوت کسر در MT4 و MT5)
- **H2:** هزینه‌های پنهان و غیرمعاملاتی آلپاری (عدم فعالیت، برداشت بدون معامله و تراکنش‌های خرد)
- **فیلدهای `alpari.json`:** `accounts[]`، `accounts[pro-ecn].commissionBreakdown`، `accounts[pro-ecn].contractSpecSamples.MT5`، `fundingAndWithdrawals.nonTradingFees`، `fundingAndWithdrawals.crypto.lowTransactionFeeUsd`.

## Asset Manifest
- **Hero Aside KPI Card** (در `src/pages/guides/[id].astro`): خلاصه اسپرد خام (`0.0` پیپ)، کمیسیون فارکس `Pro ECN` (`$5` رفت‌وبرگشت)، حساب‌های بدون کمیسیون (`۴ حساب`) و کارمزد عدم فعالیت (`$10`/ماه).
- **کامپوننت بازاستفاده‌شده:** `src/components/EurusdCostBar.astro`
- **کامپوننت جدید داده‌محور بدون JS:** `src/components/SpreadsMatrix.astro` — نمایش ۱۱ نماد کلیدی `Pro ECN MT5` و مقایسه `EURUSD` / `BITCOIN` با `Standard` و `ECN MT4` از `alpari.json`.

## Internal Link Delta
### لینک‌های خروجی از این صفحه
- متنی به `/guides/alpari-gold-xauusd-spread` («بررسی اختصاصی اسپرد و کمیسیون طلا XAUUSD در آلپاری»)
- متنی به `/guides/alpari-accounts` («راهنمای جامع انواع حساب آلپاری»)
- متنی به `/comparisons/standard-vs-ecn` («مقایسه حساب استاندارد و ECN آلپاری»)
- متنی به `/guides/alpari-deposit-withdrawal` («کارمزد واریز و برداشت و قوانین تراکنش زیر ۳۰ دلار»)
- ثبت لینک آتی به `/tools/spread-commission-calculator` و `/guides/alpari-swap-overnight-fees` در `pendingLinks`.

### لینک‌های برگشتی (Retroactive Inbound Links)
- به‌روزرسانی `/guides/alpari-accounts` برای افزودن لینک داخلی به `/guides/alpari-spreads-commissions` و حذف از `pendingLinks`.
- افزودن لینک داخلی متنی از `/guides/alpari-gold-xauusd-spread` و `/comparisons/standard-vs-ecn`.

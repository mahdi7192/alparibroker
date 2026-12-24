# پژوهش SERP، رقبا و منابع رسمی — `content-alpari-deposit-withdrawal` (new-article)

- **مسیر هدف:** `/guides/alpari-deposit-withdrawal`
- **کلاستر / نیت:** `signup-deposit` / `transactional`
- **کلمه کلیدی اصلی:** واریز و برداشت آلپاری
- **کلمات کلیدی فرعی:** حداقل واریز آلپاری، کارمزد و زمان برداشت از آلپاری، روش‌های شارژ حساب آلپاری
- **موارد ممنوع (Excludes):** شارژ حساب آلپاری با تتر، واریز و برداشت ریالی آلپاری

## ۱. بررسی هم‌مسیرهای کلاستر در نقشه سایت
- `/guides/alpari-regulation-credibility` (در حال تولید هم‌زمان در موج ۱): اعتبار و رگوله آلپاری
- `/guides/alpari-registration` (در حال تولید هم‌زمان در موج ۱): ثبت‌نام در آلپاری
- `/guides/alpari-usdt-deposit` (planned): شارژ حساب آلپاری با تتر (آموزش اختصاصی تتر)
- `/guides/alpari-topchange-rial` (planned): واریز و برداشت ریالی آلپاری (آموزش اختصاصی تاپ‌چنج)
- `/guides/alpari-kyc-verification` (planned): احراز هویت آلپاری

## ۲. تحلیل ۵ رقیب برتر گوگل فارسی (SERP Top-5)

| رتبه | دامنه و URL رقیب (`https://`) | نقاط قوت / المان‌ها | خطاها و شکاف‌ها (فرصت Information Gain ما) |
| :--- | :--- | :--- | :--- |
| ۱ | `https://iranbroker.net/broker/alpari/` | اشاره به محبوبیت تاپ‌چنج و تتر برای ایرانیان | ارجاع به حداقل واریزهای قدیمی و نبود توضیح قانون `Wallet Binding` کریپتو و کارمزد `$3` تراکنش زیر `$30` |
| ۲ | `https://tradingfinder.net/` | درج کف تراکنش کریپتو (`$10`) و مقایسه کوتاه روش‌ها | نبود ساعات دقیق کاری بک‌آفیس آلپاری، نبود شرط واریز آزمایشی `$10` تاپ‌چنج و نبود تفکیک کف درگاه (`$10`) از کف افتتاح حساب (`$30` تا `$500`) |
| ۳ | `https://ramzarzyar.com/` | اشاره به کارمزد واریز زیر ۳۰ دلار در تاپ‌چنج | درج حداقل شارژ قدیمی `$20` برای استاندارد (درحالی‌که در ۲۰۲۶ معادل `$100` است) |
| ۴ | `https://iranalpari.com/` | راهنمای تمیز و دسته‌بندی‌شده | تبلیغ سرویس شارژ تتر خصوصی با کارمزد `1.5%` که تعارض منافع ایجاد می‌کند و نبود افشای کارمزد `3%` برداشت بدون معامله |
| ۵ | `https://iranrebate.com/` | راهنمای تصویری روش‌های شارژ | درج روش‌هایی مانند `Visa` بدون تفکیک محدودیت کاربران ایران و نبود اشاره به تناقض زمان برداشت کریپتو (`30 دقیقه` در برابر `1 ساعت`) |

## ۳. منابع رسمی Tier 1–4 و استعلام `alpari.json`
- **Tier 2 (شرایط عمومی واریز و برداشت و بک‌آفیس):** `https://alpari.com/en/trading-terms/deposit-withdrawals/` (ساعات کاری دوشنبه تا جمعه `06:00-20:00 GMT+2 / GMT+3 DST` و یکشنبه `09:00-18:00`؛ کارمزد عدم فعالیت `$10` پس از ۳ ماه؛ کارمزد تا `3%` در برداشت بدون معامله).
- **Tier 2 (پرداخت‌های کریپتو):** `https://alpari.com/en/help/funds/payment-methods-verification/cryptocurrency-payments/`، `https://alpari.com/en/help/funds/cryptocurrency/how-to-deposit-via-cryptocurrency/` و `https://alpari.com/en/help/cryptocurrency/how-to-withdraw-via-cryptocurrency/` (`USDT`, `BTC`, `ETH`, `TRX`؛ کارمزد آلپاری `0%` + کارمزد شبکه؛ حداقل `$10`، سقف واریز `$600,000` و برداشت `$50,000`؛ قانون `Wallet Binding` با پین و تماس تلفنی؛ تناقض زمان پردازش برداشت `30 دقیقه` در برابر `1 ساعت`).
- **Tier 2 (کارمزد تراکنش زیر ۳۰ دلار):** `https://alpari.com/en/help/funds/commissions-and-fees/low-transaction-fee-3-commission-on-transactions-below-30/` (کارمزد ثابت `$3` برای واریز/برداشت زیر `$30`).
- **Tier 2 / Tier 3 (برداشت TC Pay، کارمزد برداشت، حلقه بسته و KYC اجباری):** `https://alpari.com/en/help/funds/local-payment-methods/how-to-withdraw-via-tc-pay/` (برداشت رایگان؛ شرط واریز آزمایشی `$10` برای فعال‌سازی)، `https://alpari.com/en/help/funds/commissions-and-fees/is-there-a-withdrawal-fee/`، `https://alpari.com/fa/help/funds/general-information/what-are-the-requirements-to-withdraw-funds/` (ممنوعیت پرداخت شخص ثالث و قانون حلقه بسته `Closed Loop`) و `https://alpari.com/fa/help/funds/general-information/can-i-make-a-deposit-before-verifying-my-account/` (الزام KYC پیش از واریز).

## ۴. ممیزی هم‌پوشانی با مقالات موجود (Brownfield Overlap Audit)
- `/guides/alpari-accounts` تنها حداقل واریز هر حساب را برای انتخاب حساب نشان می‌دهد؛ اما `/guides/alpari-deposit-withdrawal` صفحه مادر (Pillar) تمام قوانین مالی، تفکیک کف درگاه (`$10`) از کف افتتاح حساب (`$30` تا `$500`)، مقایسه جامع کریپتو و `TC Pay`، ساعات بک‌آفیس، کارمزد `$3` زیر `$30`، قانون حلقه بسته و کارمزدهای غیرمعاملاتی است. آموزش گام‌به‌گام اختصاصی تتر (`/guides/alpari-usdt-deposit`) و تاپ‌چنج (`/guides/alpari-topchange-rial`) در موج ۲ منتشر می‌شوند و اینجا فقط مقایسه کلان و قوانین رسمی هر دو ریل ارائه می‌شود.

# پژوهش SERP، رقبا و منابع رسمی — `content-alpari-gold-xauusd-spread` (new-article)

- **مسیر هدف:** `/guides/alpari-gold-xauusd-spread`
- **کلاستر / نیت:** `costs` / `commercial`
- **کلمه کلیدی اصلی:** اسپرد طلا در آلپاری
- **کلمات کلیدی فرعی:** نماد طلا در آلپاری، کمیسیون XAUUSD در آلپاری، بهترین حساب آلپاری برای ترید طلا، بهترین حساب آلپاری برای اسکالپ طلا
- **موارد ممنوع (Excludes):** اسپرد و کمیسیون آلپاری، ماشین‌حساب اسپرد و کمیسیون آلپاری

## ۱. بررسی هم‌مسیرهای کلاستر در نقشه سایت
- `/guides/alpari-spreads-commissions` (در حال تولید هم‌زمان در موج ۱): اسپرد و کمیسیون آلپاری (نمای کل بازارها و جفت‌ارزها)
- `/guides/alpari-swap-overnight-fees` (planned): سواپ آلپاری
- `/tools/spread-commission-calculator` (planned): ماشین‌حساب اسپرد و کمیسیون آلپاری
- `/tools/pip-margin-calculator` (planned): ماشین‌حساب پیپ و مارجین آلپاری

## ۲. تحلیل ۵ رقیب برتر گوگل فارسی (SERP Top-5)

| رتبه | دامنه و URL رقیب (`https://`) | نقاط قوت / المان‌ها | خطاها و شکاف‌ها (فرصت Information Gain ما) |
| :--- | :--- | :--- | :--- |
| ۱ | `https://tradingfinder.net/brokers/alpari/gold-symbol/` | اختصاص صفحه مستقل به نماد `XAUUSD` در آلپاری و ساختار تمیز | **خطای فاحش برعکس در کمیسیون طلا:** `ECN` را با `$4` کمیسیون و `Pro ECN` را بدون کمیسیون (`$0`) نوشته، حداقل واریز منقضی `$50` و تضاد `0.01` در برابر `0.1` لات در یک صفحه |
| ۲ | `https://tradersho.com/blog/alpari-spread/` | پاسخ کوتاه و پوشش سطوح پاداش | کل جدول مقایسه اسپرد طلا با متن «تایید نشده / نیازمند بررسی مشخصات نماد» منتشر شده و یادداشت داخلی در متن نشت کرده است |
| ۳ | `https://khanbours.com/` | توضیح شناور بودن اسپرد طلا و اثر اخبار اقتصادی | ارائه بازه‌های کلی غیرمستند («1.3 تا 2.0 پیپ» برای استاندارد) و ارجاع به حساب متوقف‌شده `Nano` به‌جای `Micro` |
| ۴ | `https://alpariforexfa.org/fa/trading-terms/fees/contract-specifications/` | منبع رسمی زنده جدول مشخصات قراردادها | بدون تبدیل پوینت به دلار در هر لات، بدون مقایسه مستقیم هزینه کل بین حساب‌ها و بدون شفاف‌سازی ابهام یک‌طرفه/دوطرفه `$18/million` |
| ۵ | `https://iranbroker.net/alpari-accounts/` | ترافیک بالا روی کوئری‌های حساب آلپاری | نبود تفکیک عددی `XAUUSD` (`35.9` در برابر `31.9` در برابر `9.08` پوینت)، درج کمیسیون قدیمی `$3.2` و نادیده گرفتن سقف لوریج `DMR` طلا (`1:200` روزانه و `1:100` آخر هفته) |

## ۳. منابع رسمی Tier 1–4 و استعلام `alpari.json`
- **Tier 2 / Tier 3 (جدول مشخصات قراردادها):** `https://alpari.com/en/trading-terms/fees/contract-specifications/` و `https://alpari.com/fa/trading-terms/fees/contract-specifications/`
  - `Standard MT4` (`XAUUSD`) و `Standard MT5` (`XAUUSD_i`): حداقل اسپرد `35.9` پوینت، کمیسیون `No`، معافیت سواپ‌فری `3` روز عادی (`30` روز Enhanced از سطح Gold)، کارمزد روزانه پس از معافیت `-60`.
  - `ECN MT4` (`XAUUSD`): حداقل اسپرد `31.9` پوینت، کمیسیون `No`، سواپ‌فری `3 (30 Enhanced)`، کارمزد روزانه `-60`.
  - `Pro ECN MT4 / MT5` (`XAUUSD`): حداقل اسپرد `9.08` پوینت، اندازه قرارداد `100` اونس، حداقل حجم `0.01` لات، کمیسیون `Yes` (`$18 per million notional traded`).
  - `Micro MT4` (`XAUUSD_m`): اندازه قرارداد `1` اونس (۱ صدم لات استاندارد)، کمیسیون `No`، اسپرد در جدول عمومی `—`.
- **Tier 2 / Tier 3 (جدول کمیسیون):** `https://alpari.com/en/help/trading-accounts/account-types-and-conditions/do-you-charge-commission-on-trading-accounts/` و `https://alpari.com/fa/help/trading-accounts/account-types-and-conditions/do-you-charge-commission-on-trading-accounts/` (ابهام مستند یک‌طرفه یا رفت‌وبرگشت بودن `$18 per million` در فلزات).
- **Tier 3 (قانون DMR و سواپ‌فری):** `https://alpari.com/fa/help/trading-accounts/account-types-and-conditions/understanding-dynamic-margin-requirement/` (سقف لوریج فلزات نقدی: `1:200` در اخبار و ۱ ساعت پایانی نشست روزانه دوشنبه تا پنج‌شنبه، و `1:100` در ۳ ساعت پایانی جمعه) و `https://alpari.com/fa/help/trading-accounts/managing-trading-account/how-to-enable-and-manage-swap-free-accounts/`.

## ۴. ممیزی هم‌پوشانی با مقالات موجود (Brownfield Overlap Audit)
- `/guides/alpari-accounts` تمرکز اصلی خود را بر انتخاب کلی ۵ حساب و هزینه `EURUSD` گذاشته و صرفاً عدد پوینت `XAUUSD` را در جدول کلی نمایش می‌دهد.
- `/guides/alpari-spreads-commissions` (در حال تولید هم‌زمان) نمای جامع هزینه همه دارایی‌ها (فارکس، شاخص‌ها، نفت، سهام، کریپتو و ساختار کلی کمیسیون) را پوشش می‌دهد، در حالی که `/guides/alpari-gold-xauusd-spread` منحصراً روی **ترید و اسکالپ طلا (`XAUUSD` / `XAUUSD_i` / `XAUUSD_m`)**، فرمول عددی `$18/million` در قیمت‌های مختلف اونس، ریسک `DMR` طلا و مقایسه دقیق ۴ حساب برای طلا متمرکز است و هیچ هم‌نوع‌خواری ایجاد نمی‌کند.

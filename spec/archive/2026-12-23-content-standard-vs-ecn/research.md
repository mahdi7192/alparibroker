# پژوهش SERP، رقبا و منابع رسمی — `content-standard-vs-ecn` (new-article)

- **مسیر هدف:** `/comparisons/standard-vs-ecn`
- **کلاستر / نیت:** `comparisons` / `commercial`
- **کلمه کلیدی اصلی:** مقایسه حساب استاندارد و ECN آلپاری
- **کلمات کلیدی فرعی:** تفاوت حساب Standard و ECN آلپاری، حساب استاندارد یا ECN آلپاری
- **موارد ممنوع (Excludes):** انواع حساب آلپاری، حساب استاندارد آلپاری، حساب ECN آلپاری، تفاوت حساب ECN و Pro ECN آلپاری

## ۱. بررسی هم‌مسیرهای کلاستر در نقشه سایت
- `/comparisons` (live): هاب مقایسه‌های آلپاری
- `/comparisons/ecn-vs-pro-ecn` (planned): تفاوت حساب ECN و Pro ECN آلپاری
- `/comparisons/alpari-vs-amarkets` (planned): مقایسه آلپاری و آمارکتس
- `/comparisons/alpari-vs-litefinance` (planned): مقایسه آلپاری و لایت فایننس
- `/comparisons/alpari-vs-roboforex` (planned): مقایسه آلپاری و روبوفارکس

## ۲. تحلیل ۵ رقیب برتر گوگل فارسی (SERP Top-5)

| رتبه | دامنه و URL رقیب (`https://`) | نقاط قوت / المان‌ها | خطاها و شکاف‌ها (فرصت Information Gain ما) |
| :--- | :--- | :--- | :--- |
| ۱ | `https://iranbroker.net/alpari-accounts/` | توضیح تفاوت‌های مفهومی استاندارد و ECN | **خطای فاحش استاپ‌اوت `60%` برای ECN** (درحالی‌که در جدول ۲۰۲۶ هر دو `20%` هستند) و ادعای قدیمی اجرای `Instant` برای استاندارد |
| ۲ | `https://tradingfinder.net/` | مقایسه خلاصه در قالب جدول | درج اسپرد منقضی `0.3` پیپ برای استاندارد و عدم تفکیک تک‌پلتفرمی بودن `ECN MT4` از دوپلتفرمی بودن `Standard MT4/MT5` |
| ۳ | `https://chartiran.com/` | جمع‌بندی «کدام حساب را انتخاب کنیم» | ادعای نادرست دسترس‌پذیری `ECN` روی هر دو پلتفرم MT4 و MT5 بدون افشای تناقض کارت خلاصه سایت آلپاری |
| ۴ | `https://safebroker.org/blog/ecn-alpari` | صفحه اختصاصی مقایسه و بررسی ECN | **خطای آشکار کمیسیون `$1.5` در هر سمت برای ECN** (حساب ECN آلپاری روی تمام بازارها از جمله بیت‌کوین بدون کمیسیون است) |
| ۵ | `https://iranrebate.com/` | پیوند دادن انتخاب حساب به سبک معاملاتی | نبود مقایسه دلاری دقیق هزینه ۱ لات روی `EURUSD` (`$16.50` در برابر `$8.54`) و `XAUUSD` (`$35.90` در برابر `$31.90`) و `BITCOIN` (`6190` در برابر `3730` پوینت) |

## ۳. منابع رسمی Tier 1–4 و استعلام `alpari.json`
- **Tier 2 / Tier 3 (مقایسه حساب‌ها):** `https://alpari.com/en/trading-accounts/` و `https://alpari.com/fa/trading-accounts/`
  - `Standard MT4/MT5`: حداقل واریز `$100`، اسپرد از `1.2` پیپ، بدون کمیسیون، لوریج تا `1:5000`، کال‌مارجین `50%`، استاپ‌اوت `20%`، اجرای `Market Execution`، پلتفرم `MT4` و `MT5`، سواپ‌فری `3` تا `30` روز (سطح `Gold` به بالا)، بالاترین نرخ امتیاز `Alpari Rewards`.
  - `ECN MT4`: حداقل واریز `$300`، اسپرد از `0.8` پیپ، بدون کمیسیون، لوریج تا `1:5000`، کال‌مارجین `50%`، استاپ‌اوت `20%`، اجرای `Market Execution`، **فقط پلتفرم `MT4`**، سواپ‌فری `3` تا `30` روز، مشمول `Alpari Rewards`.
- **Tier 2 / Tier 3 (جدول زنده مشخصات قراردادها):** `https://alpari.com/en/trading-terms/fees/contract-specifications/` و `https://alpari.com/fa/trading-terms/fees/contract-specifications/`
  - `EURUSD`: `16.5` پوینت در Standard در برابر `8.54` پوینت در ECN (صرفه‌جویی `7.96` پوینت معادل `$7.96` در هر ۱ لات — حدود ۴۸٪ ارزان‌تر).
  - `XAUUSD`: `35.9` پوینت در Standard در برابر `31.9` پوینت در ECN (صرفه‌جویی `4.0` پوینت معادل `$4.00` در هر ۱ لات — حدود ۱۱٪ ارزان‌تر).
  - `BITCOIN`: `6190` پوینت در Standard در برابر `3730` پوینت در ECN، هر دو با `Commission: No`.
- **Tier 3 (سرورهای رسمی و سواپ‌فری):** `https://alpari.com/fa/help/trading-platform/download-installation-logging-in/what-are-your-live-or-practice-account-server-addresses/` (تأیید نبود سرور MT5 برای ECN) و `https://alpari.com/fa/help/trading-accounts/managing-trading-account/how-to-enable-and-manage-swap-free-accounts/`.

## ۴. ممیزی هم‌پوشانی با مقالات موجود (Brownfield Overlap Audit)
- `/guides/alpari-accounts` نمای کلان هر ۵ حساب فعال (`Micro` تا `Pro ECN`) و ابزار حساب‌یاب را پوشش می‌دهد.
- `/comparisons/standard-vs-ecn` یک **مقایسه دوتایی مستقیم** صرفاً برای کاربرانی است که بین `Standard` و `ECN` مرددند (تفاوت سرمایه‌گذاری `$100` در برابر `$300`، صرفه‌جویی عددی روی `EURUSD`/`XAUUSD`/`BITCOIN`، محدودیت تک‌پلتفرمی MT4 در ECN، تصحیح باور غلط استاپ‌اوت `60%` و نرخ امتیاز وفاداری) و هیچ هم‌پوشانی با `Pro ECN` یا راهنمای کل ۵ حساب ندارد.

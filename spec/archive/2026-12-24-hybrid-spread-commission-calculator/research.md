# پژوهش SERP، رقبا و منابع رسمی — `hybrid-spread-commission-calculator` (tool-page)

- **مسیر هدف:** `/tools/spread-commission-calculator`
- **کلاستر / نیت:** `costs` / `tool`
- **کلمه کلیدی اصلی:** ماشین‌حساب اسپرد و کمیسیون آلپاری
- **کلمات کلیدی فرعی:** محاسبه هزینه معامله در آلپاری، محاسبه‌گر اسپرد طلا آلپاری، محاسبه آنلاین کمیسیون آلپاری
- **موارد ممنوع (Excludes):** اسپرد و کمیسیون آلپاری، اسپرد طلا در آلپاری، کمیسیون Pro ECN آلپاری

## ۱. بررسی هم‌مسیرهای کلاستر در نقشه سایت
- `/guides/alpari-spreads-commissions` (live): اسپرد و کمیسیون آلپاری (جداول تشریحی ۱۱ نماد و هزینه‌های غیرمعاملاتی)
- `/guides/alpari-gold-xauusd-spread` (live): اسپرد طلا در آلپاری (بررسی تحلیلی، DMR و سواپ‌فری `XAUUSD`)
- `/guides/alpari-swap-overnight-fees` (planned): سواپ آلپاری
- `/tools/pip-margin-calculator` (planned): ماشین‌حساب پیپ و مارجین آلپاری

## ۲. تحلیل ۵ رقیب برتر گوگل فارسی (SERP Top-5)

جستجوی زنده فارسی در گوگل (تاریخ بررسی: `2026-12-24`) برای کوئری‌های «ماشین حساب اسپرد و کمیسیون آلپاری»، «محاسبه اسپرد طلا آلپاری XAUUSD» و «محاسبه کمیسیون Pro ECN آلپاری»:

| رتبه | دامنه و URL رقیب (`https://`) | نقاط قوت / المان‌ها | خطاها و شکاف‌ها (فرصت Information Gain ما) |
| :--- | :--- | :--- | :--- |
| ۱ | `https://alpariforexfa.org/fa/trading-terms/fees/` | مرجع رسمی فارسی آلپاری برای اسپرد و کارمزد | فاقد ماشین‌حساب تعاملی مقایسه ۳ حساب کنار هم روی یک نماد و حجم دلخواه |
| ۲ | `https://alpariforexfa.org/fa/learn/tools/` | ابزارهای عمومی مثل اندازه پوزیشن و ارزش پیپ | اسپردها و کمیسیون‌های اختصاصی حساب‌های Standard / ECN / Pro ECN را محاسبه نمی‌کند |
| ۳ | `https://kodambroker.com/calculators/` | ماشین‌حساب عمومی پیپ، مارجین، سود/زیان و لات | بدون پروفایل رسمی حساب‌های آلپاری، بدون مقایسه هم‌زمان ۳ حساب و با لیست طولانی و سنگین ارزها |
| ۴ | `https://tradingfinder.net/brokers/alpari/commission/` | جدول خلاصه و فرمول متنی برای کمیسیون Pro ECN | **خطای جدی عددی:** فلزات را «۳۶ دلار» (به‌جای ۱۸ دلار به‌ازای هر ۱ میلیون نوشنال) و شاخص/کالا را «۵۰ دلار» معرفی کرده؛ فرمول LaTeX مخرج/صورت معیوب دارد؛ اسپرد حساب‌های Standard (`0.3`)، Micro (`0.3`) و ECN (`0.1`) قدیمی و متناقض با جدول رسمی ۲۰۲۶ است؛ ماشین‌حساب تعاملی ندارد |
| ۵ | `https://pforex.biz/fx-brokers/fx-alpari/alpari-commission/` | توضیح تفاوت کسر کمیسیون MT4 و MT5 | فاقد ابزار محاسبه آنلاین تعاملی و بدون مقایسه زنده با اسپرد قراردادهای ۲۰۲۶ |

## ۳. منابع رسمی Tier 1–4 و استعلام `alpari.json`
تمام ارقام محاسبه‌گر مستقیماً از `src/data/alpari.json` (آخرین راستی‌آزمایی: `2026-12-22` / `2026-12-23`) خوانده می‌شوند:
- `https://alpari.com/en/trading-terms/fees/` (بررسی زنده `2026-12-24` — تأیید کمیسیون `$2.5` فارکس، `$0.02` سهام، اسپرد از `0.0` پیپ و بدون کمیسیون بودن Standard MT4/MT5 و ECN MT4)
- `https://alpari.com/en/trading-terms/fees/contract-specifications/` (`alpari-en-contract-specs`)
- `https://alpari.com/fa/trading-terms/fees/contract-specifications/` (`alpari-fa-contract-specs`)
- `https://alpari.com/en/help/trading-accounts/account-types-and-conditions/do-you-charge-commission-on-trading-accounts/` (`alpari-en-help-commissions`)
- `https://alpari.com/fa/help/trading-accounts/account-types-and-conditions/do-you-charge-commission-on-trading-accounts/` (`alpari-fa-help-commissions`)
- `https://alpari.com/en/trading-accounts/` (`alpari-en-accounts`)
- `https://alpari.com/fa/trading-accounts/` (`alpari-fa-accounts`)
- `https://alpari.com/en/help/trading-accounts/account-types-and-conditions/how-to-calculate-the-commission/` (تأییدشده از خلاصه رسمی سرچ زنده: تفاوت کسر یکجای کمیسیون در `Pro ECN MT4` در برابر دو مرحله‌ای در `Pro ECN MT5` و نرخ نوشنال `$2.5/$1M` و `0.03%` رمزارزها)

## ۴. ممیزی هم‌پوشانی با مقالات موجود (Brownfield Overlap Audit)
- **`/guides/alpari-spreads-commissions` (live):** هدف `commercial` با محوریت «جدول اسپرد و کمیسیون آلپاری» (تشریحی + ۱۱ نماد + کارمزد غیرمعاملاتی). فاقد ماشین‌حساب تعاملی حجم/تعداد معامله/اسپرد دلخواه.
- **`/guides/alpari-gold-xauusd-spread` (live):** هدف `commercial` منحصراً درباره نماد `XAUUSD` (تحلیل DMR، سواپ‌فری و سناریوی ثابت جدول). فاقد ابزار محاسبه تعاملی چندنمادی.
- **تصمیم قطعی:** مسیر `/tools/spread-commission-calculator` دارای نیت مجزای `tool` (تعاملی/محاسبه‌گر) است و طبق `docs/keyword-map.md` (جفت پرریسک #2) متن تشریحی آن کوتاه (`< 400` کلمه) نگه داشته می‌شود تا هیچ هم‌نوع‌خواری با `#14` یا `#15` ایجاد نشود.

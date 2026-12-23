# پژوهش SERP، رقبا و منابع رسمی — `content-alpari-accounts` (new-article)

- **مسیر هدف:** `/guides/alpari-accounts`
- **کلاستر / نیت:** `accounts` / `commercial`
- **کلمه کلیدی اصلی:** انواع حساب آلپاری
- **کلمات کلیدی فرعی:** حساب‌های معاملاتی آلپاری، بهترین حساب آلپاری، جدول مقایسه حساب‌های آلپاری
- **موارد ممنوع (Excludes):** مقایسه حساب استاندارد و ECN آلپاری، تفاوت حساب ECN و Pro ECN آلپاری، ابزار انتخاب بهترین حساب آلپاری
- **تاریخ پژوهش زنده SERP:** `2026-12-23` (تکمیل‌کننده ممیزی جنایی `2026-12-18` و راستی‌آزمایی `2026-12-22`)

## ۱. بررسی هم‌مسیرهای کلاستر در نقشه سایت (مرز ضد هم‌نوع‌خواری)

در وضعیت فعلی (`greenfield`، ۰ مقاله منتشرشده در `src/content/guides/`)، مسیر `/guides/alpari-accounts` به‌عنوان **هاب جامع انتخاب و مقایسه همه حساب‌های آلپاری** عمل می‌کند و نباید با مسیرهای زیر هم‌پوشانی نیت یا تیتر ایجاد کند:
- `/guides/alpari-standard-account` (planned): کالبدشکافی اختصاصی Standard MT4/MT5
- `/guides/alpari-ecn-account` (planned): جزئیات اختصاصی ECN MT4
- `/guides/alpari-pro-ecn-account` (planned): جزئیات و کمیسیون اختصاصی Pro ECN MT4/MT5
- `/guides/alpari-micro-account` (planned): راهنمای تخصصی حساب سنتی Micro MT4
- `/guides/alpari-nano-account` (planned): تاریخچه توقف Nano MT4 و مسیر جایگزینی
- `/guides/alpari-demo-account` (planned): افتتاح و قواعد انقضای حساب دمو
- `/guides/alpari-swap-free-account` (planned): فعال‌سازی و قواعد تفصیلی Swap-Free
- `/guides/alpari-leverage-stop-out` (planned): لوریج شناور، DMR و استاپ‌اوت
- `/comparisons/standard-vs-ecn` و `/comparisons/ecn-vs-pro-ecn` (planned): دوئل‌های عددی دوتایی
- `/guides/alpari-spreads-commissions` (planned): پیلار اسپرد/کمیسیون نمادها
- `/tools/account-selector` (planned): فیلتر تعاملی انتخاب حساب

## ۲. تحلیل ۵ رقیب برتر گوگل فارسی (SERP Top-5)

در سرچ زنده `2026-12-23` برای کوئری‌های «انواع حساب آلپاری» و «مقایسه حساب های آلپاری» (همراه با ممیزی جنایی صفحات رتبه‌دار در `spec/signals/competitor-watch.md`)، الگوی غالب رقبا مقالات بلند با جدول ۴ یا ۵ حساب، معرفی کوتاه هر حساب و FAQ عمومی است؛ اما تمام رتبه‌های برتر دارای خطاهای عددی یا منقضی زیر هستند:

| رتبه | دامنه و URL رقیب (`https://`) | نقاط قوت / المان‌ها | خطاها و شکاف‌ها (فرصت Information Gain ما) |
| :--- | :--- | :--- | :--- |
| ۱ | `https://iranbroker.net/alpari-accounts/` | ساختار بلند، جدول مقایسه و بخش پرسش‌های متداول | مدعی است «آلپاری حساب سنت ندارد» (با وجود فعال بودن `Micro MT4`)؛ حداقل واریزهای متناقض (`$50`، `$20` و `$1` نانو)، کمیسیون منقضی `$3.2` و استاپ‌اوت غلط `60%` برای `ECN`؛ بدون تفکیک اسپرد بازاریابی از `Contract Specifications`. |
| ۲ | `https://khanesarmaye.com/alpari-accounts/` | پوشش معرفی حساب‌ها، اشاره به MT4/MT5 و بخش PAMM/دمو | حداقل واریز Standard را بین `$50` تا `$100` (قدیمی) گزارش می‌کند؛ لوریج‌ها به‌روز نیستند (`1:1000` به‌جای `1:5000` برای Standard/ECN و `1:500` برای Micro)؛ عمومیت دادن اشتباه Swap-Free به «همه حساب‌ها» (درحالی‌که Micro فاقد Swap-Free است). |
| ۳ | `https://parsiforex.com/alpari-account-types/` | جدول عددی خوانا و اشاره به ساختار کارمزدها | همچنان حساب متوقف‌شده `Nano` را کنار حساب‌های فعال فهرست می‌کند؛ تناقض‌های داخلی وب‌سایت رسمی فارسی/انگلیسی آلپاری (از جمله کارت `/micro/` و `/ecn/`) را حسابرسی نمی‌کند؛ خبری از تفکیک کسر کمیسیون MT4 در برابر MT5 در `Pro ECN` نیست. |
| ۴ | `https://kodambroker.com/broker/alpari/alpari-account-types/` | اسلاگ تمیز و معرفی دسته‌بندی‌شده حساب‌ها | فهرست کردن حساب متوقف‌شده `Nano MT4` به‌عنوان گزینه فعال؛ نبود جدول هزینه کل (اسپرد + کمیسیون رفت‌وبرگشت به دلار در هر لات) و نادیده گرفتن شمول/عدم شمول `Alpari Rewards` و بونوس `ALPARI500`. |
| ۵ | `https://soodup.com/broker/alpari/types-accounts` | جدول مشخصات تفکیک‌شده برای هر حساب | ادعای نادرست «کارمزد عدم فعالیت: ندارد» در جدول حساب‌ها (درحالی‌که اسناد رسمی آلپاری پس از ۳ ماه عدم فعالیت، کارمزد ماهانه `10 USD/EUR/GBP` کسر می‌کنند)؛ تعارض منافع ناشی از تبلیغ کانال VIP و خدمات IB. |

### جمع‌بندی شکاف‌های مشترک SERP زنده (`2026-12-23`)
1. **تضاد `Nano` متوقف‌شده در برابر `Micro` فعال:** نیمی از نتایج `Nano` را فعال می‌نویسند و گروه دیگر منکر وجود حساب سنتی در آلپاری هستند.
2. **اطلاعات منقضی حداقل واریز و لوریج:** تکرار `$50` برای Standard MT4 (رقم رسمی فعلی: `$100` برای هر دو MT4/MT5) و `1:1000` برای Micro/Standard (ارقام رسمی: Micro `1:500`، Standard و ECN تا `1:5000`، Pro ECN تا `1:3000`).
3. **خطای پلتفرم و کمیسیون ECN:** ذکر اشتباه MT5 برای ECN (تکرار خطای کارت صفحه `/ecn/`) و ادعای کمیسیون کریپتو روی ECN (در جدول زنده `Contract Specifications` مقدار `Commission = No` است).
4. **افسانه «همه حساب‌ها اسلامی و بدون محدودیت هستند»:** نادیده گرفتن عدم ارائه Swap-Free در `Micro MT4` و محدودیت ۳ روز عادی / ۳۰ روز Enhanced در سایر حساب‌ها.
5. **نبود محاسبه شفاف هزینه کل و خطرات قراردادی:** هیچ رقیبی هزینه کل رفت‌وبرگشت ۱ لات `EURUSD` و `XAUUSD` را مستقیم از `Contract Specifications` محاسبه نمی‌کند و به جهش Stop-Out در `Pro ECN` (`50%` در برابر `20%`)، تضمین‌نشدن NBP و کارمزد عدم فعالیت اشاره نمی‌کند.

## ۳. منابع رسمی Tier 1–3 و استعلام `src/data/alpari.json`

تمامی داده‌های این مقاله منحصراً از `src/data/alpari.json` (آخرین راستی‌آزمایی: `2026-12-22`، بدون هیچ `TODO_VERIFY`) و منابع رسمی زیر تأمین می‌شود:
- **Tier 2 (`official-legal-en`):** `https://alpari.com/en/trading-accounts/` — جدول رسمی مقایسه حساب‌ها (نسخه انگلیسی)
- **Tier 2 (`official-legal-en`):** `https://alpari.com/en/trading-terms/fees/contract-specifications/` — مشخصات زنده قراردادها
- **Tier 2 (`official-legal-en`):** `https://alpari.com/en/help/trading-accounts/account-types-and-conditions/do-you-charge-commission-on-trading-accounts/` — جدول رسمی کمیسیون Pro ECN (تفکیک MT4/MT5 و کلاس‌های دارایی)
- **Tier 2 (`official-legal-en`):** `https://alpari.com/en/help/trading-accounts-account-types-and-conditions-micro-account-overview/` — شرایط رسمی و محدودیت‌های حساب Micro MT4
- **Tier 2 (`official-legal-en`):** `https://alpari.com/en/trading-terms/deposit-withdrawals/` — کارمزد عدم فعالیت ۳ ماهه (`$10/ماه`) و برداشت بدون معامله (`3%`)
- **Tier 2 (`official-legal-en`):** `https://alpari.com/en/help/trading-accounts/managing-trading-account/how-many-trading-accounts-can-I-open/` — سقف ۱۰ حساب لایو و ۱۰ دمو
- **Tier 2 (`official-legal-en`):** `https://alpari.com/en/help/trading-accounts/managing-trading-account/how-to-add-funds-to-a-practice-account/` — سقف ۱۰ حساب دمو و شارژ ۱۰۰۰ دلاری موجودی مجازی
- **Tier 2 (`official-legal-en`):** `https://alpari.com/en/help/trading-accounts/managing-trading-account/how-to-close-a-trading-account/` — حذف خودکار حساب دمو پس از ۱۴ روز عدم ورود
- **Tier 2 (`official-legal-en`):** `https://alpari.com/en/help/about-us/loyalty-reward-programme/rewards-programme/` — راهنمای رسمی Alpari Rewards و نرخ تبدیل ۵۰۰ امتیاز به ۱ دلار
- **Tier 2 (`official-legal-en`):** `https://alpari.com/en/documents/client-agreement/` — توافق‌نامه رسمی مشتریان (نبود تضمین محافظت از موجودی منفی)
- **Tier 2 (`official-legal-en`):** `https://alpari.com/en/documents/welcome-bonus/` — شرایط حقوقی رسمی بونوس خوش‌آمدگویی ALPARI500
- **Tier 3 (`official-site-fa`):** `https://alpari.com/fa/trading-accounts/` (ریدایرکت `alpariforexfa.org`) — صفحه رسمی مقایسه حساب‌های فارسی
- **Tier 3 (`official-site-fa`):** `https://alpari.com/fa/trading-terms/fees/contract-specifications/` — جدول زنده مشخصات قراردادهای فارسی
- **Tier 3 (`official-site-fa`):** `https://alpari.com/fa/trading-accounts/micro/` — صفحه اختصاصی فارسی حساب میکرو (مبنای ثبت تناقض کال‌مارجین/استاپ‌اوت)
- **Tier 3 (`official-site-fa`):** `https://alpari.com/fa/help/trading-accounts/managing-trading-account/how-to-enable-and-manage-swap-free-accounts/` — قواعد ۳/۳۰ روزه حساب Swap-Free
- **Tier 3 (`official-site-fa`):** `https://alpari.com/fa/help/trading-accounts/account-types-and-conditions/understanding-dynamic-margin-requirement/` — محدودیت‌های لوریج DMR در اخبار و پایان هفته
- **Tier 3 (`official-site-fa`):** `https://alpari.com/fa/trading-terms/leverage-margin/` — صفحه کلی شرایط لوریج و مارجین (تناقض بازه ۲ ساعته DMR)
- **Tier 3 (`official-site-fa`):** `https://alpari.com/fa/help/trading-platform/download-installation-logging-in/what-are-your-live-or-practice-account-server-addresses/` — نشانی سرورهای زنده و دمو MT4/MT5
- **Tier 3 (`official-site-fa`):** `https://alpari.com/fa/alpari-rewards/` — شمول برنامه وفاداری روی Standard/ECN/Pro ECN و عدم شمول Micro
- **Tier 1 (`regulatory-registry`):** `https://financialcommission.org/2024/02/06/financial-commission-announces-alpari-and-fxtm-membership-withdrawn/` — اطلاعیه لغو عضویت آلپاری در فایننشال کامیشن

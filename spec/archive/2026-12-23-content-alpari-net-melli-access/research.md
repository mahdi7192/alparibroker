# پژوهش SERP، رقبا و منابع رسمی — `content-alpari-net-melli-access` (new-article)

- **مسیر هدف:** `/guides/alpari-net-melli-access`
- **کلاستر / نیت:** `access-platforms` / `informational`
- **کلمه کلیدی اصلی:** آدرس جدید و ورود به آلپاری با نت‌ملی
- **کلمات کلیدی فرعی:** ورود به آلپاری بدون فیلترشکن، سایت جدید آلپاری، دامنه رسمی فارسی آلپاری، آلپاری بدون فیلتر
- **موارد ممنوع (Excludes):** ورود به کابین شخصی آلپاری، ثبت‌نام در آلپاری

## ۱. بررسی هم‌مسیرهای کلاستر در نقشه سایت
- `/guides/alpari-cabinet-login` (planned): ورود به کابین شخصی آلپاری (2FA و بازیابی رمز)
- `/guides/alpari-metatrader-setup` (planned): اتصال آلپاری به متاتریدر (دانلود و رفع خطای اتصال)
- `/guides/alpari-persian-support` (planned): پشتیبانی فارسی آلپاری

## ۲. تحلیل ۵ رقیب برتر گوگل فارسی (SERP Top-5)

| رتبه | دامنه و URL رقیب (`https://`) | نقاط قوت / المان‌ها | خطاها و شکاف‌ها (فرصت Information Gain ما) |
| :--- | :--- | :--- | :--- |
| ۱ | `https://iranbroker.net/news/easy-access-to-alpari-no-filters/` | رصد سریع اختلالات اینترنت ایران و معرفی دامنه فارسی | تبلیغ دامنه‌ها و لینک‌های واسط بدون ارائه پروتکل راستی‌آزمایی دامنه از طریق فوتر و کانال‌های رسمی تاییدشده |
| ۲ | `https://iranrebate.com/broker/alpari/signup-trade-with-national-internet/` | اشاره به `alpariforexfa.org` و ترفندهای اتصال | تزریق سنگین لینک‌های IB و نبود هشدار درباره تفاوت سه مقصد تلگرام رسمی آلپاری (`@alparipersiansupport`، `@official_alpari_bot`، `@Alpari_Support_Bot`) |
| ۳ | `https://soodup.com/` | تمرکز بر دغدغه دسترسی کاربران ایران | هدایت به کانال و پشتیبانی شخصی IB به‌جای کانال‌ها و تیکت رسمی خود بروکر |
| ۴ | `https://irtrader.net/` | توضیح ناپایداری فیلترینگ دامنه‌ها و لزوم احتیاط | فاقد جدول نام سرورهای رسمی متاتریدر ۴ و ۵ (`Alpari-Standard1..3`، `Alpari-MT5`، `Alpari-ECN`، `Alpari-PRO.ECN..3`) برای ادامه معامله هنگام اختلال وب |
| ۵ | `https://fibotech.trade/` | اشاره به تغییر اپراتور اینترنت و بررسی اتصال | نبود چک‌لیست ضد فیشینگ برای تشخیص دامنه‌های جعلی شبیه به آلپاری و نبود تفکیک دسترسی به سایت در برابر اتصال ترمینال متاتریدر |

## ۳. منابع رسمی Tier 1–4 و استعلام `alpari.json`
- **Tier 3 (دامنه رسمی فارسی و ریدایرکت مشاهده‌شده):** `https://alpari.com/fa/trading-accounts/` (ریدایرکت رسمی مشاهده‌شده به `alpariforexfa.org`) و `https://alpari.com/fa/contact-us/`.
- **Tier 4 (کانال رسمی تلگرام فارسی تاییدشده در فوتر سایت آلپاری):** `https://t.me/alparipersiansupport` (تاریخ راستی‌آزمایی `2026-12-18`).
- **Tier 3 (سایر مسیرهای رسمی استعلام آدرس جدید):** ربات تلگرام صفحه تماس با ما (`@official_alpari_bot`)، ربات چت آنلاین (`@Alpari_Support_Bot`)، فرم تیکت رسمی (`https://get.alpari.help/hc/fa/requests/new`) و شماره واتساپ رسمی درج‌شده در `contact-us`؛ به همراه افشای شفاف مغایرت شماره تلفن نمایشی فوتر (`+995 706 070 484`) با پیوند تلفنی پشت آن (`+44 2045 771 951`).
- **Tier 3 (نشانی سرورهای زنده و دمو MT4/MT5):** `https://alpari.com/fa/help/trading-platform/download-installation-logging-in/what-are-your-live-or-practice-account-server-addresses/` (`Alpari-Standard1` تا `3`، `Alpari-MT5`، `Alpari-ECN`، `Alpari-PRO.ECN` تا `3`).

## ۴. ممیزی هم‌پوشانی با مقالات موجود (Brownfield Overlap Audit)
- هیچ مقاله زنده‌ای در کلاستر `access-platforms` هنوز منتشر نشده است.
- `/guides/alpari-net-melli-access` منحصراً به **چگونگی یافتن و راستی‌آزمایی دامنه رسمی فارسی آلپاری (`alpariforexfa.org`)، مدیریت دسترسی در شرایط اختلال اینترنت و نت‌ملی، چک‌لیست ضد فیشینگ و تفکیک دسترسی وب از اتصال سرورهای متاتریدر** می‌پردازد و وارد آموزش ساخت حساب (`/guides/alpari-registration`) یا مدیریت 2FA و بازیابی رمز کابین (`/guides/alpari-cabinet-login`) نمی‌شود.

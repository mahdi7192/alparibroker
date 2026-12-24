# پژوهش SERP، رقبا و منابع رسمی — `content-alpari-registration` (new-article)

- **مسیر هدف:** `/guides/alpari-registration`
- **کلاستر / نیت:** `signup-deposit` / `transactional`
- **کلمه کلیدی اصلی:** ثبت‌نام در آلپاری
- **کلمات کلیدی فرعی:** افتتاح حساب در بروکر آلپاری، ساخت حساب آلپاری برای ایرانیان، آموزش ثبت‌نام آلپاری
- **موارد ممنوع (Excludes):** احراز هویت آلپاری، ورود به کابین شخصی آلپاری، آدرس جدید و ورود به آلپاری با نت‌ملی

## ۱. بررسی هم‌مسیرهای کلاستر در نقشه سایت
- `/guides/alpari-regulation-credibility` (در حال تولید هم‌زمان در موج ۱): اعتبار و رگوله آلپاری
- `/guides/alpari-deposit-withdrawal` (در حال تولید هم‌زمان در موج ۱): واریز و برداشت آلپاری
- `/guides/alpari-kyc-verification` (planned): احراز هویت آلپاری (مرجع تفصیلی رفع خطاها و مدارک)
- `/guides/alpari-net-melli-access` (در حال تولید هم‌زمان در موج ۱): آدرس جدید و ورود به آلپاری با نت‌ملی

## ۲. تحلیل ۵ رقیب برتر گوگل فارسی (SERP Top-5)

| رتبه | دامنه و URL رقیب (`https://`) | نقاط قوت / المان‌ها | خطاها و شکاف‌ها (فرصت Information Gain ما) |
| :--- | :--- | :--- | :--- |
| ۱ | `https://tgju.org/` | توضیح گام‌به‌گام ثبت‌نام و ورود اطلاعات به زبان انگلیسی | بدون اشاره به پنجره ۷۲ ساعته کد معرف (`IB`) و قفل دائمی ایمیل/شماره موبایل در صورت بستن پروفایل |
| ۲ | `https://maktabkhooneh.org/` | ساختار منظم گام‌های اولیه ثبت‌نام | بدون اشاره به اجباری بودن احراز هویت پیش از اولین واریز و سقف زمان ۱۰ دقیقه تا ۲۴ ساعت بررسی |
| ۳ | `https://feedbeen.com/` | اشاره به ذخیره اطلاعات لاگین و سرور پس از ساخت حساب | بدون پوشش شرط وارد کردن کد `ALPARI500` پیش از اولین واریز و مستثنی بودن حساب `Micro` |
| ۴ | `https://khanesarmaye.com/` | راهنمای جامع برای کاربران ایرانی | پوشش ناقص سقف ۱۰ حساب لایو/۱۰ حساب دمو و حذف خودکار دمو پس از ۱۴ روز عدم ورود |
| ۵ | `https://alpariforexfa.org/fa/trading-accounts/` | صفحه رسمی افتتاح حساب فارسی آلپاری | فاقد چک‌لیست پیش از ثبت‌نام (حداقل سن ۱۸ سال، تطابق اطلاعات با مدارک KYC، قوانین IB و بونوس) |

## ۳. منابع رسمی Tier 1–4 و استعلام `alpari.json`
- **Tier 2 / Tier 3 (احراز هویت و مدارک):** `https://alpari.com/fa/help/my-profile/registration-and-verification/documents-required-for-account-verification/`، `https://alpari.com/en/help/my-profile/registration-and-verification/documents-required-for-account-verification/` (حداقل سن ۱۸ سال، ۴ مدرک قابل قبول: گذرنامه، کارت ملی، گواهینامه، مجوز اقامت)، `https://alpari.com/fa/help/funds/general-information/can-i-make-a-deposit-before-verifying-my-account/` (اجبار KYC پیش از واریز)، `https://alpari.com/en/help/my-profile/registration-and-verification/understanding-your-account-status-and-verification-process/` (معمولاً ۱۰ دقیقه) و `https://alpari.com/en/help/my-profile/registration-and-verification/how-long-does-it-take-to-verify-alpari-profile/` (حداکثر ۲۴ ساعت، فرمت‌های مجاز و سقف ۲۵ مگابایت).
- **Tier 2 (بستن غیرقابل بازگشت پروفایل):** `https://alpari.com/en/help/registration-and-verification/how-to-close-alpari-profile/` (بستن پروفایل دائمی است و ایمیل/شماره تلفن قبلی دوباره قابل ثبت نیست).
- **Tier 3 (قانون ۷۲ ساعته کد معرف IB):** `https://alpari.com/fa/help/about-us/partnership/updating-ib-id/`.
- **Tier 2 (سقف حساب‌ها و بونوس):** `https://alpari.com/en/help/trading-accounts/managing-trading-account/how-many-trading-accounts-can-I-open/` (حداکثر ۱۰ حساب لایو)، `https://alpari.com/en/documents/welcome-bonus/` (درج صریح `Iran` در فهرست واجد شرایط بونوس `ALPARI500`، شرط ثبت کد پیش از واریز در بازه ۷ روزه، مستثنی بودن `Micro`).

## ۴. ممیزی هم‌پوشانی با مقالات موجود (Brownfield Overlap Audit)
- `/guides/alpari-accounts` به انتخاب نوع حساب می‌پردازد و مسیر ساخت پروفایل را آموزش نمی‌دهد.
- `/guides/alpari-registration` دقیقاً مسیر عملی **ساخت پروفایل، نکات حیاتی پیش از ثبت‌نام (حداقل سن ۱۸، ایمیل/شماره دائمی، پنجره ۷۲ ساعته IB، بونوس ALPARI500)، گام‌های ثبت‌نام و افتتاح اولین حساب واقعی** را پوشش می‌دهد و جزئیات عمیق رفع خطاهای KYC (`/guides/alpari-kyc-verification`)، ورود مجدد/2FA (`/guides/alpari-cabinet-login`) و رفع اختلال نت‌ملی (`/guides/alpari-net-melli-access`) را به مسیرهای تخصصی خود ارجاع می‌دهد.

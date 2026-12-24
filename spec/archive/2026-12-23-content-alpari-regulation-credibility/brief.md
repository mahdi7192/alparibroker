# بریف و اسپک سئو — `content-alpari-regulation-credibility` (new-article)

- **مسیر هدف:** `/guides/alpari-regulation-credibility`
- **Archetype:** `decision-landing` (`DecisionLandingLayout.astro` با کارت خلاصه رگولاتوری در `hero-aside`)
- **Title پیشنهادی (<= ۶۰ کاراکتر):** اعتبار و رگوله آلپاری (۱۴۰۵): آیا آلپاری معتبر است؟
- **H1 پیشنهادی:** اعتبار و رگوله آلپاری (۱۴۰۵): آیا آلپاری معتبر است؟
- **Meta Description (۱۲۰ تا ۱۵۵ کاراکتر):** بررسی مستند مجوز MISA آلپاری (شماره T2023236)، خروج از فایننشال کامیشن، اطلاعیه بانک مرکزی کوموروس و ریسک فعالیت کاربران ایرانی.

## Information Gain
- ارائه خط زمانی مستند و بی‌طرفانه از ۴ سند کلیدی Tier 1 و Tier 2 که در ۵ رقیب اول فارسی یا اشتباه نقل شده یا حذف شده است:
  1. ردیف ۳۸ فهرست `mwaliregistrar.net` (`Alpari (Comoros) Ltd` تا ۱۲ آوریل ۲۰۲۵، اسنپ‌شات ۲ دسامبر ۲۰۲۴) در برابر فایل PDF رسمی لینک‌شده در فوتر سایت آلپاری (`certificate-of-incorporation-alpari-v1.1.pdf`، مهر رسمی ۲۹ می ۲۰۲۵ به نام `Parlance Trading Ltd`، شماره ثبت `HY00423015`، مجوز `T2023236`، سرمایه مجاز `$250,000`، بدون تاریخ انقضا) و انسداد Cloudflare دامنه `.com`.
  2. لغو داوطلبانه عضویت در Financial Commission با اثر از ۲۷ ژانویه ۲۰۲۴ (اعلام ۶ فوریه ۲۰۲۴) و پایان رسمی پوشش ۲۰ هزار یورویی (تصحیح ادعای نادرست رقبا).
  3. اطلاعیه رسمی بانک مرکزی کوموروس (`BCC`، ۱۰ دسامبر ۲۰۲۵) درباره عدم صلاحیت MISA برای صدور مجوز بانکی و مالی (با توضیح دقیق اینکه نامی از آلپاری به‌طور فردی ذکر نشده است).
  4. اثبات وضعیت کاربران ایرانی: نبود ایران در فهرست کشورهای غیرمجاز فوتر فارسی و انگلیسی + درج صریح `Iran` در فهرست کشورهای واجد شرایط سند حقوقی `ALPARI500` آوریل ۲۰۲۶ + افشای ریسک عدم تضمین `NBP` (محافظت از موجودی منفی) و اختلاف فوتر فارسی و انگلیسی درباره هند.

## ساختار پیشنهادی (`H2` / `H3`) و دلتای تغییر
- **پاسخ مستقیم (Answer-First):** جمع‌بندی صادقانه درباره شبهه کلاهبرداری در برابر ریسک واقعی ساختار آفشور.
- **H2:** وضعیت حقوقی و مجوز MISA آلپاری (`Parlance Trading Ltd`) — همراه با کامپوننت بصری `RegulationTimeline.astro`.
- **H2:** چرا آلپاری دیگر بیمه ۲۰ هزار یورویی فایننشال کامیشن ندارد؟
- **H2:** اطلاعیه بانک مرکزی کوموروس (BCC) و معنای عملی آن برای معامله‌گر
- **H2:** آیا آلپاری به ایرانیان خدمات می‌دهد؟ (بررسی کشورهای ممنوعه و ریسک تحریم)
- **H2:** آیا آلپاری کلاهبرداری است؟ ۵ واقعیت برای مدیریت ریسک سرمایه (شامل نبود تضمین NBP، کارمزد عدم فعالیت و تفکیک از شایعات تاریخی)
- **فیلدهای `alpari.json`:** `regulation.*`، `tradingLimitsAndProtections.negativeBalanceProtectionGuaranteed`، `fundingAndWithdrawals.nonTradingFees`، `offersAndRewards.welcomeBonus.iranExplicitlyEligible`، `changelog`.

## Asset Manifest
- **Hero Aside KPI Card** (در `src/pages/guides/[id].astro`): خلاصه ۴ شاخص کلیدی (`Parlance Trading Ltd`، مجوز `T2023236`، وضعیت Financial Commission: `لغوشده`، خدمات به ایران: `فعال`).
- **کامپوننت داده‌محور بدون JS:** `src/components/RegulationTimeline.astro` — کارت خط زمانی ۴ رویداد حقوقی مستند با نشان‌های رنگی `DESIGN.md` (`verified` / `caution` / `warning`) متصل به `alpari.json`.
- صفر اسکرین‌شات جعلی؛ صفر جاوااسکریپت اضافه (`0 KB`).

## Internal Link Delta
### لینک‌های خروجی از این صفحه
- متنی به `/guides/alpari-accounts` («مقایسه ۵ حساب فعال آلپاری»)
- متنی به `/guides/alpari-deposit-withdrawal` («قوانین واریز و برداشت و کارمزدهای غیرمعاملاتی آلپاری»)
- متنی به `/guides/alpari-registration` («راهنمای گام‌به‌گام ثبت‌نام در آلپاری»)
- متنی به `/guides/alpari-net-melli-access` («تشخیص دامنه رسمی فارسی آلپاری و پیشگیری از فیشینگ»)
- متنی به `/editorial-policy` («خط‌مشی راستی‌آزمایی منابع رسمی»)

### لینک‌های برگشتی (Retroactive Inbound Links)
- به‌روزرسانی `/guides/alpari-accounts` (بخش نکات ریسک حقوقی) برای افزودن لینک داخلی فعال به `/guides/alpari-regulation-credibility` و حذف آن از `pendingLinks` در `spec/truth/link-graph.json`.
- افزودن لینک داخلی متنی از `/guides/alpari-registration` و `/guides/alpari-deposit-withdrawal` به این صفحه.

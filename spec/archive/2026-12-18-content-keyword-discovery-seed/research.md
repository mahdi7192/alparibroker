# پژوهش SERP، تحلیل رقبا و اعتبارسنجی نقشه کلمات کلیدی (`content-keyword-discovery-seed`)

> **هدف:** اعتبارسنجی واقعی ۴۲ مسیر هسته‌ای نقشه سایت در `src/data/keyword-map.json` با سرچ زنده گوگل فارسی، تحلیل جنایی (Forensic) رقبای برتر صفحه اول، رصد ترندهای ۲۰۲۴–۲۰۲۶ بازار ایران، ممیزی هم‌نوع‌خواری و امتیازدهی اولویت موج‌های ۱ تا ۳.

- **تاریخ اجرای سرچ زنده و ممیزی رقیب:** `2026-12-18` (۲۷ آذر ۱۴۰۵)
- **تعداد کوئری‌های بررسی‌شده در گوگل فارسی:** ۴۵ کوئری (پوشش کل ۶ کلاستر، ۴ هاب، ۴ ابزار تعاملی، و ۱۲ کوئری ترند و کاندیدای جدید)
- **تعداد صفحات رقیب ممیزی‌شده با خوانش کامل محتوا:** ۱۰ صفحه اصلی رتبه‌دار در صفحه اول گوگل فارسی

---

## ۱. دامنه، روش‌شناسی و اصول ریسرچ سئو

این پژوهش بر پایه اصول استاندارد ریسرچ سئوی مالی (YMYL) و مدل **`official-sources-only`** اجرا شده است:
1. **دسته‌بندی نیت جست‌وجو (Intent Taxonomy):** تفکیک کامل کوئری‌ها به چهار لایه `informational` (آگاهی و رگوله)، `commercial` (مقایسه و انتخاب حساب/بروکر)، `transactional` (ثبت‌نام، واریز و اتصال پلتفرم)، و `tool` (ماشین‌حساب‌های تعاملی) و تطبیق ساختار قیف به ۴ صفحه اعتماد (`/about`، `/editorial-policy`، `/affiliate-disclosure`، `/contact`).
2. **ضد هم‌نوع‌خواری (Anti-Cannibalization):** بازبینی هر ۸ جفت پرریسک نقشه سایت در برابر نتایج زنده SERP گوگل فارسی؛ اثبات اینکه آیا گوگل برای دو کوئری نتایج یکسان یا متمایز نشان می‌دهد.
3. **فرمول امتیازدهی اولویت (`priorityScore`):**
   $$\text{priorityScore} = \text{round}\left(\frac{\text{Commercial Value} \times \text{SERP Demand} \times \text{Information Gain} \times \text{Cluster Completion}}{\text{Verification Blocker Risk}},\; 2\right)$$
   که در آن هر مؤلفه در مقیاس ۱ تا ۵ امتیازدهی می‌شود:
   - `Commercial Value (1–5)`: نزدیکی به تصمیم افتتاح حساب/واریز یا ارزش همکاری در فروش (`/go/*`).
   - `SERP Demand (1–5)`: تقاضای جست‌وجوی فارسی برآوردشده از غلظت رقابت، ویدیوها و رپورتاژها.
   - `Information Gain (1–5)`: حجم خطاهای واقعی رقبا و نبود محاسبه دقیق یا ابزار تعاملی.
   - `Cluster Completion (1–5)`: نقش پیلار یا گره پیوندی صفحه برای تکمیل کلاسترهای ۶‌گانه.
   - `Verification Blocker Risk (1–5)`: ریسک وابستگی به داده‌های `TODO_VERIFY` در `src/data/alpari.json` یا نوسان بالا (هر چه بیشتر، مخرج بزرگ‌تر).

---

## ۲. تحلیل ۵ رقیب برتر SERP فارسی (Top-5 Competitors per Cluster & Query)

| کلاستر / کوئری اصلی | رتبه‌های برتر گوگل فارسی (`https://`) | الگوی قالب و فیچرهای SERP | خطاها، ضعف‌ها و شکاف‌های رقبا (فرصت Information Gain ما) |
| :--- | :--- | :--- | :--- |
| **هاب اصلی** — `بروکر آلپاری` | [Google Play App](https://play.google.com/store/apps/details?id=com.exinity.alpari&hl=fa)، [IranBroker](https://iranbroker.net/broker/alpari/)، [Wikipedia FA](https://fa.wikipedia.org/wiki/%DA%AF%D8%B1%D9%88%D9%87_%D8%A2%D9%84%D9%BE%D8%A7%D8%B1%DB%8C)، [Alpari Trade](https://trade.alpari.com/)، [AlpariForex FA](https://alpariforex.org/fa/)، [IranAlpari](https://iranalpari.com/) | دامنه‌های رسمی و آینه‌ای، دانشنامه، دایرکتوری‌های مگا با جدول خلاصه، کارت امتیاز کاربری و دکمه‌های تبلیغاتی رنگی | صفحه `iranbroker.net` همچنان نشان غلط **«بیمه سپرده دارد»** و لوریج `1:5000` را نمایش می‌دهد و بنرهای پرتعداد بروکرهای رقیب دارد؛ `iranalpari.com` از لغو فایننشال کامیشن (۲۰۲۴) سخنی نمی‌گوید، سرویس شارژ تتر خصوصی با کارمزد ۱.۵٪ و کانال سیگنال VIP دارد و فاقد ماشین‌حساب است. |
| **حساب‌ها** — `انواع حساب آلپاری` | [IranBroker](https://iranbroker.net/alpari-accounts/)، [TGJU](https://www.tgju.org/news/3441364/%D9%85%D8%B9%D8%B1%D9%81%DB%8C-%D8%A7%D9%86%D9%88%D8%A7%D8%B9-%D8%AD%D8%B3%D8%A7%D8%A8-%D9%87%D8%A7%DB%8C-%D8%A2%D9%84%D9%BE%D8%A7%D8%B1%DB%8C-%D9%85%D9%82%D8%A7%DB%8C%D8%B3%D9%87)، [AlpariForex FA](https://alpariforex.org/fa/trading-accounts/)، [ParsiForex](https://parsiforex.com/alpari-account-types/)، [KhaneSarmaye](https://khanesarmaye.com/alpari-accounts/)، [Soodup](https://soodup.com/broker/alpari/types-accounts)، [KodamBroker](https://kodambroker.com/broker/alpari/alpari-account-types/) | مقالات بلند ۲۰۰۰+ کلمه‌ای، جدول مقایسه ۴ حساب، بخش تفاوت MT4/MT5 و FAQ | `iranbroker.net/alpari-accounts/` هنوز مدعی است **«آلپاری حساب سنت ندارد»**، سه حداقل واریز متناقض (`$50`، `$20` و `$1` نانو) و کمیسیون منقضی `$3.2` را نوشته و استاپ‌اوت `ECN` را `60%` درج کرده است؛ `kodambroker` همچنان نام حساب متوقف‌شده `Nano` را به‌عنوان حساب فعال آورده و `soodup` کارمزد عدم فعالیت را «ندارد» نوشته است. |
| **اسپرد و کمیسیون** — `اسپرد و کمیسیون آلپاری` | [AlpariForexFA Fees](https://alpariforexfa.org/fa/trading-terms/fees/)، [KhaneSarmaye](https://khanesarmaye.com/alpari-spread/)، [TraderSho](https://tradersho.com/blog/alpari-spread/)، [IranRebate](https://iranrebate.com/broker/alpari/spread-and-commission/)، [AlpariForexFA Pro ECN](https://alpariforexfa.org/fa/help/trading-accounts/account-types-and-conditions/pro-ecn-account-overview/) | جدول اسپرد حداقل، نمایش‌دهنده ویدیوی آپارات، اسنیپت «اسپرد از صفر» | رقبای فارسی بین «اسپرد تبلیغاتی صفحه اصلی» (`0.3` / `0.1`) و «جدول مقایسه سایت» (`1.2` / `0.8`) سردرگم‌اند و هیچ‌کس تبدیل اسپرد + کمیسیون دلاری به هزینه واقعی هر لات را در ماشین‌حساب اختصاصی آلپاری پیاده نکرده است. |
| **اسپرد طلا** — `اسپرد طلا در آلپاری` | [SanjeshBroker](https://sanjeshbroker.com/blog/alpari-account-types)، [TradingFinder](https://tradingfinder.net/brokers/alpari/gold-symbol/)، [TraderSho](https://tradersho.com/blog/alpari-spread/)، [IranBroker](https://iranbroker.net/gold-symbol-in-alpari/)، [AlpariForexFA Metals](https://alpariforexfa.org/fa/markets/metals/) | ترکیب مقالات عمومی طلا با صفحات اختصاصی نماد `XAUUSD` | **خطای فاحش در رتبه‌های بالا:** صفحه `tradingfinder.net/brokers/alpari/gold-symbol/` کمیسیون طلا را کاملاً برعکس نوشته (برای `ECN` مبلغ `$4` و برای `Pro ECN` مبلغ `$0`!) و در `tradersho.com` تمام جدول `XAUUSD` با متن «تایید نشده» خالی مانده و یادداشت داخلی `آقای کامران` در متن مقاله نشت کرده است! |
| **اعتبار و رگوله** — `اعتبار و رگوله آلپاری` | [IranBroker](https://iranbroker.net/broker/alpari/)، [IranRebate](https://iranrebate.com/broker/alpari/)، [Chortkee](https://chortkee.com/brokers/alpari/)، [YouTube](https://www.youtube.com/watch?v=1wvgnJGj4O8)، [Nazarkade](https://nazarkade.com/%D8%A8%D8%B1%D9%88%DA%A9%D8%B1-%D8%A2%D9%84%D9%BE%D8%A7%D8%B1%DB%8C-%DA%86%D9%82%D8%AF%D8%B1-%D9%82%D8%A7%D8%A8%D9%84-%D8%A7%D8%B9%D8%AA%D9%85%D8%A7%D8%AF-%D8%A7%D8%B3%D8%AA%D8%9F-%D8%A8%D8%B1%D8%B1) | باکس امتیاز اعتماد و رگولاتور، ویدیوهای یوتیوب/آپارات و بخش دیدگاه کاربران | اکثریت رقبا خروج رسمی آلپاری از `Financial Commission` در ۶ فوریه ۲۰۲۴ را نادیده می‌گیرند؛ همچنین هیچ رقیبی اختلاف میان نام ثبتی در رجیستری MISA (`Alpari (Comoros) Ltd`) و شرکت طرف قرارداد فعلی (`Parlance Trading Ltd` پس از جدایی از `Exinity` در ژوئیه ۲۰۲۵) را همراه با رفرنس مستقیم رجیستری تحلیل نمی‌کند. |
| **ثبت‌نام** — `ثبت‌نام در آلپاری` | [IranBroker](https://iranbroker.net/broker/alpari/)، [TGJU](https://www.tgju.org/news/3488440/%D8%A2%D9%85%D9%88%D8%B2%D8%B4-%D8%AB%D8%A8%D8%AA-%D9%86%D8%A7%D9%85-%D8%AF%D8%B1-%D8%A2%D9%84%D9%BE%D8%A7%D8%B1%DB%8C-alpari-%D9%86%D8%AD%D9%88%D9%87-%D8%AB%D8%A8%D8%AA-%D9%86%D8%A7%D9%85-%D8%A8%D8%B1%D9%88%DA%A9%D8%B1-alpari-%D9%81%D8%A7%D8%B1%DA%A9%D8%B3-%D8%A7%D9%81%D8%AA%D8%AA%D8%A7%D8%AD-%D8%AD%D8%B3%D8%A7%D8%A8)، [Aparat](https://www.aparat.com/v/qdwel09)، [IranAlpari](https://iranalpari.com/registration/)، [AlpariForexFA Help](https://alpariforexfa.org/fa/help/trading-accounts/managing-trading-account/creating-a-live-trading-account/) | اسکرین‌شات مرحله‌به‌مرحله، ویدیوهای آپارات با لینک رفرال مستقیم و رپورتاژهای خبری | بسیاری از آموزش‌ها هنوز بر پایه رابط کاربری قدیمی `MyAlpari` پیش از جدایی از `Exinity` (۲۰۲۵) نوشته شده‌اند و تفاوت `alpari.com/signup` با `trade.alpariforexfa.org` و نقش کد امنیتی ۵ رقمی برداشت را شفاف توضیح نمی‌دهند. |
| **واریز و برداشت** — `واریز و برداشت آلپاری` | [AlpariForexFA Deposit](https://alpariforexfa.org/fa/trading-terms/deposit-withdrawals/)، [KhaneSarmaye](https://khanesarmaye.com/alpari-deposit-and-withdrawal/)، [IranBroker](https://iranbroker.net/deposit-to-alpari/)، [IranRebate](https://iranrebate.com/broker/alpari/deposit-and-withdrawal-topchange/)، [SafeBroker](https://safebroker.org/blog/deposit-and-withdrawal-alpari) | جداول روش‌های شارژ، اسکرین‌شات تاپ‌چنج، ویدیوهای آپارات/یوتیوب | سایت‌های قدیمی مثل `safebroker.org` هنوز روش‌های منسوخ مثل **وب‌مانی و نتلر** یا علامت **Visa** (`iranrebate.com`) را برای ایرانیان ذکر می‌کنند؛ همچنین بسیاری از رقبا **هشدار حیاتی ۲۰۲۶** درباره مسدودی/برگشت واریز مستقیم تتر از صرافی‌های ایرانی را برجسته نمی‌کنند. |
| **دسترسی و نت‌ملی** — `آدرس جدید و ورود به آلپاری با نت‌ملی` | [IranRebate](https://iranrebate.com/broker/alpari/signup-trade-with-national-internet/)، [IranBroker](https://iranbroker.net/news/easy-access-to-alpari-no-filters/)، [ParsiForex](https://parsiforex.com/alpari-official-website/)، [Soodup](https://soodup.com/broker/alpari/alpari-training/disconnected-alpari) | راهنمای آدرس‌های جایگزین، فهرست سرورهای Asia در MT4/MT5 و دکمه‌های CTA | رقبا دامنه‌های آینه‌ای را بدون روش راستی‌آزمایی و بدون هشدار ضد فیشینگ منتشر می‌کنند؛ کاربران برای تشخیص دامنه جعلی، بررسی نام `Parlance Trading Ltd` در فوتر و سرورهای دقیق MT4/MT5 سردرگم هستند. |
| **کش‌بک و ریبیت** — `کش‌بک و ریبیت آلپاری` | [IranRebate](https://iranrebate.com/cashback/alpari/)، [SafeBroker](https://safebroker.org/blog/alpari-rebate)، [Soodup](https://soodup.com/services/cashback)، [TradingFinder](https://tradingfinder.net/brokers/alpari/rebate/)، [ParsiForex](https://parsiforex.com/alpari-rebate/) | وعده‌های تبلیغاتی «تا ۸۵٪ ریبیت» یا ثبت فرم تلگرام IB | رقبا بین **ریبیت IB** و **برنامه وفاداری مستقیم `Alpari Rewards`** خلط می‌کنند (`safebroker` حتی نام منقضی `ALP` را به‌جای ساختار جدید بر پایه ارزش دلاری نوامبر ۲۰۲۶ آورده است) و هیچ ماشین‌حساب شفاف و بی‌طرفانه‌ای برای تخمین بازپرداخت وجود ندارد. |
| **مقایسه‌ها** — `مقایسه آلپاری و آمارکتس` | [IranBroker](https://iranbroker.net/alpari-vs-amarkets/)، [KodamBroker](https://kodambroker.com/blog/comparison-of-alpari-and-amarkts/)، [KhaneSarmaye](https://khanesarmaye.com/alpari-and-amarkets-broker-comparison/)، [Soodup](https://soodup.com/education/amarkets-vs-alpari)، [ParsiForex](https://parsiforex.com/comparison-forex-brokers/) | جداول مقایسه‌ای ۱۲ فاکتوری، امتیازدهی جانبدارانه به نفع بروکری که کمیسیون IB بیشتری می‌دهد | در مقایسه آلپاری و آمارکتس، نکته واقعی **تداوم عضویت آمارکتس در Financial Commission در برابر خروج آلپاری در ۲۰۲۴** اغلب سانسور یا برعکس نوشته می‌شود (`parsiforex.com` تا ۲۵ آذر ۱۴۰۵ همچنان آلپاری را عضو کمیسیون مالی معرفی کرده است!). |
| **دوئل حساب‌ها** — `استاندارد و ECN` / `ECN و Pro ECN` | [FXMaxi](https://fxmaxi.com/alpari-ecn-standard-compare/)، [Bourse90](https://bourse90.com/ecn-std-alpari/)، [AlpariForex FA Help](https://alpariforex.org/fa/help/trading-accounts/account-types-and-conditions/what-is-the-difference-between-standard-ecn-and-pro-ecn-accounts/)، [SafeBroker](https://safebroker.org/blog/alpari-pro-ecn)، [ParsiForex](https://parsiforex.com/alpari-account-types/) | مقایسه متنی بدون فرمول سربه‌سر (به‌جز `parsiforex` که قاعده ۰.۵ پیپ را آورده) | اکثر رقبا به اشتباه می‌گویند حساب `ECN` کمیسیون دارد (`safebroker` رقم غلط `$1.5` را ذکر کرده) و نقطه سربه‌سر واقعی بین اسپرد خام و کمیسیون `$5` رفت‌وبرگشت `Pro ECN` (۰.۵ پیپ در EURUSD) را محاسبه نمی‌کنند. |
| **حساب کم‌سرمایه** — `میکرو` / `نانو` | [AlpariForexFA Micro](https://alpariforexfa.org/fa/trading-accounts/micro/)، [IranBroker Return](https://iranbroker.net/news/micro-account-return-alpari-new-features/)، [Brokerino Nano](https://brokerino.net/alpari-nano-account/)، [Soodup Nano](https://soodup.com/broker/alpari/accounts-terms/nano-account) | اخبار قدیمی حذف نانو (فوریه ۲۰۲۴) در برابر صفحات بازگشت میکرو (اوت ۲۰۲۵) | تشتت شدید: نیمی از رقبای صفحه اول هنوز یا `Nano` را فعال نشان می‌دهند (`parsiforex` در جدول جامع) یا مدعی‌اند آلپاری هیچ حساب سنتی ندارد (`iranbroker.net/alpari-accounts/`). جداسازی شفاف `Micro` فعال از `Nano` متوقف‌شده یک پیروزی قطعی SERP است. |
| **ابزارها** — `ماشین‌حساب اسپرد / پیپ / کش‌بک` | [IranBroker Calc](https://iranbroker.net/calculator/)، [FXNX](https://fxnx.com/fa/tools/spread-cost-calculator-forex-broker-comparison)، [Cheragh](https://cheragh.com/forex-calculator)، [IranRebate Leverage](https://iranrebate.com/forex-calculator/leverage/)، [FXMaxi](https://fxmaxi.com/alpari-calculator/) | ماشین‌حساب‌های عمومی چندبروکری با UI سنگین وردپرسی یا صفحات متنی بدون ویجت واقعی (`fxmaxi`) | **خلأ مطلق ابزار اختصاصی آلپاری:** در صفحه اول گوگل، هیچ ماشین‌حساب سبک و سریع (`CLS = 0`) که فرمول دقیق کمیسیون‌های متغیر `Pro ECN` آلپاری (فارکس هر لات در هر طرف، فلزات/شاخص‌ها بر پایه میلیون دلار ارزش اسمی، و مقایسه مستقیم هزینه کل با `Standard`/`ECN`) را محاسبه کند، وجود ندارد. |
| **پشتیبانی و کابین** — `پشتیبانی` / `کابین` / `متاتریدر` | [Telegram Official](https://t.me/s/alparipersiansupport)، [ParsiForex Login](https://parsiforex.com/alpari-personal-client-area/)، [IranBroker MT](https://iranbroker.net/connecting-alpari-account-to-metatrader/)، [KhaneSarmaye MT4](https://khanesarmaye.com/metatrader-4-on-alpari-broker/)، [Soodup Support](https://soodup.com/broker/alpari/support) | صفحات رسمی، کانال تلگرام و رپورتاژهای معرفی IB | رقبای IB لینک پشتیبانی خودشان را به‌عنوان «پشتیبانی آلپاری» تبلیغ می‌کنند (`soodup`، `iranalpari`). تفکیک شفاف کانال رسمی از پشتیبانی IBها و راهنمای سرورهای جدید کابین یک شکاف اعتماد حیاتی است. |

---

## ۳. اعتبارسنجی قصد جست‌وجو، ممیزی هم‌نوع‌خواری و اصلاحات نقشه ۴۲ مسیر

### الف) تایید معماری ضد هم‌نوع‌خواری (۸ جفت پرریسک)
بررسی SERP زنده تایید می‌کند تفکیک ۴۲ مسیر در `docs/keyword-map.md` دقیقاً منطبق بر رفتار گوگل فارسی است:
1. چرخه ۴‌تایی `ثبت‌نام` / `احراز هویت` / `ورود به کابین` / `نت‌ملی`: در گوگل فارسی صفحات متمایز رتبه می‌گیرند و ادغام آن‌ها باعث کاهش نرخ کلیک و تداخل نیت می‌شود.
2. ادغام «کلاهبرداری آلپاری» با `/guides/alpari-regulation-credibility`: سرچ «اعتبار و رگوله آلپاری» دقیقاً همان نتایجی (`iranbroker`، `chortkee`، `nazarkade`) را بالا می‌آورد که به سؤال «آیا آلپاری کلاهبرداری است؟» پاسخ می‌دهند.
3. جداسازی `/guides/alpari-micro-account` از `/guides/alpari-nano-account`: سرچ «حساب نانو آلپاری» مملو از صفحات اطلاعیه حذف و جایگزین است، در حالی که سرچ «حساب میکرو آلپاری» صفحه مستقیم حساب سنتی فعال را هدف می‌گیرد.
4. حفظ `/comparisons/alpari-vs-roboforex` به‌عنوان صفحه **جایگزین روبوفارکس** در موج ۳: با توجه به خروج روبوفارکس از ایران در سال ۱۴۰۱، این صفحه با سختی کم برای جذب تریدرهای مهاجر یا جست‌وجوهای قدیمی «روبوفارکس یا آلپاری» ارزشمند است، به شرط تصریح صادقانه به توقف سرویس‌دهی روبوفارکس.

### ب) ۶ اصلاح غیرمخرب `secondaryKeywords` در `src/data/keyword-map.json`
بر اساس عبارت‌های واقعی دیده‌شده در نتایج جست‌وجوی گوگل فارسی (بدون هیچ تداخلی با `primaryKeyword` مسیرهای دیگر در Gate 2):
1. `/guides/alpari-gold-xauusd-spread` ← افزودن `"بهترین حساب آلپاری برای اسکالپ طلا"`
2. `/guides/alpari-usdt-deposit` ← افزودن `"واریز ارز دیجیتال به آلپاری"`
3. `/guides/alpari-net-melli-access` ← افزودن `"آلپاری بدون فیلتر"`
4. `/guides/alpari-cabinet-login` ← افزودن `"تغییر رمز آلپاری"`
5. `/guides/alpari-rewards-bonus` ← افزودن `"بونوس واریز آلپاری"`
6. `/guides/alpari-swap-free-account` ← افزودن `"مدت معافیت سواپ‌فری آلپاری"`

### پ) ۱۲ کاندیدای جدید کشف‌شده در SERP (ثبت‌شده در `keyword-research.json` برای فاز ۳)
این کوئری‌ها خارج از ۴۲ مسیر هسته‌ای تقاضای واقعی و تکراری در SERP دارند (اما پیش از ثبت نهایی در نقشه، برخی نیازمند رفع `TODO_VERIFY` هستند):
- **ابزار و پلتفرم‌ها:** `/guides/alpari-mobile-app` («اپلیکیشن آلپاری»)، `/guides/alpari-tradingview` («اتصال آلپاری به تریدینگ ویو» — تمرکز بر وضعیت واقعی محدودیت اتصال مستقیم)
- **عملیاتی و نمادها:** `/guides/alpari-trading-hours` («ساعت کاری بروکر آلپاری»)، `/guides/alpari-indices-us30-nas100` («نماد داوجونز و نزدک در آلپاری»)، `/guides/alpari-delete-account` («حذف حساب آلپاری»)
- **اکوسیستم مشروط به راستی‌آزمایی (`TODO_VERIFY`):** `/guides/alpari-pamm-status` («حساب پم آلپاری» — فقط جنبه فنی و ریسک)، `/guides/alpari-prop-voltfunded` («پراپ آلپاری ولت فاندد» — مشروط به بررسی حقوقی و دسترسی ایرانیان)
- **مقایسه‌های رقبای ۲۰۲۵–۲۰۲۶:** `/comparisons/alpari-vs-wm-markets` (آلپاری و دبلیو ام مارکتس / ویندزور)، `/comparisons/alpari-vs-errante` (آلپاری و ارانته)، `/comparisons/alpari-vs-xchief` (آلپاری و ایکس چیف)، `/comparisons/alpari-vs-trendo` (آلپاری و ترندو)، `/comparisons/alpari-vs-opofinance` (آلپاری و اوپوفایننس)

### ت) موضوعات ردشده (Out-of-Scope Rejections طبق `docs/project-overview.md`)
عبارت‌های پرتکرار زیر در SERP فارسی عمداً **رد** و از هدف‌گذاری حذف شدند:
- آموزش خرید و فروش تتر در صرافی‌های ایرانی (`واریز از نوبیتکس/والکس به آلپاری`) — ممنوعیت مطلق آموزش صرافی‌های رمزارزی ایرانی.
- کوئری عمومی `بهترین بروکر فارکس برای ایرانیان` — خارج از تمرکز آلپاری‌محور `/comparisons`.
- کانال‌های سیگنال‌دهی، مدیریت حساب یا سود تضمینی PAMM.
- مقالات عمومی فقهی/شرعی درباره حلال یا حرام بودن فارکس.

---

## ۴. ۸ تناقض عددی و حقوقی کشف‌شده برای ارجاع به `fact-verify-alpari-core`

مقایسه رقبای صفحه اول نشان داد که در داده‌های منتشرشده فارسی ۸ تناقض جدی وجود دارد که پیش از انتشار مقالات موج ۱ باید **منحصراً از منابع Tier 1–3 رسمی آلپاری** در پکت `fact-verify-alpari-core` تعیین تکلیف شوند (در این پکت هیچ عددی به `src/data/alpari.json` تزریق نمی‌شود):
1. **حداکثر لوریج:** برخی منابع `1:1000` (Standard) و `1:3000` (ECN/Pro ECN) را نوشته‌اند، در حالی که `iranbroker.net` برای Standard و ECN عدد `1:5000` درج کرده است.
2. **اسپرد پایه حساب‌ها:** تضاد بین جدول مقایسه رسمی (`Micro 1.2`، `Standard 1.2`، `ECN 0.8`)، کارت معرفی (`Micro 1.5`، `Standard 0.3`، `ECN 0.1`) و مشخصات قرارداد (`Contract Specifications`).
3. **کارمزد عدم فعالیت (Inactivity Fee):** `iranalpari.com` و `iranrebate.com` مبلغ ماهانه ۱۰ دلار پس از ۳ ماه را گزارش داده‌اند، اما `soodup.com` عبارت «ندارد» را درج کرده است (تایید از `Client Agreement` الزامی است).
4. **انقضای حساب دمو:** `iranrebate.com` محدودیت ۱۴ روز عدم استفاده را ذکر کرده اما `khanesarmaye.com` آن را نامحدود نوشته است.
5. **جزئیات حساب اسلامی (Swap-Free):** مدت معافیت عادی در برابر سطح Gold (`3` در برابر `30` شب برای طلا و جفت‌ارزهای اصلی) و واحد دقیق کارمزد روزانه پس از دوره معافیت.
6. **وضعیت PAMM:** `iranbroker.net` آن را «غیرفعال» معرفی کرده ولی `khanesarmaye.com`، `parsiforex.com` و `tradersho.com` راهنمای فعال بودن آن را منتشر کرده‌اند.
7. **دامنه‌ها و تلگرام رسمی:** تایید مستقیم `alpariforexfa.org`، `alpariforex.org`، `trade.alpariforexfa.org` و آیدی تلگرام `@alparipersiansupport` از لینک‌های داخل `alpari.com`.
8. **ارتباط حقوقی پراپ `VoltFunded`:** بررسی ارتباط رسمی و وضعیت مجاز بودن کاربران ساکن ایران پیش از تصمیم برای انتقال به فاز ۳.

---

## ۵. جدول امتیازدهی اولویت و چینش موج‌های ۱ تا ۳ (۳۷ مسیر برنامه‌ریزی‌شده)

> **توجه:** ۵ مسیر هاب و اعتماد (`/`، `/about`، `/editorial-policy`، `/affiliate-disclosure`، `/contact`) در وضعیت `live` هستند و پایه اعتماد سایت را تشکیل می‌دهند.

| موج | مسیر (`route`) | کلمه کلیدی اصلی | سختی SERP | `CV` | `SD` | `IG` | `CC` | `VBR` | امتیاز (`priorityScore`) |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Wave 1** | `/guides/alpari-accounts` | انواع حساب آلپاری | High | 5 | 5 | 5 | 5 | 2 | **312.50** |
| **Wave 1** | `/guides/alpari-regulation-credibility` | اعتبار و رگوله آلپاری | High | 5 | 5 | 5 | 5 | 2 | **312.50** |
| **Wave 1** | `/guides/alpari-gold-xauusd-spread` | اسپرد طلا در آلپاری | Medium | 5 | 5 | 5 | 4 | 2 | **250.00** |
| **Wave 1** | `/tools/spread-commission-calculator` | ماشین‌حساب اسپرد و کمیسیون آلپاری | Medium | 5 | 4 | 5 | 5 | 2 | **250.00** |
| **Wave 1** | `/guides/alpari-spreads-commissions` | اسپرد و کمیسیون آلپاری | High | 5 | 5 | 5 | 5 | 3 | **208.33** |
| **Wave 1** | `/guides/alpari-deposit-withdrawal` | واریز و برداشت آلپاری | High | 5 | 5 | 4 | 5 | 3 | **166.67** |
| **Wave 1** | `/guides/alpari-registration` | ثبت‌نام در آلپاری | Very High | 5 | 5 | 4 | 4 | 3 | **133.33** |
| **Wave 1** | `/guides/alpari-net-melli-access` | آدرس جدید و ورود به آلپاری با نت‌ملی | Medium | 4 | 5 | 5 | 4 | 3 | **133.33** |
| **Wave 1** | `/comparisons/standard-vs-ecn` | مقایسه حساب استاندارد و ECN آلپاری | Medium | 5 | 4 | 5 | 4 | 3 | **133.33** |
| **Wave 2** | `/tools/account-selector` | ابزار انتخاب بهترین حساب آلپاری | Low | 5 | 3 | 5 | 5 | 3 | **125.00** |
| **Wave 2** | `/comparisons/ecn-vs-pro-ecn` | تفاوت حساب ECN و Pro ECN آلپاری | Medium | 5 | 4 | 4 | 4 | 3 | **106.67** |
| **Wave 2** | `/guides/alpari-micro-account` | حساب میکرو آلپاری | Medium | 4 | 4 | 5 | 4 | 3 | **106.67** |
| **Wave 2** | `/guides/alpari-pro-ecn-account` | حساب Pro ECN آلپاری | Medium | 5 | 4 | 4 | 4 | 3 | **106.67** |
| **Wave 2** | `/guides/alpari-ecn-account` | حساب ECN آلپاری | Medium | 5 | 4 | 4 | 4 | 3 | **106.67** |
| **Wave 2** | `/guides/alpari-standard-account` | حساب استاندارد آلپاری | Medium | 4 | 4 | 4 | 4 | 3 | **85.33** |
| **Wave 2** | `/guides/alpari-nano-account` | حساب نانو آلپاری | Low | 3 | 4 | 5 | 4 | 3 | **80.00** |
| **Wave 2** | `/guides/alpari-usdt-deposit` | شارژ حساب آلپاری با تتر | Medium | 5 | 4 | 4 | 3 | 3 | **80.00** |
| **Wave 2** | `/guides/alpari-topchange-rial` | واریز و برداشت ریالی آلپاری | Medium | 5 | 4 | 4 | 3 | 3 | **80.00** |
| **Wave 2** | `/guides/alpari-kyc-verification` | احراز هویت آلپاری | Medium | 4 | 4 | 4 | 3 | 3 | **64.00** |
| **Wave 2** | `/guides/alpari-metatrader-setup` | اتصال آلپاری به متاتریدر | Medium | 4 | 5 | 4 | 3 | 4 | **60.00** |
| **Wave 2** | `/guides/alpari-cashback-rebate` | کش‌بک و ریبیت آلپاری | High | 5 | 4 | 4 | 3 | 4 | **60.00** |
| **Wave 2** | `/comparisons/alpari-vs-amarkets` | مقایسه آلپاری و آمارکتس | High | 5 | 4 | 4 | 3 | 4 | **60.00** |
| **Wave 3** | `/guides/alpari-swap-free-account` | حساب اسلامی آلپاری | Medium | 4 | 4 | 4 | 3 | 4 | **48.00** |
| **Wave 3** | `/guides/alpari-rewards-bonus` | برنامه وفاداری Alpari Rewards | Medium | 4 | 4 | 4 | 3 | 4 | **48.00** |
| **Wave 3** | `/tools/cashback-estimator` | محاسبه‌گر کش‌بک آلپاری | Low | 4 | 3 | 4 | 4 | 4 | **48.00** |
| **Wave 3** | `/comparisons/alpari-vs-litefinance` | مقایسه آلپاری و لایت فایننس | High | 4 | 4 | 4 | 3 | 4 | **48.00** |
| **Wave 3** | `/guides/alpari-cabinet-login` | ورود به کابین شخصی آلپاری | Medium | 3 | 5 | 3 | 3 | 3 | **45.00** |
| **Wave 3** | `/guides/alpari-leverage-stop-out` | لوریج آلپاری | Medium | 3 | 4 | 4 | 3 | 4 | **36.00** |
| **Wave 3** | `/guides/alpari-referral-code` | کد معرف آلپاری | Medium | 4 | 3 | 4 | 3 | 4 | **36.00** |
| **Wave 3** | `/tools/pip-margin-calculator` | ماشین‌حساب پیپ و مارجین آلپاری | High | 3 | 4 | 4 | 3 | 4 | **36.00** |
| **Wave 3** | `/guides/alpari-persian-support` | پشتیبانی فارسی آلپاری | Medium | 3 | 4 | 3 | 3 | 3 | **36.00** |
| **Wave 3** | `/guides/alpari-demo-account` | حساب دمو آلپاری | High | 3 | 4 | 3 | 3 | 4 | **27.00** |
| **Wave 3** | `/guides/alpari-swap-overnight-fees` | سواپ آلپاری | Medium | 3 | 3 | 3 | 3 | 3 | **27.00** |
| **Wave 3** | `/comparisons/alpari-vs-roboforex` | مقایسه آلپاری و روبوفارکس | Low | 3 | 2 | 4 | 3 | 3 | **24.00** |
| **Wave 3** | `/guides` | راهنمای بروکر آلپاری | Medium | 3 | 3 | 2 | 4 | 3 | **24.00** |
| **Wave 3** | `/comparisons` | مقایسه بروکر آلپاری با سایر بروکرها | Medium | 4 | 3 | 2 | 4 | 4 | **24.00** |
| **Wave 3** | `/tools` | ابزارها و ماشین‌حساب‌های آلپاری | Medium | 4 | 2 | 3 | 4 | 4 | **24.00** |

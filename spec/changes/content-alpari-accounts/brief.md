# بریف و اسپک سئو — `content-alpari-accounts` (new-article)

- **مسیر هدف:** `/guides/alpari-accounts`
- **Title پیشنهادی (<= ۶۰ کاراکتر):** `انواع حساب آلپاری: مقایسه ۵ حساب فعال و راهنمای انتخاب` (۵۴ کاراکتر)
- **H1 پیشنهادی:** `انواع حساب آلپاری: مقایسه ۵ حساب فعال و راهنمای انتخاب`
- **Meta Description (۱۲۰ تا ۱۵۵ کاراکتر):** `مقایسه انواع حساب آلپاری (Micro، Standard، ECN و Pro ECN) بر پایه اسناد رسمی؛ حداقل واریز، اسپرد، کمیسیون، لوریج، وضعیت توقف Nano و تناقض‌های سایت.` (۱۴۸ کاراکتر)
- **کلمه کلیدی اصلی:** `انواع حساب آلپاری`
- **کلمات کلیدی فرعی:** `حساب‌های معاملاتی آلپاری`، `بهترین حساب آلپاری`، `جدول مقایسه حساب‌های آلپاری`
- **مرز ضد هم‌نوع‌خواری (`cannibalizationBoundary`):** `نمای جامع، جدول مقایسه کل حساب‌ها و چارچوب انتخاب اولیه از alpari.json؛ دوئل‌های دوتایی در /comparisons/standard-vs-ecn و /comparisons/ecn-vs-pro-ecn، کالبدشکافی هر حساب در راهنمای اختصاصی آن و فیلتر تعاملی در /tools/account-selector.`

## Information Gain

این صفحه منحصراً بر پایه مدل **`official-sources-only`** (`liveAccountTesting: false`) و فایل مرجع `src/data/alpari.json` (آخرین راستی‌آزمایی: `2026-12-22`) تدوین می‌شود و ۵ مزیت اطلاعاتی واقعی ارائه می‌دهد که در ۵ رقیب برتر گوگل فارسی وجود ندارد یا نادرست ثبت شده است:

1. **جدول و نمودار داده‌محور متصل به SSOT با تفکیک ۵ حساب فعال از ۱ حساب متوقف‌شده:** جداسازی شفاف `Micro MT4` فعال (`$30`، سنتی، `1:500`) از `Nano MT4` متوقف‌شده، و اصلاح ارقام منقضی رقبا (`Standard` با حداقل واریز `$100` و لوریج `1:5000`؛ `ECN` فقط روی `MT4` با `$300` و بدون کمیسیون حتی در رمزارز).
2. **مقایسه شفاف اسپرد تیتر بازاریابی در برابر `Contract Specifications` زنده + فرمول هزینه کل `EURUSD`:** نمایش عددی شکاف بین اسپردهای تبلیغاتی (`1.2` / `0.8` پیپ) و مقادیر ثبت‌شده در `Contract Specifications` (`16.5` پوینت در Standard، `8.54` پوینت در ECN، `1` پوینت + `$5` کمیسیون رفت‌وبرگشت در Pro ECN MT5)، همراه با یادداشت صریح مرز متغیرهای بازار (عدم احتساب اسلیپیج و واید شدن اسپرد خبری).
3. **حسابرسی ۵ تناقض رسمی بین صفحات فارسی، انگلیسی و Help Centre آلپاری:** افشای مستند خطای کارت `/micro/` (`80%/50%` در برابر `50%/20%`)، خطای نمایش `MT5` و «از `0.1` پیپ» در صفحه `/ecn/`، تناقض ستون `Swap free days` حساب `Micro` در `Contract Specifications` در برابر FAQ رسمی، تفاوت زمان کسر کمیسیون `Pro ECN` در `MT4` در برابر `MT5` و تناقض مقالات قدیمی راهنمای انگلیسی.
4. **افشای محدودیت‌های پنهان در انتخاب حساب:** جهش کال‌مارجین/استاپ‌اوت در `Pro ECN` (`80%/50%` در برابر `50%/20%`)، محدودیت واقعی Swap-Free (`3` روز عادی / `30` روز Enhanced و عدم شمول `Micro`)، سقف لوریج موقت `DMR` در اخبار و پایان هفته، استثنا شدن `Micro` از `Alpari Rewards` و بونوس `ALPARI500`، نبود دمو برای `Micro`، سقف ۱۰ حساب لایو/دمو با حذف ۱۴ روزه دمو، کارمزد عدم فعالیت (`$10/ماه` پس از ۳ ماه) و تضمین‌نشدن `NBP`.
5. **شفافیت حقوقی بدون هم‌نوع‌خواری:** اشاره کوتاه به نهاد طرف قرارداد (`Parlance Trading Ltd`، مجوز آفشور MISA `T2023236`) و لغو عضویت `Financial Commission` (`2024-01-27`) پیش از افتتاح حساب.

## ساختار پیشنهادی (`H2` / `H3`) و دلتای تغییر

- **پاسخ کوتاه و مستقیم (Answer-First):** جمع‌بندی ۳ جمله‌ای از ۵ حساب فعال آلپاری، توقف `Nano MT4`، و چارچوب انتخاب سریع بر اساس بودجه و سبک معامله.
- **`H2` ۱: جدول جامع مقایسه انواع حساب آلپاری (منبع واحد داده):** رندر کامپوننت `<AlpariAccountsMatrix />` + `<AlpariAccountsTiersChart />` (متصل به `alpari.json`).
- **`H2` ۲: آشنایی دقیق با هر حساب معاملاتی آلپاری (مزایا، محدودیت‌ها و کاربرد):**
  - `H3`: حساب `Micro MT4` (جایگزین سنتی فعال پس از توقف `Nano MT4`)
  - `H3`: حساب‌های `Standard MT4` و `Standard MT5`
  - `H3`: حساب `ECN MT4` (فقط متاتریدر ۴، بدون کمیسیون)
  - `H3`: حساب `Pro ECN` در `MT4` و `MT5` (اسپرد خام + کمیسیون تفکیکی)
  - `H3`: وضعیت حساب متوقف‌شده `Nano MT4`
- **`H2` ۳: هزینه واقعی معامله: اسپرد اعلامی در برابر `Contract Specifications` و کمیسیون:** جدول محاسباتی شفاف از `alpari.json` برای `EURUSD` و ارقام رسمی `XAUUSD` و `BITCOIN` + تفکیک ساختار کمیسیون `Pro ECN` در `MT4` و `MT5`.
- **`H2` ۴: محدودیت‌های کلیدی پیش از انتخاب حساب (لوریج DMR، سواپ‌فری، پاداش و ریسک‌ها):**
  - `H3`: لوریج شناور، استاپ‌اوت و مقررات `DMR`
  - `H3`: شرایط واقعی حساب اسلامی (`Swap-Free`) و استثنای `Micro`
  - `H3`: شمول `Alpari Rewards`، بونوس `ALPARI500` و محدودیت حساب‌های لایو/دمو
  - `H3`: کارمزدهای غیرمعاملاتی، نبود تضمین `NBP` و وضعیت حقوقی
- **`H2` ۵: حسابرسی تناقض‌های موجود در صفحات رسمی فارسی و انگلیسی آلپاری:** فهرست کوتاه ۵ تناقض رسمی مستندشده در `alpari.json`.
- **`H2` ۶: چارچوب عملی انتخاب بهترین حساب آلپاری بر اساس سرمایه و سبک معامله:** ماتریس تصمیم‌گیری بدون ادعای مشاوره مالی + CTAهای استاندارد `<AffiliateLink />`.
- **بخش FAQ (خودکار از فرانت‌متر `faqs` توسط `ArticleLayout.astro`):** ۶ پرسش و پاسخ دقیق و غیرتکراری هم‌تراز با `FAQPage` JSON-LD.

### فیلدهای مصرفی از `src/data/alpari.json`
`meta.lastVerified`، `accounts[]` (تمامی فیلدهای ۶ حساب شامل `minDepositUsd`، `spreadFrom`، `commission`، `commissionBreakdown`، `maxLeverage`، `marginCall`، `stopOut`، `platforms`، `islamicAvailable`، `rewardsEligible`، `swapFreeAllowance`، `contractSpecSamples`، `discrepancyNotesFa`)، `operations.leverageDmr`، `operations.servers`، `fundingAndWithdrawals.nonTradingFees`، `offersAndRewards.welcomeBonus`، `offersAndRewards.alpariRewards`، `tradingLimitsAndProtections`، `regulation.operatingEntity`، `regulation.licenseNumber`، `regulation.financialCommission`، `sources`.

## Asset Manifest

1. **`src/components/AlpariAccountsMatrix.astro` (کامپوننت Astro صفر-جاوااسکریپت متصل به `src/data/alpari.json`):**
   - جدول جامع مقایسه ۶ حساب آلپاری با کلاس‌های رسمی `DESIGN.md` (`.table-scroll`، `.data-table`، `.num-tabular`، `.ltr-isolate`، `.row-discontinued` با کنتراست کامل AAA و برچسب‌های وضعیت WCAG AA/AAA) و جدول دوم مقایسه نمونه‌های `Contract Specifications` (`EURUSD`، `XAUUSD`، `BITCOIN`) به‌همراه محاسبه شفاف هزینه رفت‌وبرگشت ۱ لات `EURUSD`.
   - بودجه جاوااسکریپت: **`0 KB`**، ۱۰۰٪ CSS منطقی RTL (`ms-*`/`me-*`/`ps-*`/`pe-*`/`border-s-*`/`text-start`).
2. **`src/components/AlpariAccountsTiersChart.astro` (طیف بصری رده‌بندی حساب‌ها با نوارهای SVG داده‌محور متصل به `src/data/alpari.json`):**
   - قالب `<figure>` واکنش‌گرا با متن بومی RTL (خوانا در موبایل و دسکتاپ با فونت `Samim`) همراه با نوارهای تناسبی SVG درون‌خطی (`viewBox="0 0 200 10"` برای حداقل واریز و `viewBox="0 0 120 8"` برای آستانه استاپ‌اوت با ابعاد ثابت `width`/`height` و `aria-hidden="true"`) برای نمایش جهش ریسک استاپ‌اوت (`20%` در برابر `50%`) و نشان توقف `Nano MT4`.
   - ویژگی‌های فنی: `CLS = 0`، کنتراست WCAG AA/AAA (رنگ پس‌زمینه ریل `rgba(2, 9, 29, 0.1)` روی `#FFFFFF`)، صفر اسکرین‌شات جعلی، صفر جاوااسکریپت.

## Internal Link Delta

### لینک‌های خروجی از این صفحه (فقط مسیرهای زنده فعلی + CTAهای `/go/*`)
- `/` — «نمای کلی و داده‌های راستی‌آزمایی‌شده بروکر آلپاری» (بازگشت به هاب اصلی)
- `/guides` — «فهرست راهنماهای تخصصی آلپاری» (پیلار بخش راهنماها)
- `/comparisons` — «بخش مقایسه‌های تخصصی آلپاری» (هاب مقایسه‌ها)
- `/editorial-policy` — «خط‌مشی تحریریه و مدل راستی‌آزمایی مستندات رسمی»
- `/affiliate-disclosure` — «شفافیت مالی و نحوه عملکرد لینک‌های همکاری در فروش»
- `/contact#report-error` — «گزارش مغایرت یا تغییر جدید در شرایط حساب‌ها»
- `<AffiliateLink slug="signup" placement="guide-alpari-accounts-hero" />`
- `<AffiliateLink slug="standard" placement="guide-alpari-accounts-standard" />`
- `<AffiliateLink slug="ecn" placement="guide-alpari-accounts-ecn" />`
- `<AffiliateLink slug="pro-ecn" placement="guide-alpari-accounts-pro-ecn" />`
- `<AffiliateLink slug="signup" placement="guide-alpari-accounts-bottom" />`

### لینک‌های معوق (`pendingLinks` — تا زمان انتشار صفحات برنامه‌ریزی‌شده، در MDX درج نمی‌شوند)
- `/guides/alpari-micro-account` (انکرتکست پیشنهادی: «راهنمای کامل حساب میکرو آلپاری»)
- `/guides/alpari-standard-account` (انکرتکست پیشنهادی: «بررسی تخصصی حساب استاندارد MT4 و MT5 آلپاری»)
- `/guides/alpari-ecn-account` (انکرتکست پیشنهادی: «جزئیات کامل حساب ECN آلپاری»)
- `/guides/alpari-pro-ecn-account` (انکرتکست پیشنهادی: «راهنمای کامل حساب Pro ECN و جدول کمیسیون‌ها»)
- `/guides/alpari-nano-account` (انکرتکست پیشنهادی: «جزئیات توقف حساب نانو آلپاری و جایگزین‌ها»)
- `/guides/alpari-swap-free-account` (انکرتکست پیشنهادی: «شرایط فعال‌سازی و هزینه روزانه حساب اسلامی آلپاری»)
- `/guides/alpari-leverage-stop-out` (انکرتکست پیشنهادی: «راهنمای لوریج شناور، DMR و استاپ‌اوت آلپاری»)
- `/guides/alpari-demo-account` (انکرتکست پیشنهادی: «آموزش افتتاح و قوانین انقضای حساب دمو آلپاری»)
- `/guides/alpari-spreads-commissions` (انکرتکست پیشنهادی: «مقایسه جامع اسپرد و کمیسیون آلپاری»)
- `/guides/alpari-deposit-withdrawal` (انکرتکست پیشنهادی: «راهنمای واریز و برداشت و حداقل شارژ آلپاری»)
- `/guides/alpari-regulation-credibility` (انکرتکست پیشنهادی: «بررسی کامل اعتبار، رگوله MISA و وضعیت حقوقی آلپاری»)
- `/guides/alpari-rewards-bonus` (انکرتکست پیشنهادی: «جزئیات برنامه وفاداری Alpari Rewards و بونوس ALPARI500»)
- `/comparisons/standard-vs-ecn` (انکرتکست پیشنهادی: «مقایسه دوئل حساب استاندارد و ECN آلپاری»)
- `/comparisons/ecn-vs-pro-ecn` (انکرتکست پیشنهادی: «تفاوت عددی حساب ECN و Pro ECN آلپاری»)
- `/tools/account-selector` (انکرتکست پیشنهادی: «ابزار انتخاب بهترین حساب آلپاری»)
- `/tools/spread-commission-calculator` (انکرتکست پیشنهادی: «ماشین‌حساب اسپرد و کمیسیون آلپاری»)

### لینک‌های برگشتی (Retroactive Inbound Links)
در وضعیت فعلی `greenfield` (۰ مقاله منتشرشده دیگر)، لینک برگشتی از `/` (بخش خلاصه حساب‌های آلپاری) و `/guides` (دایرکتوری راهنماها) توسط مسیرهای زیرساختی سایت تأمین می‌شود؛ پس از انتشار مقالات اسپوک کلاستر `accounts` و `comparisons` در موج‌های ۱ و ۲، تمامی صفحات زیرمجموعه باید لینک روبه‌بالا (Upward Pillar Link) به `/guides/alpari-accounts` ثبت کنند (همگام‌سازی نهایی در `spec/truth/link-graph.json` هنگام آرشیو انجام خواهد شد).

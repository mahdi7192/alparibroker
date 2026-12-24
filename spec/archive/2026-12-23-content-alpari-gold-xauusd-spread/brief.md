# بریف و اسپک سئو — `content-alpari-gold-xauusd-spread` (new-article)

- **مسیر هدف:** `/guides/alpari-gold-xauusd-spread`
- **Archetype:** `decision-landing` (`DecisionLandingLayout.astro` با کارت خلاصه اسپرد طلا در `hero-aside`)
- **Title پیشنهادی (<= ۶۰ کاراکتر):** اسپرد طلا در آلپاری (XAUUSD): بهترین حساب برای ترید طلا
- **H1 پیشنهادی:** اسپرد طلا در آلپاری (XAUUSD): بهترین حساب برای ترید طلا
- **Meta Description (۱۲۰ تا ۱۵۵ کاراکتر):** مقایسه اسپرد و کمیسیون طلا (XAUUSD) در حساب‌های Standard، ECN، Pro ECN و Micro آلپاری، قوانین سواپ‌فری، سقف لوریج DMR و هزینه هر لات.

## Information Gain
- افشای خطای پرتکرار رقبای فارسی (وارونه نوشتن کمیسیون ECN و Pro ECN، ارجاع به Nano متوقف‌شده و نوشتن ۷ روز معافیت سواپ‌فری).
- ارائه اعداد دقیق جدول زنده `Contract Specifications` برای طلا در هر ۴ رده حساب: `Standard MT4/MT5` (`35.9` پوینت، بدون کمیسیون)، `ECN MT4` (`31.9` پوینت، بدون کمیسیون)، `Pro ECN` (`9.08` پوینت + کمیسیون `$18` در میلیون ارزش اسمی)، و `Micro MT4` (`XAUUSD_m` با قرارداد `1` اونس و اسپرد ثبت‌نشده در جدول وب).
- ترجمه عملی فرمول `$18 per million notional` برای ۱ لات (`100` اونس) طلا در قیمت‌های مختلف اونس (`$2,500` تا `$3,500`) با **صداقت کامل درباره ابهام یک‌طرفه یا رفت‌وبرگشت در مستندات عمومی آلپاری** (نمایش هر دو سناریوی محاسباتی یک‌سمت و دو‌سمت و مقایسه با کف اسپرد `$31.90` در `ECN` و `$35.90` در `Standard`).
- پوشش عملی ریسک‌های حیاتی طلا در آلپاری: سقف لوریج `DMR` در ۱ ساعت پایانی هر روز (`1:200`) و ۳ ساعت پایانی جمعه (`1:100`)، دوره واقعی سواپ‌فری (`3` روز عادی و `30` روز از سطح `Gold` به بالا) و کارمزد روزانه `-60` پس از پایان معافیت.

## ساختار پیشنهادی (`H2` / `H3`) و دلتای تغییر
- **پاسخ مستقیم (Answer-First):** بهترین حساب طلا بر اساس سبک معامله (اسکالپ، روزانه، سرمایه کم).
- **H2:** مقایسه عددی اسپرد و کمیسیون طلا (XAUUSD) در ۴ حساب فعال — همراه با کامپوننت `GoldSpreadComparison.astro`.
- **H2:** فرمول واقعی کمیسیون طلا در Pro ECN چقدر تمام می‌شود؟ (مثال عددی و توضیح شفاف ابهام مستندات رسمی)
- **H2:** بهترین حساب آلپاری برای اسکالپ و ترید روزانه طلا کدام است؟ (کارت‌های تصمیم‌گیری «مناسب چه کسی است»)
- **H2:** قوانین لوریج پویا (DMR) و حساب اسلامی برای طلا در آلپاری
- **H2:** نکات اجرایی معامله طلا روی MT4 و MT5 (تفاوت نماد `XAUUSD`، `XAUUSD_i` و `XAUUSD_m` و سقف حجم کالاها)
- **فیلدهای `alpari.json`:** `accounts[].contractSpecSamples.XAUUSD`، `accounts[pro-ecn].commissionBreakdown.metalsCfds*`، `operations.leverageDmr`، `accounts[].swapFreeAllowance`، `tradingLimitsAndProtections.maxVolumeLimits`.

## Asset Manifest
- **Hero Aside KPI Card** (در `src/pages/guides/[id].astro`): مقایسه فوری `Pro ECN` (`9.08` پوینت)، `ECN` (`31.9` پوینت)، `Standard` (`35.9` پوینت) و `DMR` آخر هفته طلا (`1:100`).
- **کامپوننت داده‌محور بدون JS:** `src/components/GoldSpreadComparison.astro` — نوار مقایسه بصری + جدول کامل `XAUUSD` برای ۴ رده حساب متصل به `alpari.json` با مثال عددی کمیسیون Pro ECN (هر دو سناریو).
- صفر JS اضافه (`0 KB`).

## Internal Link Delta
### لینک‌های خروجی از این صفحه
- متنی به `/guides/alpari-spreads-commissions` («جدول کامل اسپرد و کمیسیون سایر جفت‌ارزها و بازارها»)
- متنی به `/guides/alpari-accounts` («راهنمای جامع انواع حساب آلپاری و حساب‌یاب سریع»)
- متنی به `/comparisons/standard-vs-ecn` («مقایسه مستقیم حساب استاندارد و ECN آلپاری»)
- متنی به `/guides/alpari-deposit-withdrawal` («حداقل واریز و روش‌های شارژ حساب آلپاری»)
- ثبت لینک آتی به `/tools/spread-commission-calculator` و `/guides/alpari-swap-free-account` در `pendingLinks`.

### لینک‌های برگشتی (Retroactive Inbound Links)
- افزودن لینک داخلی متنی از `/guides/alpari-spreads-commissions`، `/comparisons/standard-vs-ecn` و `/guides/alpari-accounts` به این صفحه.

# چک‌لیست اجرای `fact-verify-alpari-core`

- [x] استعلام مستقیم فهرست عمومی رگولاتور MISA در `mwaliregistrar.net` (`T2023236`)، بررسی اطلاعیه رسمی بانک مرکزی کوموروس در `finances.gouv.km` (`2025-12-10`) و تصحیح تاریخ اثر خروج از فایننشال کامیشن (`2024-01-27`)؛ ثبت شواهد در `evidence.md`
- [x] استعلام مستقیم وب‌سایت رسمی فارسی و انگلیسی آلپاری و جدول زنده `Contract Specifications` برای هر ۵ حساب فعال (`standard-mt4`, `standard-mt5`, `ecn-mt4`, `pro-ecn-mt4-mt5`, `micro-mt4`) و ثبت وضعیت توقف `Nano MT4`
- [x] استعلام مستقیم `alpari.com/fa/` (ریدایرکت `alpariforexfa.org/fa/`) برای تأیید کانال/ربات‌های رسمی تلگرام، فهرست سرورهای `MT4`/`MT5`، پنجره ۷۲ ساعته تغییر کد معرف (IB) و قوانین DMR
- [x] ثبت تمام ارقام و منابع تاییدشده (۴۴ از ۴۸ مورد) در `src/data/alpari.json` و مستندسازی ۱۰ تناقض داخلی و FA-vs-EN در `discrepancyNotesFa` و `evidence.md`
- [x] بررسی و به‌روزرسانی صفحات زنده وابسته (`index.astro`، `llms.txt.ts`، `editorial-policy.astro`) و فایل‌های حقیقت (`spec/truth/pages/index.spec.md`، `spec/truth/clusters/index.md`) بدون نقض مرز `DESIGN.md`
- [x] اجرای گیت ماشینی (`pnpm check && pnpm build && pnpm run seo:audit && pnpm run spec:validate fact-verify-alpari-core`) و کاهش `TODO_VERIFY` از `48` به `4`
- [x] بازبینی مستقل ایجنت دوم (Maker-Checker) در کانتکست مجزا، رفع نقص کشف‌شده در پنجره DMR آخر هفته و دریافت تأیید نهایی (`VERDICT: PASS`) در `verify-report.md`
- [x] بررسی مجدد `www.mwaliregistrar.com` (ادامه چالش Cloudflare `403`)، کشف و ثبت سند رسمی PDF فوتر آلپاری (`certificate-of-incorporation-alpari-v1.1.pdf` به نام `Parlance Trading Ltd`، مهر `2025-05-29`) و بستن `sources.misa-register` و `regulation.registryEntityDiscrepancy` با وضعیت صادقانه `verified-with-limitations` / `documented`
- [x] بستن صادقانه وضعیت `Nano MT4` (`discontinued-date-unpublished`) و `Micro MT4` (`active-2026`) طبق فهرست زنده رسمی بدون استناد به منابع غیررسمی یا مسدودسازی پروژه روی تاریخ آرشیوی تلگرام
- [x] راستی‌آزمایی و ثبت داده‌های متغیرمحور کاربردی برای معامله‌گران ایرانی (`onboardingAndKyc`، `fundingAndWithdrawals`، `offersAndRewards` با کد `ALPARI500` و درج `ALPARI10K` در تناقض #11، و `tradingLimitsAndProtections`)، کاهش `TODO_VERIFY` به `0`، همگام‌سازی `index.astro`، `llms.txt.ts` و `spec/truth/`، و دریافت تأیید نهایی (`VERDICT: PASS`) در بازبینی مستقل نوبت دوم (`2026-12-22`)

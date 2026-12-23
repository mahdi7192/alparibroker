# گزارش راستی‌آزمایی (`fact-alpari-calculator-and-usdt-facts`)

## لایه ۱: گیت‌های خودکار
- `src/data/alpari.json`: JSON معتبر، `TODO_VERIFY = 0`.
- `pnpm check`: PASS (۳۳ فایل، ۰ خطا، ۰ هشدار).
- `pnpm build`: PASS (۱۴ صفحه استاتیک ساخته شد).
- `pnpm run seo:audit`: PASS (۸ صفحه ایندکس‌پذیر، ۵ مسیر `/go/`، ۴۲ مسیر ثبت‌شده، `sitemap-index.xml`، `robots.txt` و `llms.txt`).

## لایه ۲: بررسی مستقل (`Fact-Sync Verifier` — `PASS`)
- تمامی ۵ منبع رسمی جدید با `https://` و بدون لینک `/go/` یا `referral=` ثبت شده و همه ارجاعات `sourceRefs` (`pro-ecn-mt4-mt5`: 7/7، `fundingAndWithdrawals`: 8/8، `tradingLimitsAndProtections`: 6/6) بدون خطا resolve شدند.
- صداقت کامل در موارد مبهم تأیید شد: `metalsCfdsBasisExplicitlyPublished: false` (نبود عبارت صریح `per side` یا `round turn` برای `$18/million` در اسناد عمومی EN/FA) و `networksPubliclyListed: false` (عدم هاردکد کردن `TRC20`/`ERC20`/`BEP20`).
- همه ۱۱ نماد `Pro ECN MT5` (`contractSpecSamples`)، کارمزد `USD 3` زیر `USD 30`، قانون `Wallet Binding` و تناقض `30 min` در برابر `1 hr`، سقف حجم معامله (`maxVolumeLimits`) و ارزهای حساب با `evidence.md` تطابق ۱۰۰٪ دارند.
- رعایت نیم‌فاصله، علائم نگارشی فارسی و اعداد صحیح تأیید شد و هیچ ناسازگاری با `src/lib/alpari-math.ts` وجود ندارد.

## لایه ۳: نکات باقی‌مانده برای فاز ترمینال لایو (غیرمسدودکننده)
- بررسی یک‌طرفه یا دوطرفه بودن `$18/million` فلزات در `Pro ECN` و اسپردهای خالی `Micro MT4` (`EURUSD_m`, `XAUUSD_m`) و `Pro ECN MT4` فقط از داخل ترمینال لایو MT4/MT5 یا پشتیبانی مستقیم آلپاری امکان‌پذیر است.

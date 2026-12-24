# گزارش راستی‌آزمایی مستقل — `content-alpari-registration`

- **مسیر / نوع:** `content/new-article` (`/guides/alpari-registration`)

## ۱. گیت‌های ماشینی
- `pnpm check`: PASS (۰ خطا، ۰ هشدار در ۳۸ فایل)
- `pnpm build`: PASS (۲۱ صفحه استاتیک، ۰ کیلوبایت JS اضافه روی صفحه)
- `pnpm run seo:audit`: PASS (۱۵ صفحه ایندکس‌پذیر، تطابق ۱۰۰٪ `sources[]` در `<SourcesBox />` و JSON-LD `citation`، نبود لینک افیلیت خام، نبود ادعای جعلی، عبور گیت‌های ۱ تا ۵ هم‌نوع‌خواری)
- `pnpm run spec:validate`: PASS (۰ خطا، ۰ هشدار نیم‌فاصله)
- بررسی خروجی `dist/`: ۰ لینک داخلی شکسته، ۰ `TODO_VERIFY`.

## ۲. بررسی بازرس مستقل (Independent Verifier)
- **نتیجه بازبینی مستقل (کانتکست تازه — Subagent `4996358d`):** **PASS / APPROVED** پس از اعمال اصلاحات دور اول.
- تطابق کامل تمامی اعداد و قوانین با `src/data/alpari.json` (حداقل سن ۱۸ سال، ۴ مدرک KYC، زمان بررسی ۱۰ دقیقه تا ۲۴ ساعت، فرمت‌ها و سقف ۲۵ مگابایت، اجبار KYC پیش از واریز، پنجره ۷۲ ساعته IB، غیرقابل بازگشت بودن بستن پروفایل، سقف ۱۰ حساب لایو/۱۰ دمو، حذف ۱۴ روزه دمو، و شرایط `ALPARI500`).
- اصلاح BiDi جداسازی `Micro` و `PAMM`، جایگزینی فعل اداری `لغو می‌گردد` به `لغو می‌شود`، و افزودن ۲ منبع تکمیلی (`alpari-en-help-close-account` و `alpari-fa-accounts`) تأیید شد.

# گزارش راستی‌آزمایی مستقل — `content-alpari-net-melli-access`

- **مسیر / نوع:** `content/new-article` (`/guides/alpari-net-melli-access`)

## ۱. گیت‌های ماشینی
- `pnpm check`: PASS (۰ خطا، ۰ هشدار در ۳۸ فایل)
- `pnpm build`: PASS (۲۱ صفحه استاتیک، ۰ کیلوبایت JS اضافه روی صفحه)
- `pnpm run seo:audit`: PASS (تطابق ۱۰۰٪ منابع از جمله `publishedDate` روی منبع `official-channel` تلگرام، نبود لینک افیلیت خام، نبود ادعای جعلی، عبور گیت‌های ۱ تا ۵ هم‌نوع‌خواری)
- `pnpm run spec:validate`: PASS (۰ خطا، ۰ هشدار نیم‌فاصله)
- بررسی خروجی `dist/`: ۰ لینک داخلی شکسته، ۰ `TODO_VERIFY`.

## ۲. بررسی بازرس مستقل (Independent Verifier)
- **نتیجه بازبینی مستقل (کانتکست تازه — Subagent `4996358d`):** **PASS / APPROVED** پس از اعمال اصلاحات دور اول.
- تطابق کامل مقاصد رسمی تأییدشده (`alpariforexfa.org`، `@alparipersiansupport`، `@official_alpari_bot`، `@Alpari_Support_Bot`، `get.alpari.help`، مغایرت شماره تلفن فوتر و فهرست کامل سرورهای زنده و دمو `MT4`/`MT5`) با `src/data/alpari.json`.
- اصلاح برچسب مفرد `ربات رسمی پشتیبانی`، یکسان‌سازی املای `تأییدشده` و حذف عبارت رباتیک در CTA پایانی تأیید شد.

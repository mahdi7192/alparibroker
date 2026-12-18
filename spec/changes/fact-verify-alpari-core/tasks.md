# چک‌لیست اجرای `fact-verify-alpari-core`

- [ ] استعلام مستقیم فهرست عمومی رگولاتور MISA (`T2023236`) و بررسی اطلاعیه مرتبط `banque-comores.km`؛ ثبت شواهد در `evidence.md`
- [ ] استعلام مستقیم `alpari.com/en/trading-accounts/` و `Contract Specifications` برای هر ۵ حساب فعال (`standard-mt4`, `standard-mt5`, `ecn-mt4`, `pro-ecn-mt4-mt5`, `micro-mt4`) و ثبت تاریخچه `Nano MT4`
- [ ] استعلام مستقیم `alpari.com/fa/` برای تأیید آیدی رسمی تلگرام، دامنه‌های آینه‌ای تاییدشده، لیست سرورهای `MT4`/`MT5` و پنجره تغییر کد معرف (IB)
- [ ] ثبت تمام ارقام و منابع تاییدشده در `src/data/alpari.json` و افزودن یادداشت تناقض‌های EN-vs-FA در `discrepancyNotesFa`
- [ ] بررسی و به‌روزرسانی متادیتای صفحات زنده وابسته (از جمله `/`) با رعایت قانون Anti-Fake-Date (`lastVerified` مستقل از `updatedDate`)
- [ ] اجرای گیت ماشینی (`pnpm check && pnpm build && pnpm run seo:audit && pnpm run spec:validate fact-verify-alpari-core`)
- [ ] بازبینی مستقل ایجنت دوم (Maker-Checker): تطبیق عددبه‌عدد `src/data/alpari.json` با لینک‌های منبع و ثبت در `verify-report.md`

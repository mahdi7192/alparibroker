# چک‌لیست اجرای `content-keyword-discovery-seed`

- [ ] اجرای سرچ زنده برای کوئری‌های پیلار هر ۶ کلاستر و ۴ ابزار در گوگل فارسی و ثبت URL رقبای صفحه اول در `research.md`
- [ ] استخراج خطاهای منقضی و شکاف‌های محتوایی رقبا در `spec/signals/competitor-watch.md`
- [ ] بررسی ترندهای فعلی کاربران ایرانی (نت‌ملی، تتر/تاپ‌چنج، اسپرد طلا، پشتیبانی فارسی) و ثبت در `spec/signals/trends-log.md`
- [ ] اعتبارسنجی عبارات `primaryKeyword` و `secondaryKeywords` و محاسبه `priorityScore` برای موج‌های ۱ تا ۳
- [ ] به‌روزرسانی `spec/signals/keyword-research.json` (تغییر `meta.status` از `unverified-seed` به `serp-validated`) و به‌روزرسانی ترتیب `waves` در `spec/state.json`
- [ ] در صورت نیاز به اصلاح کلمه کلیدی یا افزودن کاندیدای جدید، همگام‌سازی `src/data/keyword-map.json` و `docs/keyword-map.md`
- [ ] اجرای گیت ماشینی (`pnpm check && pnpm build && pnpm run seo:audit && pnpm run spec:validate content-keyword-discovery-seed`)
- [ ] بازبینی مستقل ایجنت دوم (Maker-Checker) و ثبت نتیجه در `verify-report.md`

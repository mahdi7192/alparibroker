# چک‌لیست اجرای `tech-dynamic-routes-and-nav`

- [x] تکمیل `proposal.md` و `design.md` بدون نشانگرهای ناتمام
- [x] به‌روزرسانی `src/data/site.ts` (`SITE.navigation`، `CLUSTER_META`، `VERIFICATION_SCOPE_LABELS`)
- [x] به‌روزرسانی `src/styles/global.css` برای منوی موبایل بدون JS و استایل‌های منطقی RTL در `.prose`
- [x] به‌روزرسانی `src/layouts/BaseLayout.astro` (پشتیبانی `extraNodes`، وضعیت فعال `aria-current="page"`، منوی موبایل `<details>` بدون JS، همگام‌سازی فوتر)
- [x] به‌روزرسانی `src/layouts/ArticleLayout.astro` (`verificationScope`، فهرست مطالب موبایل بدون JS و `relatedLinks`)
- [x] ایجاد مسیرهای پویا `src/pages/guides/[id].astro` و `src/pages/comparisons/[id].astro`
- [x] ایجاد صفحات هاب `src/pages/guides/index.astro` و `src/pages/comparisons/index.astro` با اسکیمای `CollectionPage` و داده‌های `alpari.json`
- [x] به‌روزرسانی `src/pages/llms.txt.ts` برای انعکاس هاب‌های زنده و مقالات منتشرشده
- [x] اجرای تست دود (Smoke Test) موقت با نمونه MDX (شامل راهنما، مقایسه و پیش‌نویس `draft: true`) و پاک‌سازی کامل فایل‌های موقت
- [x] اجرای گیت ماشینی (`pnpm check && pnpm build && pnpm run seo:audit && pnpm run spec:validate tech-dynamic-routes-and-nav`) و تأیید صفر فایل JS در `dist/`
- [ ] بررسی مستقل پس از ادغام (`verifying` -> `archived` پس از ادغام و بازرسی مستقل)

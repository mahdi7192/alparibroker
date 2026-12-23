# چک‌لیست اجرای `tech-design-system-v2-and-landing-layouts`

- [x] تکمیل `proposal.md` و `design.md`
- [x] دریافت تایید مالک پروژه برای ۴ تصمیم بصری و معماری (`2026-12-23`)
- [x] همگام‌سازی `DESIGN.md` (v2)، `docs/seo-playbook.md` و `docs/content-strategy.md`
- [x] نصب و تایید فونت‌های متغیر `Vazirmatn` (`45.2 KB`) + `Inter` (`47.1 KB`) با جمع کل `92.3 KB <= 120 KB` و حذف `Samim`
- [x] بازنویسی `src/styles/global.css` (توکن‌های Direction A، رفع باگ `.prose` با قوانین unlayered، شفافیت هدر `0.97`)
- [x] ایجاد `src/lib/format.ts` (`formatJalaliMonthYear('2026-12-22') === 'دی ۱۴۰۵'`) و افزودن `archetype` به `src/content.config.ts`
- [x] به‌روزرسانی `site.ts`، `BrandMark.astro`، `favicon.svg`، `BaseLayout.astro`، `AffiliateDisclosure.astro`، `AffiliateLink.astro`، `SourcesBox.astro`
- [x] ایجاد `DecisionLandingLayout.astro`، ارتقای `ArticleLayout.astro` و انشعاب مسیرهای `guides/[id]` و `comparisons/[id]`
- [x] ارتقای صفحات اعتماد (`about`, `editorial-policy`, `affiliate-disclosure`, `contact`) و `404.astro` به مستهِد روشن Direction A
- [x] اجرای گیت ماشینی (`check`, `build`, `seo:audit`, `spec:validate`) و ثبت گزارش در `verify-report.md`

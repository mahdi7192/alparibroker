# طراحی فنی و معماری — `tech-design-system-v2-and-landing-layouts` (tech)

## ۱. سیستم طراحی Direction A (Fintech Precision Editorial)
- **سطوح و کنتراست (WCAG 2.1 AA/AAA):**
  - پس‌زمینه اصلی و کارت‌ها: `#FFFFFF` | باندهای متناوب: `#F4F6F8` | هاله روشن هیرو: `#F0F6FA`
  - متن اصلی: `#0F172A` (`17.85:1` AAA) | متن ثانویه: `#475569` (`7.58:1` AAA) | خطوط جداکننده: `#E2E8F0`
  - رنگ ساختار و لینک‌ها (Navy-Teal): `#0B3B5B` روی سفید (`11.6:1` AAA) با پس‌زمینه ملایم `#EFF6FA`
  - دکمه اقدام اصلی (Emerald): `#047857` (هاور `#065F46`، متن سفید `5.48:1` تا `7.68:1` AA/AAA) با پس‌زمینه ملایم `#ECFDF5`
  - برچسب طلا/محبوب (Amber-Gold): `#92400E` روی `#FEF3C7` (`6.37:1` AA)
  - هشدار/خطر (Crimson): `#BE123C` روی `#FFF1F2` (`5.83:1` AA)
  - باند تیره جراحی (تنها برای CTA پایانی): `#0F172A` با متن سفید (`17.85:1` AAA)
  - *سازگاری موقت Wave A:* نگاشت تمیز aliasهای قدیمی (`--color-violet` -> `#0B3B5B`، `--color-violet-soft` -> `#EFF6FA`) تا صفحات Packet 2 پیش از بازنویسی بدون خطا و با هماهنگی کامل بیلد شوند.

## ۲. فونت‌های متغیر و بودجه CLS = 0
- `public/fonts/Vazirmatn-Arabic-VF.woff2` (`46,272 B` / `45.2 KB`، وزن `400..800`، پوشش فارسی/عربی + نیم‌فاصله `U+200C-200E`)
- `public/fonts/Inter-Latin-VF.woff2` (`48,260 B` / `47.1 KB`، وزن `400..800`، پوشش لاتین پایه، اعداد و علائم مالی بدون تداخل با `U+200C`)
- **حجم کل:** `92.3 KB` در ۲ فایل preloaded (کمتر از سقف `120 KB`). همراه با فونت جایگزین تنظیم‌شده (`Vazirmatn-Fallback` و `Inter-Fallback`) برای `CLS = 0`.

## ۳. رفع باگ‌های فنی و معماری چیدمان
- **رفع باگ `.prose` در Tailwind v4:** انتقال overrideهای RTL و حذف backtick از `<code>` به خارج از `@layer components` (در `@layer utilities` پس از `@plugin "@tailwindcss/typography"`).
- **تاریخ شمسی ایمن در UTC (`src/lib/format.ts`):** استفاده از `Intl.DateTimeFormat('fa-IR-u-ca-persian', { month: 'long', year: 'numeric', timeZone: 'UTC' }).formatToParts()` جهت تولید «دی ۱۴۰۵» بدون باگ معکوس شدن و حفظ ISO `YYYY-MM-DD` در `<time datetime>` و JSON-LD.
- **تفکیک Archetype (`src/content.config.ts`):** افزودن `archetype: z.enum(['decision-landing', 'tactical-guide']).default('tactical-guide')` و انشعاب مسیرهای `guides/[id].astro` و `comparisons/[id].astro` میان `DecisionLandingLayout.astro` (تمام‌عرض `max-w-[75rem]` بدون سایدبار) و `ArticleLayout.astro` (مستهِد روشن + TOC خلوت H2-only).
- **بودجه JS و سئو:** `0 KB` جاوااسکریپت پیش‌فرض؛ منوی موبایل و کشوی `<SourcesBox />` با `<details>` بومی HTML (تمامی لینک‌های منبع در DOM استاتیک حفظ می‌شوند تا گیت `seo:audit` با تساوی ۱:۱ پاس شود)؛ CTA هدر داخلی (`/guides/alpari-accounts`) تا هیچ لینک افیلیت روی صفحات اعتماد نشت نکند.

# طراحی فنی و معماری — `tech-visual-identity-icons` (tech)

## ۱. معماری سیستم آیکون بدون جاوااسکریپت (`src/components/Icon.astro`)
- تمام آیکون‌ها به‌صورت **Inline SVG رندر‌شده در سرور (Astro SSR/SSG)** پیاده‌سازی می‌شوند تا هیچ فونت آیکون سنگین یا باندل JS سمت کلاینت اضافه نشود (`0 KB` JS، صفر درخواست HTTP اضافه، `CLS = 0`).
- استاندارد هندسی یکپارچه (سبک Lucide/Tabler Fintech): `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- دسترس‌پذیری: پیش‌فرض `aria-hidden="true"` و `focusable="false"` برای آیکون‌های تزئینی/مکمل متن؛ در صورت نیاز `label` باعث تنظیم `role="img"` و `aria-label` می‌شود.
- آیکون‌های جهت‌دار برای RTL فارسی (مانند `arrow-left` و `chevron-down` و `external-link`) با جهت خوانش راست‌به‌چپ هماهنگ‌اند.

## ۲. معماری سیستم تصاویر موضوعی (`src/data/visuals.ts` + `src/components/TopicArtwork.astro`)
- تمام تصاویر خام تولیدشده با Nano Banana در `src/assets/visuals/` ذخیره شده و با import استاتیک در `src/data/visuals.ts` نگاشت می‌شوند تا Astro در زمان Build نسخه‌های فشرده `AVIF` و `WebP` با ابعاد دقیق (`widths={[320, 640, 960]}`) تولید کند.
- هر `TopicVisualId` دارای `image`, `alt` فارسی دقیق، `icon` متناظر، و کلاس تم ملایم هدر (`heroAccent`) است:
  - `accounts` -> `visual-accounts.jpg` (حساب‌های معاملاتی)
  - `gold` -> `visual-gold-spreads.jpg` (اسپرد طلا XAUUSD)
  - `spreads` -> `visual-spreads.jpg` (اسپرد، کمیسیون و ماشین‌حساب)
  - `funding` -> `visual-funding.jpg` (واریز و برداشت تتر/تاپ‌چنج)
  - `onboarding` -> `visual-onboarding.jpg` (ثبت‌نام و احراز هویت)
  - `regulation` -> `visual-regulation.jpg` (اعتبار و رگولاتوری)
  - `access` -> `visual-access.jpg` (نت‌ملی، دامنه و سرورهای MT4/MT5)
  - `comparison` -> `visual-comparison.jpg` (مقایسه حساب‌ها و بروکرها)
  - `hero-dark` -> `hero-ambient-dark.jpg` (پس‌زمینه محیطی هرو و باند CTA تیره)
- بهینه‌سازی اولویت بارگذاری (مطابق Modern Web Guidance — `optimize-image-priority`):
  - تصاویر بالای Fold (هرو و کارت خلاصه هرو): `loading="eager"` و `fetchpriority="high"` و `decoding="async"`.
  - تصاویر پایین Fold (دایرکتوری موضوعات، کارت‌های فهرست، باند CTA پایانی): `loading="lazy"` بدون `fetchpriority="low"`.
  - نسبت تصویر قفل‌شده (`aspect-[16/7]`، `aspect-[16/9]`، `aspect-[16/10]`) با `width` و `height` صریح برای تضمین `CLS = 0`.

## ۳. مرزهای پرهیز از شلوغی (Restraint Guardrails)
- **فوتر (`<footer>`) بدون تصویر پس‌زمینه** باقی می‌ماند تا خوانایی لینک‌ها و سلب مسئولیت قانونی در بالاترین سطح (AAA) حفظ شود.
- **صفحه ماشین‌حساب (`/tools/spread-commission-calculator`)** همچنان Tool-First در Viewport اول باقی می‌ماند و تصویر بزرگ بالای ابزار قرار نمی‌گیرد.
- در `.band-dark-hero` و `.band-dark-closing` تصویر تیره فقط در سمت انتهایی (چپ در RTL) با ماسک گرادیانت نرم ترکیب می‌شود تا کنتراست متن سفید بالای `14:1` بماند.

## ۴. بودجه جاوااسکریپت و RTL/WCAG
- بودجه JS اضافه‌شده: **`0 KB`** در تمام صفحات.
- تمامی کلاس‌های چیدمان کاملاً Logical RTL (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`).

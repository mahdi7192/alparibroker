export interface NavItem {
  label: string;
  href: string;
}

const resolvedSiteUrl = (import.meta.env.SITE || 'https://alparibroker.com').replace(/\/+$/, '');

export const SITE = {
  name: 'راهنمای مستقل بروکر آلپاری',
  shortName: 'راهنمای آلپاری',
  domain: 'alparibroker.com',
  url: resolvedSiteUrl,
  lang: 'fa',
  dir: 'rtl' as const,
  locale: 'fa_IR',
  hreflang: 'fa-IR',
  defaultTitle: 'راهنمای مستقل بروکر آلپاری برای معامله‌گران ایرانی',
  defaultDescription:
    'مرجع مستقل بررسی حساب‌های آلپاری، مقایسه اسپرد و کمیسیون طلا و فارکس، روش‌های واریز و برداشت ایرانیان و محاسبه‌گر هزینه‌های معاملاتی.',
  defaultOg: {
    type: 'website' as const,
    image: '/og-default.png',
    imageAlt: 'راهنمای مستقل بروکر آلپاری برای معامله‌گران ایرانی',
  },
  // Only live Phase 0 routes are listed here. Add Phase 2 cluster hubs (/guides, /comparisons, /tools) once created.
  navigation: [{ label: 'صفحه اصلی', href: '/' }] satisfies NavItem[],
  editorialDeskName: 'تیم تحریریه و داده‌کاوی راهنمای مستقل آلپاری',
  editorialDescription:
    'مرجع مستقل آموزشی و داده‌محور بررسی حساب‌ها، هزینه‌های معاملاتی و شرایط بروکر آلپاری برای معامله‌گران ایرانی (غیرمرتبط با وب‌سایت رسمی کارگزاری).',
  trustNav: [
    { label: 'درباره ما', href: '/about' },
    { label: 'خط‌مشی تحریریه و راستی‌آزمایی', href: '/editorial-policy' },
    { label: 'شفافیت مالی و همکاری در فروش', href: '/affiliate-disclosure' },
    { label: 'تماس با ما و گزارش خطا', href: '/contact' },
  ] satisfies NavItem[],
  affiliateDisclosureShort:
    'شفافیت مالی: برخی لینک‌های افتتاح حساب در این صفحه لینک همکاری در فروش هستند و بدون ایجاد هزینه اضافه برای شما، از نگهداری این مرجع مستقل پشتیبانی می‌کنند.',
  editorialTransparencyShort:
    'تمامی ارقام و شرایط معاملاتی این راهنما منحصراً از پایگاه داده ساختاریافته سایت، مستندات رسمی بروکر و رجیستری‌های عمومی زیر گردآوری شده است (بدون ادعای تست عملی روی حساب لایو). برای ساختاردهی و نگارش شفاف این مطلب از ابزارهای کمکی هوش مصنوعی بر پایه داده‌های راستی‌آزمایی‌شده استفاده و پیش از انتشار بازبینی تحریریه انجام شده است. با توجه به امکان تغییر لحظه‌ای شرایط کارگزاری، پیش از واریز وجه حتماً مشخصات نهایی را در کابین رسمی آلپاری بررسی کنید.',
  disclaimer:
    'سلب مسئولیت: این وب‌سایت یک منبع مستقل آموزشی و اطلاع‌رسانی است و وب‌سایت رسمی بروکر آلپاری (Alpari) محسوب نمی‌شود. معاملات بازارهای مالی و CFD با ریسک بالای از دست رفتن سرمایه همراه است؛ پیش از افتتاح حساب یا واریز وجه، تمامی شرایط را مستقیماً در وب‌سایت رسمی کارگزاری بررسی کنید.',
  contact: {
    email: 'contact@alparibroker.com',
    status: 'TODO_CONFIGURE' as 'TODO_CONFIGURE' | 'ACTIVE',
  },
} as const;

export function normalizeCanonicalUrl(pathname: string, siteBase?: URL | string): string {
  const baseStr = typeof siteBase === 'string' ? siteBase : siteBase?.toString() ?? SITE.url;
  const parsedBase = new URL(baseStr);
  const cleanPathOnly = pathname.split(/[?#]/)[0] || '/';
  const normalizedPath = cleanPathOnly === '/' ? '/' : cleanPathOnly.replace(/\/+$/, '') || '/';
  return normalizedPath === '/' ? `${parsedBase.origin}/` : `${parsedBase.origin}${normalizedPath}`;
}

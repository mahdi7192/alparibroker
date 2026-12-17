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
  disclaimer:
    'سلب مسئولیت: این وب‌سایت یک منبع مستقل آموزشی و اطلاع‌رسانی است و وب‌سایت رسمی بروکر آلپاری (Alpari) محسوب نمی‌شود. معاملات بازارهای مالی و CFD با ریسک بالای از دست رفتن سرمایه همراه است؛ پیش از افتتاح حساب یا واریز وجه، تمامی شرایط را مستقیماً در وب‌سایت رسمی کارگزاری بررسی کنید.',
  contact: {
    email: 'contact@alparibroker.com',
    status: 'TODO_CONFIGURE',
  },
} as const;

export function normalizeCanonicalUrl(pathname: string, siteBase?: URL | string): string {
  const baseStr = typeof siteBase === 'string' ? siteBase : siteBase?.toString() ?? SITE.url;
  const parsedBase = new URL(baseStr);
  const cleanPathOnly = pathname.split(/[?#]/)[0] || '/';
  const normalizedPath = cleanPathOnly === '/' ? '/' : cleanPathOnly.replace(/\/+$/, '') || '/';
  return normalizedPath === '/' ? `${parsedBase.origin}/` : `${parsedBase.origin}${normalizedPath}`;
}

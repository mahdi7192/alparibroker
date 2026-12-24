export type ClusterId =
  | 'accounts'
  | 'costs'
  | 'signup-deposit'
  | 'access-platforms'
  | 'cashback'
  | 'comparisons';

export interface ClusterMetaItem {
  id: ClusterId;
  label: string;
  shortLabel: string;
  description: string;
  hubHref: '/guides' | '/comparisons';
}

export const CLUSTER_META: Record<ClusterId, ClusterMetaItem> = {
  accounts: {
    id: 'accounts',
    label: 'حساب‌های معاملاتی',
    shortLabel: 'حساب‌ها',
    description:
      'مشخصات رسمی حساب‌های Standard، ECN، Pro ECN، Micro MT4، وضعیت Nano MT4، لوریج و شرایط حساب اسلامی.',
    hubHref: '/guides',
  },
  costs: {
    id: 'costs',
    label: 'اسپرد، کمیسیون و هزینه‌ها',
    shortLabel: 'هزینه‌های معاملاتی',
    description:
      'تحلیل اسپرد طلا (XAUUSD) و جفت‌ارزها، فرمول کمیسیون Pro ECN و هزینه‌های نگهداری شبانه (سواپ).',
    hubHref: '/guides',
  },
  'signup-deposit': {
    id: 'signup-deposit',
    label: 'رگولاتوری، ثبت‌نام و واریز',
    shortLabel: 'ثبت‌نام و مالی',
    description:
      'بررسی رگولاتوری MISA، آموزش ثبت‌نام، احراز هویت ایرانیان و روش‌های واریز و برداشت کریپتو و TC Pay.',
    hubHref: '/guides',
  },
  'access-platforms': {
    id: 'access-platforms',
    label: 'دسترسی، نت‌ملی و متاتریدر',
    shortLabel: 'پلتفرم و دسترسی',
    description:
      'دامنه رسمی فارسی، ورود به کابین شخصی، نشانی سرورهای MT4 و MT5 و کانال‌های تأییدشده پشتیبانی.',
    hubHref: '/guides',
  },
  cashback: {
    id: 'cashback',
    label: 'کش‌بک، ریبیت و بونوس',
    shortLabel: 'کش‌بک و پاداش',
    description:
      'برنامه وفاداری Alpari Rewards، شرایط بونوس‌های فعال و قوانین ثبت یا تغییر کد معرف (IB).',
    hubHref: '/guides',
  },
  comparisons: {
    id: 'comparisons',
    label: 'مقایسه حساب‌ها و بروکرها',
    shortLabel: 'مقایسه‌ها',
    description:
      'مقایسه مستقیم حساب‌های داخلی آلپاری و ارزیابی بی‌طرفانه آلپاری در برابر سایر بروکرهای فعال برای ایرانیان.',
    hubHref: '/comparisons',
  },
};

export const VERIFICATION_SCOPE_LABELS: Record<string, string> = {
  'official-docs-only': 'مستندات رسمی کارگزاری',
  'registry-and-docs': 'رجیستری عمومی و مستندات رسمی',
  'calculated-from-official-specs': 'محاسبه‌شده از مشخصات رسمی',
};

export interface NavItem {
  label: string;
  href: string;
}

export interface NavSubItem {
  label: string;
  href: string;
  description: string;
}

export interface NavGroup {
  id: string;
  label: string;
  href: string;
  items: NavSubItem[];
}

export interface FooterColumn {
  title: string;
  ariaLabel: string;
  links: NavItem[];
}

const resolvedSiteUrl = (import.meta.env.SITE || 'https://alparibroker.com').replace(/\/+$/, '');

export const SITE = {
  name: 'آلپاری بروکر',
  shortName: 'آلپاری بروکر',
  domain: 'alparibroker.com',
  url: resolvedSiteUrl,
  lang: 'fa',
  dir: 'rtl' as const,
  locale: 'fa_IR',
  hreflang: 'fa-IR',
  defaultTitle: 'آلپاری بروکر | راهنمای مستقل حساب‌ها، اسپرد و شرایط آلپاری برای ایرانیان',
  defaultDescription:
    'مرجع مستقل بررسی بروکر آلپاری برای معامله‌گران ایرانی: مقایسه حساب‌ها، اسپرد طلا و فارکس، روش‌های واریز و برداشت تتر و تاپ‌چنج، دسترسی با نت‌ملی و رگولاتوری.',
  defaultOg: {
    type: 'website' as const,
    image: '/og-default.png',
    imageAlt: 'آلپاری بروکر — مرجع مستقل بررسی بروکر آلپاری برای معامله‌گران ایرانی',
  },
  navGroups: [
    {
      id: 'accounts',
      label: 'حساب‌های آلپاری',
      href: '/guides/alpari-accounts',
      items: [
        {
          label: 'مقایسه انواع حساب‌های آلپاری',
          href: '/guides/alpari-accounts',
          description: 'مشخصات ۵ حساب فعال، حداقل واریز، لوریج و حساب‌یاب سریع',
        },
        {
          label: 'تفاوت حساب Standard و ECN',
          href: '/comparisons/standard-vs-ecn',
          description: 'مقایسه مستقیم اسپرد، هزینه کل هر لات و انتخاب بهتر برای هر سبک',
        },
      ],
    },
    {
      id: 'costs',
      label: 'اسپرد و هزینه‌ها',
      href: '/guides/alpari-spreads-commissions',
      items: [
        {
          label: 'جدول اسپرد و کمیسیون آلپاری',
          href: '/guides/alpari-spreads-commissions',
          description: 'اسپرد واقعی جفت‌ارزها و فرمول کمیسیون Pro ECN در MT4 و MT5',
        },
        {
          label: 'اسپرد طلا (XAUUSD) در آلپاری',
          href: '/guides/alpari-gold-xauusd-spread',
          description: 'محاسبه دقیق هزینه معامله اونس طلا و مقایسه حساب‌های مناسب طلا',
        },
        {
          label: 'ماشین‌حساب اسپرد و کمیسیون',
          href: '/tools/spread-commission-calculator',
          description: 'محاسبه آنلاین هزینه واقعی هر لات طلا، فارکس و سایر بازارها',
        },
      ],
    },
    {
      id: 'onboarding',
      label: 'ثبت‌نام و واریز',
      href: '/guides/alpari-registration',
      items: [
        {
          label: 'آموزش ثبت‌نام و احراز هویت',
          href: '/guides/alpari-registration',
          description: 'مراحل ساخت حساب و مدارک پذیرفته‌شده ایرانیان (کارت ملی/پاسپورت)',
        },
        {
          label: 'واریز و برداشت (تتر و تاپ‌چنج)',
          href: '/guides/alpari-deposit-withdrawal',
          description: 'کارمزد ۰٪ تتر، شرایط تاپ‌چنج، سقف تراکنش‌ها و نکات مهم برداشت',
        },
        {
          label: 'آدرس جدید و ورود با نت‌ملی',
          href: '/guides/alpari-net-melli-access',
          description: 'دامنه رسمی فارسی، ورود به کابین شخصی و سرورهای MT4/MT5',
        },
      ],
    },
    {
      id: 'trust-compare',
      label: 'اعتبار و مقایسه',
      href: '/guides/alpari-regulation-credibility',
      items: [
        {
          label: 'اعتبار و رگولاتوری آلپاری',
          href: '/guides/alpari-regulation-credibility',
          description: 'بررسی شفاف مجوز آفشور MISA، وضعیت فایننشال کامیشن و ریسک‌ها',
        },
        {
          label: 'مقایسه آلپاری با سایر بروکرها',
          href: '/comparisons',
          description: 'معیارهای مقایسه بی‌طرفانه آلپاری در برابر سایر بروکرهای فعال ایران',
        },
        {
          label: 'فهرست همه راهنماها',
          href: '/guides',
          description: 'مرور یکپارچه تمام راهنماهای منتشرشده و موضوعات پیشِ رو',
        },
      ],
    },
  ] satisfies NavGroup[],
  navigation: [
    { label: 'حساب‌های آلپاری', href: '/guides/alpari-accounts' },
    { label: 'اسپرد و هزینه‌ها', href: '/guides/alpari-spreads-commissions' },
    { label: 'ثبت‌نام و واریز', href: '/guides/alpari-registration' },
    { label: 'اعتبار و مقایسه', href: '/guides/alpari-regulation-credibility' },
  ] satisfies NavItem[],
  headerCta: {
    label: 'حساب‌یاب سریع',
    href: '/guides/alpari-accounts#account-finder',
  },
  footerColumns: [
    {
      title: 'حساب‌ها و هزینه‌ها',
      ariaLabel: 'لینک‌های حساب‌ها و هزینه‌ها',
      links: [
        { label: 'مقایسه انواع حساب‌های آلپاری', href: '/guides/alpari-accounts' },
        { label: 'تفاوت Standard و ECN', href: '/comparisons/standard-vs-ecn' },
        { label: 'اسپرد و کمیسیون آلپاری', href: '/guides/alpari-spreads-commissions' },
        { label: 'اسپرد طلا (XAUUSD)', href: '/guides/alpari-gold-xauusd-spread' },
        { label: 'ماشین‌حساب اسپرد و کمیسیون', href: '/tools/spread-commission-calculator' },
        { label: 'مقایسه با سایر بروکرها', href: '/comparisons' },
      ],
    },
    {
      title: 'شروع، واریز و اعتبار',
      ariaLabel: 'لینک‌های شروع، واریز و اعتبار',
      links: [
        { label: 'ثبت‌نام و احراز هویت ایرانیان', href: '/guides/alpari-registration' },
        { label: 'واریز و برداشت (تتر و تاپ‌چنج)', href: '/guides/alpari-deposit-withdrawal' },
        { label: 'آدرس جدید و ورود با نت‌ملی', href: '/guides/alpari-net-melli-access' },
        { label: 'اعتبار و رگولاتوری آلپاری', href: '/guides/alpari-regulation-credibility' },
        { label: 'همه راهنماهای آلپاری', href: '/guides' },
      ],
    },
  ] satisfies FooterColumn[],
  editorialDeskName: 'تحریریه آلپاری بروکر',
  editorialDescription:
    'مرجع مستقل فارسی برای معرفی دقیق‌تر حساب‌ها، هزینه‌های معاملاتی، روش‌های واریز و برداشت و شرایط بروکر آلپاری ویژه معامله‌گران ایرانی.',
  trustNav: [
    { label: 'درباره ما', href: '/about' },
    { label: 'خط‌مشی تحریریه و راستی‌آزمایی', href: '/editorial-policy' },
    { label: 'شفافیت و قوانین', href: '/affiliate-disclosure' },
    { label: 'تماس با ما و گزارش خطا', href: '/contact' },
  ] satisfies NavItem[],
  affiliateDisclosureShort:
    'برخی لینک‌های افتتاح حساب در این صفحه شامل کد همکاری در فروش هستند و هزینه اضافه‌ای برای شما ندارند.',
  disclaimer:
    'سلب مسئولیت: آلپاری بروکر یک مرجع مستقل آموزشی و اطلاع‌رسانی با هدف معرفی دقیق‌تر و شفاف‌تر خدمات آلپاری به کاربران فارسی‌زبان است و وب‌سایت رسمی بروکر آلپاری (Alpari) محسوب نمی‌شود. معاملات بازارهای مالی و CFD با ریسک بالای از دست رفتن سرمایه همراه است؛ پیش از افتتاح حساب یا واریز وجه، تمامی شرایط را مستقیماً در وب‌سایت رسمی کارگزاری بررسی کنید.',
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

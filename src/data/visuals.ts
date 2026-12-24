import type { IconName } from '../components/Icon.astro';

export type TopicVisualId =
  | 'accounts'
  | 'gold'
  | 'spreads'
  | 'funding'
  | 'onboarding'
  | 'regulation'
  | 'access'
  | 'comparison';

export type TopicVisualKind = 'data-plate';

export interface TopicVisualMeta {
  id: TopicVisualId;
  kind: TopicVisualKind;
  alt: string;
  icon: IconName;
  heroThemeClass: string;
  badgeClass: string;
}

export const TOPIC_VISUALS: Record<TopicVisualId, TopicVisualMeta> = {
  accounts: {
    id: 'accounts',
    kind: 'data-plate',
    alt: 'نمودار رده‌بندی حساب‌های معاملاتی آلپاری از Micro و Standard تا ECN و Pro ECN با حداقل واریز و اسپرد رسمی',
    icon: 'layers',
    heroThemeClass: 'hero-theme-accounts',
    badgeClass: 'bg-brand-soft text-brand',
  },
  gold: {
    id: 'gold',
    kind: 'data-plate',
    alt: 'نمودار مقایسه اسپرد طلا (XAUUSD) در حساب‌های Pro ECN، ECN و Standard آلپاری همراه با سقف لوریج DMR آخر هفته',
    icon: 'coins',
    heroThemeClass: 'hero-theme-gold',
    badgeClass: 'bg-gold-soft text-gold',
  },
  spreads: {
    id: 'spreads',
    kind: 'data-plate',
    alt: 'نمودار تفکیک هزینه کل هر لات EURUSD در آلپاری شامل اسپرد خام و کمیسیون رفت‌وبرگشت حساب Pro ECN',
    icon: 'bar-chart',
    heroThemeClass: 'hero-theme-spreads',
    badgeClass: 'bg-brand-soft text-brand',
  },
  funding: {
    id: 'funding',
    kind: 'data-plate',
    alt: 'نمودار دو مسیر واریز و برداشت آلپاری شامل رمزارزها با کارمزد صفر درصد و برداشت رایگان TC Pay تاپ‌چنج',
    icon: 'wallet',
    heroThemeClass: 'hero-theme-funding',
    badgeClass: 'bg-verified-soft text-verified',
  },
  onboarding: {
    id: 'onboarding',
    kind: 'data-plate',
    alt: 'مراحل سه‌گانه ثبت‌نام و احراز هویت سریع کاربران ایرانی در آلپاری با کارت ملی یا گذرنامه',
    icon: 'user-check',
    heroThemeClass: 'hero-theme-onboarding',
    badgeClass: 'bg-verified-soft text-verified',
  },
  regulation: {
    id: 'regulation',
    kind: 'data-plate',
    alt: 'جدول شفاف وضعیت رگولاتوری آلپاری شامل مجوز آفشور MISA، اطلاعیه بانک مرکزی کوموروس و خروج از فایننشال کامیشن',
    icon: 'shield-check',
    heroThemeClass: 'hero-theme-regulation',
    badgeClass: 'bg-caution-soft text-caution',
  },
  access: {
    id: 'access',
    kind: 'data-plate',
    alt: 'توپولوژی دسترسی رسمی به دامنه فارسی آلپاری، سرورهای زنده متاتریدر ۴ و ۵ و کانال رسمی پشتیبانی تلگرام',
    icon: 'globe',
    heroThemeClass: 'hero-theme-access',
    badgeClass: 'bg-brand-soft text-brand',
  },
  comparison: {
    id: 'comparison',
    kind: 'data-plate',
    alt: 'کارت مقایسه مستقیم حساب Standard و ECN آلپاری از نظر حداقل واریز، اسپرد EURUSD و طلا و پلتفرم',
    icon: 'scale',
    heroThemeClass: 'hero-theme-comparison',
    badgeClass: 'bg-brand-soft text-brand',
  },
};

const ROUTE_VISUAL_OVERRIDES: Record<string, TopicVisualId> = {
  'alpari-accounts': 'accounts',
  'alpari-gold-xauusd-spread': 'gold',
  'alpari-spreads-commissions': 'spreads',
  'alpari-deposit-withdrawal': 'funding',
  'alpari-registration': 'onboarding',
  'alpari-regulation-credibility': 'regulation',
  'alpari-net-melli-access': 'access',
  'standard-vs-ecn': 'comparison',
};

const CLUSTER_VISUAL_DEFAULTS: Record<string, TopicVisualId> = {
  accounts: 'accounts',
  costs: 'spreads',
  'signup-deposit': 'funding',
  'access-platforms': 'access',
  cashback: 'gold',
  comparisons: 'comparison',
};

export function resolveRouteVisualId(entryId: string, cluster?: string): TopicVisualId {
  if (entryId in ROUTE_VISUAL_OVERRIDES) {
    return ROUTE_VISUAL_OVERRIDES[entryId];
  }
  if (cluster && cluster in CLUSTER_VISUAL_DEFAULTS) {
    return CLUSTER_VISUAL_DEFAULTS[cluster];
  }
  return 'accounts';
}

export const CLUSTER_ICONS: Record<string, IconName> = {
  accounts: 'layers',
  costs: 'bar-chart',
  'signup-deposit': 'wallet',
  'access-platforms': 'globe',
  cashback: 'gift',
  comparisons: 'scale',
};

export const NAV_ITEM_ICONS: Record<string, IconName> = {
  '/guides/alpari-accounts': 'layers',
  '/comparisons/standard-vs-ecn': 'scale',
  '/guides/alpari-spreads-commissions': 'bar-chart',
  '/guides/alpari-gold-xauusd-spread': 'coins',
  '/tools/spread-commission-calculator': 'calculator',
  '/guides/alpari-registration': 'user-check',
  '/guides/alpari-deposit-withdrawal': 'wallet',
  '/guides/alpari-net-melli-access': 'globe',
  '/guides/alpari-regulation-credibility': 'shield-check',
  '/comparisons': 'scale',
  '/guides': 'book-open',
};

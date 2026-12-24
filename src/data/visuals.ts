import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/Icon.astro';
import heroAmbientDark from '../assets/visuals/hero-ambient-dark.jpg';
import visualAccounts from '../assets/visuals/visual-accounts.jpg';
import visualGoldSpreads from '../assets/visuals/visual-gold-spreads.jpg';
import visualSpreads from '../assets/visuals/visual-spreads.jpg';
import visualFunding from '../assets/visuals/visual-funding.jpg';
import visualOnboarding from '../assets/visuals/visual-onboarding.jpg';
import visualRegulation from '../assets/visuals/visual-regulation.jpg';
import visualAccess from '../assets/visuals/visual-access.jpg';
import visualComparison from '../assets/visuals/visual-comparison.jpg';

export type TopicVisualId =
  | 'accounts'
  | 'gold'
  | 'spreads'
  | 'funding'
  | 'onboarding'
  | 'regulation'
  | 'access'
  | 'comparison'
  | 'hero-dark';

export interface TopicVisualMeta {
  id: TopicVisualId;
  image: ImageMetadata;
  alt: string;
  icon: IconName;
  heroThemeClass: string;
  badgeClass: string;
}

export const TOPIC_VISUALS: Record<TopicVisualId, TopicVisualMeta> = {
  accounts: {
    id: 'accounts',
    image: visualAccounts,
    alt: 'تصویرسازی سه‌بعدی کارت‌های انواع حساب‌های معاملاتی آلپاری از Micro تا Pro ECN',
    icon: 'layers',
    heroThemeClass: 'hero-theme-accounts',
    badgeClass: 'bg-brand-soft text-brand',
  },
  gold: {
    id: 'gold',
    image: visualGoldSpreads,
    alt: 'تصویرسازی شمش طلا همراه با کولیس دقیق برای سنجش اسپرد طلا (XAUUSD)',
    icon: 'coins',
    heroThemeClass: 'hero-theme-gold',
    badgeClass: 'bg-gold-soft text-gold',
  },
  spreads: {
    id: 'spreads',
    image: visualSpreads,
    alt: 'تصویرسازی ماشین‌حساب مالی و کندل‌های معاملاتی برای محاسبه اسپرد و کمیسیون',
    icon: 'bar-chart',
    heroThemeClass: 'hero-theme-spreads',
    badgeClass: 'bg-brand-soft text-brand',
  },
  funding: {
    id: 'funding',
    image: visualFunding,
    alt: 'تصویرسازی کیف پول مالی با کارت و فلش‌های انتقال برای واریز و برداشت',
    icon: 'wallet',
    heroThemeClass: 'hero-theme-funding',
    badgeClass: 'bg-verified-soft text-verified',
  },
  onboarding: {
    id: 'onboarding',
    image: visualOnboarding,
    alt: 'تصویرسازی پوشه مدارک، کارت شناسایی و نشان تأیید برای ثبت‌نام و احراز هویت',
    icon: 'user-check',
    heroThemeClass: 'hero-theme-onboarding',
    badgeClass: 'bg-verified-soft text-verified',
  },
  regulation: {
    id: 'regulation',
    image: visualRegulation,
    alt: 'تصویرسازی پرونده حقوقی مهرشده و ذره‌بین بررسی برای شفافیت رگولاتوری آلپاری',
    icon: 'shield-check',
    heroThemeClass: 'hero-theme-regulation',
    badgeClass: 'bg-caution-soft text-caution',
  },
  access: {
    id: 'access',
    image: visualAccess,
    alt: 'تصویرسازی اتصال دسکتاپ و موبایل به پلتفرم‌های معاملاتی متاتریدر آلپاری',
    icon: 'globe',
    heroThemeClass: 'hero-theme-access',
    badgeClass: 'bg-brand-soft text-brand',
  },
  comparison: {
    id: 'comparison',
    image: visualComparison,
    alt: 'تصویرسازی ترازوی متوازن برای مقایسه بی‌طرفانه حساب‌ها و بروکرها',
    icon: 'scale',
    heroThemeClass: 'hero-theme-comparison',
    badgeClass: 'bg-brand-soft text-brand',
  },
  'hero-dark': {
    id: 'hero-dark',
    image: heroAmbientDark,
    alt: '',
    icon: 'compass',
    heroThemeClass: '',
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

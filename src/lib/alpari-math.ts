import alpariData from '../data/alpari.json';
import type { AffiliateSlug } from '../components/AffiliateLink.astro';
import { toPersianDigits } from './format';

const isolateDollar = (text: string): string =>
  text.replace(/(\$\d[\d,.]*\+?)/g, '\u2066$1\u2069');

export const EURUSD_STANDARD_LOT_POINT_USD = 1;

export type CapitalTier = '30-100' | '100-500' | '500-plus';
export type TradingStyle = 'beginner' | 'swing' | 'scalp';
export type PlatformPref = 'any' | 'mt4' | 'mt5';

export interface AccountFinderInput {
  capital: CapitalTier;
  style: TradingStyle;
  platform: PlatformPref;
}

export interface ContractSpecSample {
  ticker: string;
  contractSize?: number;
  minimumVolume?: number;
  lotNote?: string;
  minSpreadPoints: number | null;
  displayValue?: string;
  commission: string;
  swapFreeDays?: string;
  swapFreeDailyFee?: number;
  swapFreeDaysTableValue?: string;
}

export interface EurusdCostBreakdown {
  id: 'standard' | 'ecn-mt4' | 'pro-ecn-mt5';
  nameFa: string;
  nameEn: string;
  platformsLabel: string;
  minSpreadPoints: number;
  spreadPips: number;
  spreadCostUsd: number;
  commissionCostUsd: number;
  totalCostUsd: number;
  savingsVsStandardUsd: number;
  savingsVsStandardPct: number;
  spreadBarPct: number;
  commissionBarPct: number;
  totalBarPct: number;
  highlight: boolean;
}

export interface AccountRecommendation {
  profileKey: string;
  name: string;
  nameFa: string;
  platformsLabel: string;
  minDepositUsd: number;
  spreadFrom: string;
  commissionShort: string;
  maxLeverage: string;
  marginCall: string;
  stopOut: string;
  stopOutCaution: boolean;
  islamicAvailable: boolean;
  reasonFa: string;
  riskWarningFa: string;
  runnerUpNameFa: string;
  runnerUpNoteFa: string;
  affiliateSlug: AffiliateSlug;
  ctaHref: string;
  ctaLabelFa: string;
}

const accountById = new Map(alpariData.accounts.map((acc) => [acc.id, acc]));

export function getAlpariAccount(id: string) {
  const found = accountById.get(id);
  if (!found) {
    throw new Error(`Alpari account "${id}" not found in src/data/alpari.json`);
  }
  return found;
}

export function getProEcnFxRoundTurnUsd(): number {
  const proEcn = getAlpariAccount('pro-ecn-mt4-mt5');
  const raw = proEcn.commissionBreakdown?.forexCfds ?? '';
  const match = /\$(\d+(?:\.\d+)?)\s*round turn/i.exec(raw);
  return match ? Number.parseFloat(match[1]) : 5;
}

export function getProEcnFxPerSideUsd(): number {
  const proEcn = getAlpariAccount('pro-ecn-mt4-mt5');
  const raw = proEcn.commissionBreakdown?.forexCfds ?? '';
  const match = /\$(\d+(?:\.\d+)?)\s*per lot per side/i.exec(raw);
  return match ? Number.parseFloat(match[1]) : getProEcnFxRoundTurnUsd() / 2;
}

export function getProEcnMetalsPerMillionUsd(): number {
  const proEcn = getAlpariAccount('pro-ecn-mt4-mt5');
  const raw = proEcn.commissionBreakdown?.metalsCfds ?? '';
  const match = /\$(\d+(?:\.\d+)?)/i.exec(raw);
  return match ? Number.parseFloat(match[1]) : 18;
}

export function getAccountContractSpecs(id: string): Record<string, ContractSpecSample> {
  const account = getAlpariAccount(id);
  return (account.contractSpecSamples ?? {}) as unknown as Record<string, ContractSpecSample>;
}

export function getProEcnContractSpecs(): {
  MT4: Record<string, ContractSpecSample>;
  MT5: Record<string, ContractSpecSample>;
} {
  const proEcn = getAlpariAccount('pro-ecn-mt4-mt5');
  return proEcn.contractSpecSamples as unknown as {
    MT4: Record<string, ContractSpecSample>;
    MT5: Record<string, ContractSpecSample>;
  };
}

export function getVerifiedEurusdCosts(): EurusdCostBreakdown[] {
  const stdSpec = getAccountContractSpecs('standard-mt4').EURUSD;
  const ecnSpec = getAccountContractSpecs('ecn-mt4').EURUSD;
  const proMt5Spec = getProEcnContractSpecs().MT5.EURUSD;

  if (
    typeof stdSpec?.minSpreadPoints !== 'number' ||
    typeof ecnSpec?.minSpreadPoints !== 'number' ||
    typeof proMt5Spec?.minSpreadPoints !== 'number'
  ) {
    throw new Error('Verified EURUSD contractSpecSamples are missing numeric minSpreadPoints.');
  }

  const proFxRoundTurnUsd = getProEcnFxRoundTurnUsd();
  const round2 = (value: number): number => Math.round(value * 100) / 100;

  const rawRows = [
    {
      id: 'standard' as const,
      nameFa: 'استاندارد (MT4 و MT5)',
      nameEn: 'Standard MT4 / MT5',
      platformsLabel: 'MT4 / MT5',
      minSpreadPoints: stdSpec.minSpreadPoints,
      commissionCostUsd: 0,
      highlight: false,
    },
    {
      id: 'ecn-mt4' as const,
      nameFa: 'حساب ECN MT4',
      nameEn: 'ECN MT4',
      platformsLabel: 'MT4',
      minSpreadPoints: ecnSpec.minSpreadPoints,
      commissionCostUsd: 0,
      highlight: false,
    },
    {
      id: 'pro-ecn-mt5' as const,
      nameFa: 'حساب Pro ECN MT5',
      nameEn: 'Pro ECN MT5',
      platformsLabel: 'MT5',
      minSpreadPoints: proMt5Spec.minSpreadPoints,
      commissionCostUsd: proFxRoundTurnUsd,
      highlight: true,
    },
  ];

  const baselineTotal = round2(
    rawRows[0].minSpreadPoints * EURUSD_STANDARD_LOT_POINT_USD + rawRows[0].commissionCostUsd,
  );

  return rawRows.map((row) => {
    const spreadCostUsd = round2(row.minSpreadPoints * EURUSD_STANDARD_LOT_POINT_USD);
    const totalCostUsd = round2(spreadCostUsd + row.commissionCostUsd);
    const savingsVsStandardUsd = round2(Math.max(0, baselineTotal - totalCostUsd));
    const savingsVsStandardPct =
      baselineTotal > 0 ? Math.round((savingsVsStandardUsd / baselineTotal) * 100) : 0;

    return {
      ...row,
      spreadPips: Number((row.minSpreadPoints / 10).toFixed(3)),
      spreadCostUsd,
      totalCostUsd,
      savingsVsStandardUsd,
      savingsVsStandardPct,
      spreadBarPct: round2((spreadCostUsd / baselineTotal) * 100),
      commissionBarPct: round2((row.commissionCostUsd / baselineTotal) * 100),
      totalBarPct: round2((totalCostUsd / baselineTotal) * 100),
    };
  });
}

export const DEFAULT_FINDER_INPUT: AccountFinderInput = {
  capital: '100-500',
  style: 'swing',
  platform: 'any',
};

interface BaseAccountProfile {
  name: string;
  nameFa: string;
  platformsLabel: string;
  minDepositUsd: number;
  spreadFrom: string;
  commissionShort: string;
  maxLeverage: string;
  marginCall: string;
  stopOut: string;
  stopOutCaution: boolean;
  islamicAvailable: boolean;
  affiliateSlug: AffiliateSlug;
  ctaLabelFa: string;
}

function buildBaseProfiles(): Record<string, BaseAccountProfile> {
  const micro = getAlpariAccount('micro-mt4');
  const stdMt4 = getAlpariAccount('standard-mt4');
  const stdMt5 = getAlpariAccount('standard-mt5');
  const ecn = getAlpariAccount('ecn-mt4');
  const proEcn = getAlpariAccount('pro-ecn-mt4-mt5');
  const proFxRt = getProEcnFxRoundTurnUsd();

  const numericMin = (val: number | string): number =>
    typeof val === 'number' ? val : Number.parseFloat(String(val)) || 0;

  return {
    'micro-mt4': {
      name: micro.name,
      nameFa: 'حساب میکرو (Micro MT4)',
      platformsLabel: 'MT4',
      minDepositUsd: numericMin(micro.minDepositUsd),
      spreadFrom: micro.spreadFrom,
      commissionShort: micro.commission,
      maxLeverage: micro.maxLeverage,
      marginCall: micro.marginCall,
      stopOut: micro.stopOut,
      stopOutCaution: false,
      islamicAvailable: micro.islamicAvailable,
      affiliateSlug: micro.affiliateSlug as AffiliateSlug,
      ctaLabelFa: 'افتتاح حساب میکرو در آلپاری',
    },
    'standard-mt4-mt5': {
      name: 'Standard MT4 / MT5',
      nameFa: 'حساب استاندارد (MT4 / MT5)',
      platformsLabel: 'MT4 / MT5',
      minDepositUsd: numericMin(stdMt4.minDepositUsd),
      spreadFrom: stdMt4.spreadFrom,
      commissionShort: stdMt4.commission,
      maxLeverage: stdMt4.maxLeverage,
      marginCall: stdMt4.marginCall,
      stopOut: stdMt4.stopOut,
      stopOutCaution: false,
      islamicAvailable: stdMt4.islamicAvailable,
      affiliateSlug: stdMt4.affiliateSlug as AffiliateSlug,
      ctaLabelFa: 'افتتاح حساب استاندارد آلپاری',
    },
    'standard-mt4': {
      name: stdMt4.name,
      nameFa: 'حساب استاندارد MT4',
      platformsLabel: 'MT4',
      minDepositUsd: numericMin(stdMt4.minDepositUsd),
      spreadFrom: stdMt4.spreadFrom,
      commissionShort: stdMt4.commission,
      maxLeverage: stdMt4.maxLeverage,
      marginCall: stdMt4.marginCall,
      stopOut: stdMt4.stopOut,
      stopOutCaution: false,
      islamicAvailable: stdMt4.islamicAvailable,
      affiliateSlug: stdMt4.affiliateSlug as AffiliateSlug,
      ctaLabelFa: 'افتتاح حساب استاندارد MT4',
    },
    'standard-mt5': {
      name: stdMt5.name,
      nameFa: 'حساب استاندارد MT5',
      platformsLabel: 'MT5',
      minDepositUsd: numericMin(stdMt5.minDepositUsd),
      spreadFrom: stdMt5.spreadFrom,
      commissionShort: stdMt5.commission,
      maxLeverage: stdMt5.maxLeverage,
      marginCall: stdMt5.marginCall,
      stopOut: stdMt5.stopOut,
      stopOutCaution: false,
      islamicAvailable: stdMt5.islamicAvailable,
      affiliateSlug: stdMt5.affiliateSlug as AffiliateSlug,
      ctaLabelFa: 'افتتاح حساب استاندارد MT5',
    },
    'ecn-mt4': {
      name: ecn.name,
      nameFa: 'حساب ECN MT4',
      platformsLabel: 'MT4',
      minDepositUsd: numericMin(ecn.minDepositUsd),
      spreadFrom: ecn.spreadFrom,
      commissionShort: ecn.commission,
      maxLeverage: ecn.maxLeverage,
      marginCall: ecn.marginCall,
      stopOut: ecn.stopOut,
      stopOutCaution: false,
      islamicAvailable: ecn.islamicAvailable,
      affiliateSlug: ecn.affiliateSlug as AffiliateSlug,
      ctaLabelFa: 'افتتاح حساب ECN آلپاری',
    },
    'pro-ecn-mt4-mt5': {
      name: 'Pro ECN MT4 / MT5',
      nameFa: 'حساب Pro ECN (MT4 / MT5)',
      platformsLabel: 'MT4 / MT5',
      minDepositUsd: numericMin(proEcn.minDepositUsd),
      spreadFrom: proEcn.spreadFrom,
      commissionShort: isolateDollar(`$${proFxRt} رفت‌وبرگشت در هر لات فارکس`),
      maxLeverage: proEcn.maxLeverage,
      marginCall: proEcn.marginCall,
      stopOut: proEcn.stopOut,
      stopOutCaution: true,
      islamicAvailable: proEcn.islamicAvailable,
      affiliateSlug: proEcn.affiliateSlug as AffiliateSlug,
      ctaLabelFa: 'افتتاح حساب Pro ECN آلپاری',
    },
    'pro-ecn-mt4': {
      name: 'Pro ECN MT4',
      nameFa: 'حساب Pro ECN MT4',
      platformsLabel: 'MT4',
      minDepositUsd: numericMin(proEcn.minDepositUsd),
      spreadFrom: proEcn.spreadFrom,
      commissionShort: isolateDollar(`$${proFxRt} رفت‌وبرگشت در هر لات فارکس`),
      maxLeverage: proEcn.maxLeverage,
      marginCall: proEcn.marginCall,
      stopOut: proEcn.stopOut,
      stopOutCaution: true,
      islamicAvailable: proEcn.islamicAvailable,
      affiliateSlug: proEcn.affiliateSlug as AffiliateSlug,
      ctaLabelFa: 'افتتاح حساب Pro ECN MT4',
    },
    'pro-ecn-mt5': {
      name: 'Pro ECN MT5',
      nameFa: 'حساب Pro ECN MT5',
      platformsLabel: 'MT5',
      minDepositUsd: numericMin(proEcn.minDepositUsd),
      spreadFrom: proEcn.spreadFrom,
      commissionShort: isolateDollar(`$${proFxRt} رفت‌وبرگشت در هر لات فارکس`),
      maxLeverage: proEcn.maxLeverage,
      marginCall: proEcn.marginCall,
      stopOut: proEcn.stopOut,
      stopOutCaution: true,
      islamicAvailable: proEcn.islamicAvailable,
      affiliateSlug: proEcn.affiliateSlug as AffiliateSlug,
      ctaLabelFa: 'افتتاح حساب Pro ECN MT5',
    },
  };
}

export function recommendAlpariAccount(input: AccountFinderInput): AccountRecommendation {
  const profiles = buildBaseProfiles();
  const costs = getVerifiedEurusdCosts();
  const stdCost = costs.find((c) => c.id === 'standard')!;
  const ecnCost = costs.find((c) => c.id === 'ecn-mt4')!;
  const proCost = costs.find((c) => c.id === 'pro-ecn-mt5')!;
  const proFxRt = getProEcnFxRoundTurnUsd();
  const stdProfile = profiles['standard-mt4'];
  const ecnProfile = profiles['ecn-mt4'];
  const proProfile = profiles['pro-ecn-mt5'];
  const microMin = profiles['micro-mt4'].minDepositUsd;
  const stdMin = stdProfile.minDepositUsd;
  const ecnMin = ecnProfile.minDepositUsd;
  const proMin = proProfile.minDepositUsd;
  const stdSwap = getAlpariAccount('standard-mt4').swapFreeAllowance;
  const swapNormalDays = toPersianDigits(stdSwap?.fxGoldNormalDays ?? 3);
  const swapEnhancedDays = toPersianDigits(stdSwap?.fxGoldEnhancedDays ?? 30);
  const swapTier = stdSwap?.enhancedMinTier ?? 'Gold';
  const dmrNewsCap = alpariData.operations.leverageDmr.newsCap;

  const makeResult = (
    profileKey: keyof typeof profiles,
    reasonFa: string,
    riskWarningFa: string,
    runnerUpNameFa: string,
    runnerUpNoteFa: string,
  ): AccountRecommendation => {
    const p = profiles[profileKey];
    return {
      profileKey,
      ...p,
      reasonFa: isolateDollar(reasonFa),
      riskWarningFa: isolateDollar(riskWarningFa),
      runnerUpNameFa,
      runnerUpNoteFa: isolateDollar(runnerUpNoteFa),
      ctaHref: `/go/${p.affiliateSlug}?src=accounts-finder`,
    };
  };

  // Platform MT5 explicitly rules out MT4-only accounts (Micro MT4 & ECN MT4)
  if (input.platform === 'mt5') {
    if (input.capital === '500-plus' && input.style === 'scalp') {
      return makeResult(
        'pro-ecn-mt5',
        `روی متاتریدر ۵، Pro ECN با اسپرد خام از ${proProfile.spreadFrom} و هزینه $${proCost.totalCostUsd.toFixed(2)} در ۱ لات EURUSD (صرفه‌جویی $${proCost.savingsVsStandardUsd.toFixed(2)} نسبت به استاندارد) کم‌هزینه‌ترین انتخاب اسکالپ و دسترسی به CFD سهام و ETF است.`,
        `کال‌مارجین ${proProfile.marginCall} و استاپ‌اوت ${proProfile.stopOut} در Pro ECN سخت‌گیرانه‌تر از سایر حساب‌هاست و سقف لوریج به ${proProfile.maxLeverage} محدود می‌شود.`,
        'حساب استاندارد MT5',
        `بدون کمیسیون و با استاپ‌اوت آرام‌تر ${stdProfile.stopOut} برای معامله‌گرانی که حاشیه مارجین بیشتری می‌خواهند.`,
      );
    }

    if (input.capital === '30-100') {
      return makeResult(
        'standard-mt5',
        `حساب سنتی Micro فقط روی MT4 عرضه می‌شود؛ بنابراین کم‌هزینه‌ترین حساب فعال روی MT5 حساب Standard MT5 با شروع $${stdMin}، بدون کمیسیون و همراه با حساب اسلامی است.`,
        `اگر سرمایه شروع شما کمتر از $${stdMin} است، روی MT5 حسابی فعال نیست و باید از Micro MT4 (شروع از $${microMin}) روی متاتریدر ۴ استفاده کنید.`,
        'حساب میکرو MT4',
        `تنها گزینه فعال برای سرمایه زیر $${stdMin} (شروع از $${microMin} معادل ${microMin * 100} سنت روی MT4).`,
      );
    }

    if (input.capital === '100-500' && input.style === 'scalp') {
      return makeResult(
        'standard-mt5',
        `چون ECN فقط روی MT4 فعال است و Pro ECN حداقل $${proMin} واریز می‌خواهد، در بازه $${stdMin} تا $${proMin} روی MT5 تنها گزینه در دسترس Standard MT5 (بدون کمیسیون، لوریج تا ${stdProfile.maxLeverage} و استاپ‌اوت ${stdProfile.stopOut}) است.`,
        `کف هزینه ۱ لات EURUSD در استاندارد $${stdCost.totalCostUsd.toFixed(2)} است؛ برای اسکالپ حرفه‌ای روی MT5 پس از رسیدن سرمایه به $${proMin} به Pro ECN MT5 بروید.`,
        'حساب Pro ECN MT5',
        `با واریز $${proMin}، اسپرد خام از ${proProfile.spreadFrom} و کف هزینه $${proCost.totalCostUsd.toFixed(2)} در هر لات EURUSD را فعال می‌کند.`,
      );
    }

    if (input.capital === '500-plus' && input.style === 'swing') {
      return makeResult(
        'standard-mt5',
        `برای معاملات روزانه و سوئینگ روی MT5، حساب Standard MT5 با ساختار ساده بدون کمیسیون، استاپ‌اوت ${stdProfile.stopOut}، حساب اسلامی و بالاترین امتیاز پاداش انتخاب مطمئن‌تری است.`,
        `اگر حجم معاملات ماهانه شما بالاست، هزینه ۱ لات EURUSD در استاندارد $${stdCost.totalCostUsd.toFixed(2)} است که از Pro ECN MT5 ($${proCost.totalCostUsd.toFixed(2)}) بیشتر است.`,
        'حساب Pro ECN MT5',
        `مناسب در صورتی که حجم معاملاتتان بالاست و با استاپ‌اوت ${proProfile.stopOut} و کمیسیون مجزا مشکلی ندارید.`,
      );
    }

    return makeResult(
      'standard-mt5',
      `برای شروع منظم و معاملات روزانه روی MT5، حساب Standard MT5 با حداقل $${stdMin}، بدون کمیسیون، امکان حساب دمو و حساب اسلامی متعادل‌ترین گزینه است.`,
      `دوره معافیت حساب اسلامی در استاندارد نامحدود نیست (${swapNormalDays} روز عادی و تا ${swapEnhancedDays} روز در سطح ${swapTier} به بالا برای فارکس و طلا).`,
      'حساب Pro ECN MT5',
      `برای زمان ارتقا به سرمایه $${proMin}+ و معاملات پرحجم با اسپرد خام.`,
    );
  }

  // Capital $30-$100 on MT4 or Any
  if (input.capital === '30-100') {
    const styleReasons: Record<TradingStyle, string> = {
      beginner: `با $${microMin} (معادل ${microMin * 100} سنت در ترمینال) می‌توانید با ریسک دلاری بسیار کم در بازار واقعی تمرین کنید و جایگزین رسمی حساب متوقف‌شده Nano است.`,
      swing: `برای سرمایه زیر $${stdMin}، تنها حساب فعال آلپاری Micro MT4 است که حجم قراردادهای کوچک‌تری دارد و ریسک معاملات روزانه را کنترل‌پذیر نگه می‌دارد.`,
      scalp: `در بازه $${microMin} تا $${stdMin} تنها حساب قابل افتتاح Micro MT4 است؛ برای اسکالپ جدی‌تر بهتر است پس از رسیدن سرمایه به $${ecnMin} به ECN MT4 ارتقا دهید.`,
    };
    return makeResult(
      'micro-mt4',
      styleReasons[input.style],
      `حساب Micro MT4 فاقد نسخه دمو، بدون قابلیت حساب اسلامی (سواپ‌فری) و خارج از برنامه پاداش Alpari Rewards و بونوس ${alpariData.offersAndRewards.welcomeBonus.code} است.`,
      'حساب استاندارد MT4',
      `با افزایش سرمایه به $${stdMin}، دسترسی به حساب اسلامی، نسخه دمو، لوریج ${stdProfile.maxLeverage} و برنامه پاداش باز می‌شود.`,
    );
  }

  // Capital $100-$500 on MT4 or Any
  if (input.capital === '100-500') {
    if (input.style === 'scalp') {
      return makeResult(
        'ecn-mt4',
        `حساب ECN MT4 با اسپرد از ${ecnProfile.spreadFrom}، بدون کمیسیون (حتی روی رمزارزها) و استاپ‌اوت ${ecnProfile.stopOut}، هزینه ۱ لات EURUSD را به $${ecnCost.totalCostUsd.toFixed(2)} می‌رساند (نصف هزینه استاندارد).`,
        `حداقل واریز ECN MT4 برابر $${ecnMin} است و این حساب منحصراً روی MT4 ارائه می‌شود؛ اگر بودجه شما بین $${stdMin} تا $${ecnMin - 1} است با Standard شروع کنید.`,
        input.platform === 'mt4' ? 'حساب استاندارد MT4' : 'حساب استاندارد (MT4 / MT5)',
        `مناسب اگر سرمایه شروع شما زیر $${ecnMin} است یا به پلتفرم MT5 نیاز دارید.`,
      );
    }

    const stdKey = input.platform === 'mt4' ? 'standard-mt4' : 'standard-mt4-mt5';
    if (input.style === 'beginner') {
      return makeResult(
        stdKey,
        `بهترین شروع منظم بدون پیچیدگی کمیسیون: با $${stdMin} به حساب دمو، حساب اسلامی، استاپ‌اوت ${stdProfile.stopOut} و بیشترین نرخ امتیاز پاداش آلپاری دسترسی دارید.`,
        `لوریج تا ${stdProfile.maxLeverage} ثابت نیست و در زمان اخبار مهم اقتصادی و ساعات پایانی هفته به ${dmrNewsCap} (و برای طلا و نفت تا 1:100) کاهش می‌یابد.`,
        'حساب میکرو MT4',
        `اگر می‌خواهید بخش کوچکی از سرمایه را با $${microMin} به‌صورت سنتی تمرین کنید.`,
      );
    }

    return makeResult(
      stdKey,
      `متعادل‌ترین انتخاب برای معاملات روزانه و سوئینگ: بدون کمیسیون جداگانه، استاپ‌اوت ${stdProfile.stopOut}، قابلیت حساب اسلامی (${swapNormalDays} تا ${swapEnhancedDays} روز) و بالاترین امتیاز در برنامه Alpari Rewards.`,
      `کف هزینه ۱ لات EURUSD در استاندارد $${stdCost.totalCostUsd.toFixed(2)} است؛ اگر سرمایه شما حداقل $${ecnMin} است و با MT4 کار می‌کنید، ECN MT4 به‌صرفه‌تر است.`,
      'حساب ECN MT4',
      `با حداقل $${ecnMin} روی MT4، بدون کمیسیون هزینه معامله را تا $${ecnCost.savingsVsStandardUsd.toFixed(2)} در هر لات کاهش می‌دهد.`,
    );
  }

  // Capital $500+ on MT4 or Any
  if (input.style === 'scalp') {
    const proKey = input.platform === 'mt4' ? 'pro-ecn-mt4' : 'pro-ecn-mt4-mt5';
    return makeResult(
      proKey,
      `کمترین هزینه معاملاتی برای اسکالپ و حجم بالا: اسپرد خام از ${proProfile.spreadFrom} + کمیسیون مشخص ($${proFxRt} رفت‌وبرگشت در فارکس) که هزینه ۱ لات EURUSD در MT5 را به $${proCost.totalCostUsd.toFixed(2)} می‌رساند.`,
      `استاپ‌اوت ${proProfile.stopOut} و کال‌مارجین ${proProfile.marginCall} در Pro ECN سخت‌گیرانه‌تر از سایر حساب‌هاست و سقف لوریج ${proProfile.maxLeverage} است؛ در MT4 کل کمیسیون هنگام باز شدن پوزیشن کسر می‌شود.`,
      'حساب ECN MT4',
      `اگر استاپ‌اوت ${ecnProfile.stopOut} و حذف محاسبه کمیسیون برایتان اولویت دارد (هزینه EURUSD برابر $${ecnCost.totalCostUsd.toFixed(2)}).`,
    );
  }

  if (input.style === 'swing') {
    return makeResult(
      'ecn-mt4',
      `برای سرمایه $${proMin}+ با سبک روزانه و سوئینگ، ECN MT4 تعادل ایده‌آلی میان هزینه پایین ($${ecnCost.totalCostUsd.toFixed(2)} در ۱ لات EURUSD)، بدون کمیسیون بودن و استاپ‌اوت آرام ${ecnProfile.stopOut} می‌سازد.`,
      `این حساب فقط روی MT4 فعال است؛ اگر به پلتفرم MT5 یا CFD سهام و ETF نیاز دارید، Standard MT5 یا Pro ECN MT5 را انتخاب کنید.`,
      input.platform === 'mt4' ? 'حساب Pro ECN MT4' : 'حساب Pro ECN (MT4 / MT5)',
      `برای دسترسی به اسپرد خام از ${proProfile.spreadFrom} و سهام/ETF در MT5 (با استاپ‌اوت ${proProfile.stopOut}).`,
    );
  }

  const stdKey = input.platform === 'mt4' ? 'standard-mt4' : 'standard-mt4-mt5';
  return makeResult(
    stdKey,
    `حتی با سرمایه $${proMin}+، اگر در حال یادگیری هستید ساختار ساده بدون کمیسیون، استاپ‌اوت ${stdProfile.stopOut} و امکان تمرین هم‌زمان روی دمو در حساب استاندارد امن‌ترین شروع است.`,
    `در توافق‌نامه آلپاری محافظت از موجودی منفی (NBP) تضمین نشده است؛ بنابراین در شروع با حجم کوچک و حد ضرر مشخص معامله کنید.`,
    'حساب ECN MT4',
    `پس از تثبیت استراتژی، با انتقال به ECN MT4 می‌توانید هزینه اسپرد را تقریباً نصف کنید.`,
  );
}

export interface CompactFinderProfile {
  nameFa: string;
  platformsLabel: string;
  minDepositUsd: number;
  spreadFrom: string;
  maxLeverage: string;
  stopOut: string;
  stopOutCaution: boolean;
  ctaHref: string;
  ctaLabelFa: string;
}

export interface CompactFinderCopy {
  reasonFa: string;
  riskWarningFa: string;
  runnerUpNameFa: string;
  runnerUpNoteFa: string;
}

export interface CompactFinderPayload {
  profiles: CompactFinderProfile[];
  copies: CompactFinderCopy[];
  map: Record<string, [number, number]>;
}

const CAPITALS: CapitalTier[] = ['30-100', '100-500', '500-plus'];
const STYLES: TradingStyle[] = ['beginner', 'swing', 'scalp'];
const PLATFORMS: PlatformPref[] = ['any', 'mt4', 'mt5'];

export function buildFinderPayload(): CompactFinderPayload {
  const profiles: CompactFinderProfile[] = [];
  const profileIndex = new Map<string, number>();
  const copies: CompactFinderCopy[] = [];
  const copyIndex = new Map<string, number>();
  const map: Record<string, [number, number]> = {};

  for (const capital of CAPITALS) {
    for (const style of STYLES) {
      for (const platform of PLATFORMS) {
        const key = `${capital}|${style}|${platform}`;
        const rec = recommendAlpariAccount({ capital, style, platform });

        const pObj: CompactFinderProfile = {
          nameFa: rec.nameFa,
          platformsLabel: rec.platformsLabel,
          minDepositUsd: rec.minDepositUsd,
          spreadFrom: rec.spreadFrom,
          maxLeverage: rec.maxLeverage,
          stopOut: rec.stopOut,
          stopOutCaution: rec.stopOutCaution,
          ctaHref: rec.ctaHref,
          ctaLabelFa: rec.ctaLabelFa,
        };
        const pKey = JSON.stringify(pObj);
        let pIdx = profileIndex.get(pKey);
        if (pIdx === undefined) {
          pIdx = profiles.length;
          profiles.push(pObj);
          profileIndex.set(pKey, pIdx);
        }

        const cObj: CompactFinderCopy = {
          reasonFa: rec.reasonFa,
          riskWarningFa: rec.riskWarningFa,
          runnerUpNameFa: rec.runnerUpNameFa,
          runnerUpNoteFa: rec.runnerUpNoteFa,
        };
        const cKey = JSON.stringify(cObj);
        let cIdx = copyIndex.get(cKey);
        if (cIdx === undefined) {
          cIdx = copies.length;
          copies.push(cObj);
          copyIndex.set(cKey, cIdx);
        }

        map[key] = [pIdx, cIdx];
      }
    }
  }

  return { profiles, copies, map };
}

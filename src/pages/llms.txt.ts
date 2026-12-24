import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import alpariData from '../data/alpari.json';
import { SITE, normalizeCanonicalUrl } from '../data/site';

export const prerender = true;

const formatDateIso = (date: Date): string => date.toISOString().slice(0, 10);

export const GET: APIRoute = async ({ site }) => {
  const siteBase = site ?? SITE.url;
  const origin = new URL(siteBase).origin;

  const guides = (await getCollection('guides'))
    .filter((entry) => !entry.data.draft && !entry.data.noindex)
    .sort((a, b) => b.data.updatedDate.getTime() - a.data.updatedDate.getTime());

  const comparisons = (await getCollection('comparisons'))
    .filter((entry) => !entry.data.draft && !entry.data.noindex)
    .sort((a, b) => b.data.updatedDate.getTime() - a.data.updatedDate.getTime());

  const { methodology } = alpariData.meta;
  const { regulation } = alpariData;
  const sourceEntries = Object.entries(alpariData.sources);

  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.defaultDescription}`,
    '',
    `- Canonical Site: ${origin}/`,
    `- Language: ${SITE.hreflang} (Persian, RTL)`,
    `- Independence Notice: Independent educational and analytical resource; NOT the official Alpari website.`,
    `- Data Verification Status: ${alpariData.meta.verificationStatus} (lastVerified: ${alpariData.meta.lastVerified})`,
    '',
    '## Verification Methodology & Boundaries',
    `- Verification Model: ${methodology.verificationModel}`,
    `- Live Account Testing: ${methodology.liveAccountTesting ? 'true' : 'false'} (all specifications are sourced strictly from public regulatory registries, official Alpari EN/FA documentation, and verified official channels — never fabricated live-account test claims).`,
    `- Conflict Resolution Order: ${methodology.conflictResolutionRule}`,
    `- Editorial & Corrections Policy: ${normalizeCanonicalUrl('/editorial-policy', origin)}`,
    '',
    '## Regulatory & Entity Facts',
    `- Operating Entity (per alpari.com/en/ & alpari.com/fa/): ${regulation.operatingEntity} (Incorporation No.: ${regulation.incorporationNumber})`,
    `- Claimed Regulator & License: ${regulation.regulator} — License ${regulation.licenseNumber}`,
    `- Jurisdiction Risk Tier: ${regulation.jurisdictionTier} (offshore, non-Tier-1; no statutory FCA/CySEC-style investor compensation scheme)`,
    `- Public Registry Entity Check (${regulation.registryEntityDiscrepancy.status}): ${regulation.registryEntityDiscrepancy.noteFa}`,
    `- Official License Certificate PDF (${regulation.licenseCertificatePdf.officialSealDate}): ${regulation.licenseCertificatePdf.fileName} — ${regulation.licenseCertificatePdf.companyName} | Reg: ${regulation.licenseCertificatePdf.registrationNo} | License: ${regulation.licenseCertificatePdf.licenseNo} | Initial Issue: ${regulation.licenseCertificatePdf.initialIssueDate} | Authorized Capital: $${regulation.licenseCertificatePdf.authorizedCapitalUsd.toLocaleString('en-US')} | expiryDatePrinted: ${regulation.licenseCertificatePdf.expiryDatePrinted}`,
    `- Comoros Central Bank Notice (${regulation.centralBankWarning.publishedDate}): ${regulation.centralBankWarning.noteFa}`,
    `- Financial Commission Membership: ${regulation.financialCommission.status} (effective ${regulation.financialCommission.effectiveDate}, announced ${regulation.financialCommission.announcementDate}; compensationFundActive: ${regulation.financialCommission.compensationFundActive ? 'true' : 'false'}) — ${regulation.financialCommission.noteFa}`,
    '',
    '## Registration, KYC & Iran Eligibility',
    `- Iran Status: restricted=${regulation.restrictedCountries.iranRestricted} | explicitlyEligibleInWelcomeBonus2026=${regulation.restrictedCountries.iranExplicitlyEligibleInBonusTerms}`,
    `- Minimum Age: ${alpariData.onboardingAndKyc.minimumAge} | KYC Mandatory Before Deposit: ${alpariData.onboardingAndKyc.kycMandatoryBeforeDeposit}`,
    `- Accepted IDs: ${alpariData.onboardingAndKyc.acceptedIdentityDocuments.join(', ')} | Usual Review: ${alpariData.onboardingAndKyc.typicalVerificationMinutes}m (max ${alpariData.onboardingAndKyc.maxVerificationHours}h) | Max Upload: ${alpariData.onboardingAndKyc.uploadMaxSizeMb}MB`,
    `- Profile Closure: irreversible=${alpariData.onboardingAndKyc.profileClosureIrreversible} | closedEmailPhoneReusable=${alpariData.onboardingAndKyc.closedEmailPhoneReusable}`,
    '',
    '## Deposits, Withdrawals & Non-Trading Fees',
    `- Crypto (${alpariData.fundingAndWithdrawals.crypto.supportedCoins.join(', ')}): Alpari Fee ${alpariData.fundingAndWithdrawals.crypto.alpariFeePercent}% | Processing ${alpariData.fundingAndWithdrawals.crypto.processingTimeHours}h | Min $${alpariData.fundingAndWithdrawals.crypto.minTransactionUsd} | Max Deposit $${alpariData.fundingAndWithdrawals.crypto.maxDepositPerTxUsd} | Max Withdrawal $${alpariData.fundingAndWithdrawals.crypto.maxWithdrawalPerTxUsd} | walletVerificationRequired=${alpariData.fundingAndWithdrawals.crypto.walletVerificationRequired}`,
    `- TC Pay (TopChange): Withdrawal Fee ${alpariData.fundingAndWithdrawals.tcPay.withdrawalFee} | First-Time Test Deposit: $${alpariData.fundingAndWithdrawals.tcPay.firstTimeTestDepositUsd}`,
    `- Policies: thirdPartyPaymentsAllowed=${alpariData.fundingAndWithdrawals.thirdPartyPaymentsAllowed} | closedLoopPolicy=${alpariData.fundingAndWithdrawals.closedLoopPolicy} | withdrawalRequests24x7=${alpariData.fundingAndWithdrawals.withdrawalRequests24x7}`,
    `- Non-Trading Fees: Inactivity ${alpariData.fundingAndWithdrawals.nonTradingFees.inactivityFeeAmount} (${alpariData.fundingAndWithdrawals.nonTradingFees.inactivityFeeCurrencies.join('/')})/month after ${alpariData.fundingAndWithdrawals.nonTradingFees.inactivityTriggerMonths} months | No-Trading Withdrawal Fee: ${alpariData.fundingAndWithdrawals.nonTradingFees.noTradingWithdrawalFeePercent}%`,
    '',
    '## Active Promotions & Alpari Rewards',
    `- Welcome Bonus (${alpariData.offersAndRewards.welcomeBonus.code}): ${alpariData.offersAndRewards.welcomeBonus.matchPercent}% match up to $${alpariData.offersAndRewards.welcomeBonus.maxCreditUsd} (non-withdrawable trading credit; valid ${alpariData.offersAndRewards.welcomeBonus.creditValidityDays}d; ${alpariData.offersAndRewards.welcomeBonus.promotionStartDate} to ${alpariData.offersAndRewards.welcomeBonus.promotionEndDate}; withdrawal cancels credit; Micro & PAMM excluded)`,
    `- Alpari Rewards: eligible=${alpariData.offersAndRewards.alpariRewards.eligibleAccounts.join(', ')} | rate=${alpariData.offersAndRewards.alpariRewards.pointsPerUsd} Reward Points = $1 USD | expiry=${alpariData.offersAndRewards.alpariRewards.rewardPointsExpiryMonths} months | activation=${alpariData.offersAndRewards.alpariRewards.manualActivationPath}`,
    '',
    '## Account Limits & Protections',
    `- Max Live Accounts: ${alpariData.tradingLimitsAndProtections.maxLiveAccountsPerProfile} | Max Demo Accounts: ${alpariData.tradingLimitsAndProtections.maxDemoAccountsPerProfile} | Demo Max Funds: $${alpariData.tradingLimitsAndProtections.demoVirtualFundsMaxUsd} | Demo Auto-Delete: ${alpariData.tradingLimitsAndProtections.demoAutoDeleteInactiveDays} days inactive`,
    `- Negative Balance Protection Guaranteed: ${alpariData.tradingLimitsAndProtections.negativeBalanceProtectionGuaranteed} | PAMM Available: ${alpariData.tradingLimitsAndProtections.pammAvailable}`,
    '',
    '## Verified Operational & Support Facts',
    `- Official Persian Redirect Domain: ${alpariData.operations.officialPersianRedirectDomain} (from alpari.com/fa/)`,
    `- Official Persian Telegram Channel (Footer): ${alpariData.operations.supportChannels.officialPersianTelegramChannel}`,
    `- Official Telegram Support Bots: ${alpariData.operations.supportChannels.officialTelegramBotContactUs} (Contact Us) | ${alpariData.operations.supportChannels.officialTelegramBotLiveChat} (Live Chat Widget)`,
    `- IB Partner Assignment Window: ${alpariData.operations.ibChangeWindow.windowHours} hours post-registration — ${alpariData.operations.ibChangeWindow.noteFa}`,
    `- Verified Live Servers: Standard MT4 (${alpariData.operations.servers.live.standardMt4.join(', ')}), Standard/Pro ECN MT5 (${alpariData.operations.servers.live.standardMt5.join(', ')}), ECN MT4 (${alpariData.operations.servers.live.ecnMt4.join(', ')}), Pro ECN MT4 (${alpariData.operations.servers.live.proEcnMt4.join(', ')}) — Micro MT4 server listed: ${alpariData.operations.servers.microMt4ServerListed ? 'true' : 'false'}`,
    '',
    '## Core Topical Clusters',
    '- Accounts & Specifications (`accounts`): Micro MT4, Standard MT4/MT5, ECN MT4, Pro ECN MT4/MT5, and discontinued legacy Nano MT4.',
    '- Gold & Forex Costs (`costs`): Official contract spreads, ECN/Pro ECN commissions, swap fees, and deterministic all-in trading cost breakdowns.',
    '- Pre-Signup Regulation, Registration, KYC & Iran Deposits (`signup-deposit`): Regulatory verification, onboarding, Iranian KYC, and local payment rails.',
    '- Net-Melli & Platform Access (`access-platforms`): MT4/MT5 connectivity, cabinet access, server configuration, and official support verification.',
    '- Cashback & Comparisons (`cashback`, `comparisons`): Rebates, Alpari Rewards, and head-to-head Alpari vs. competitor reviews.',
    '',
    '## Alpari Account Specifications Summary (SSOT: src/data/alpari.json)',
    ...alpariData.accounts.map(
      (acc) =>
        `- ${acc.name} (${acc.nameFa}) | status: ${acc.status} | minDepositUsd: ${acc.minDepositUsd} | spreadFrom: ${acc.spreadFrom} (${acc.spreadBasis}) | commission: ${acc.commission} | maxLeverage: ${acc.maxLeverage} | marginCall/stopOut: ${acc.marginCall}/${acc.stopOut} | islamicAvailable: ${acc.islamicAvailable} | rewardsEligible: ${acc.rewardsEligible} | platforms: ${acc.platforms.join(', ')}`,
    ),
    '',
    '## Official Source Registry',
    ...sourceEntries.map(
      ([id, src]) =>
        `- ${id} | tier: ${src.tier} | status: ${src.status} | lang: ${src.language} | lastChecked: ${src.lastChecked} | url: ${src.url} — ${src.titleFa}`,
    ),
    '',
    '## Recent Official Changelog',
    ...alpariData.changelog.map(
      (item) =>
        `- [${item.date}] (${item.category} | sourceRef: ${item.sourceRef}) ${item.summaryFa}`,
    ),
    '',
    '## Live Hub & Trust Routes',
    `- Home Hub: ${normalizeCanonicalUrl('/', origin)}`,
    `- Guides Hub: ${normalizeCanonicalUrl('/guides', origin)}`,
    `- Comparisons Hub: ${normalizeCanonicalUrl('/comparisons', origin)}`,
    `- About: ${normalizeCanonicalUrl('/about', origin)}`,
    `- Editorial Policy & Verification: ${normalizeCanonicalUrl('/editorial-policy', origin)}`,
    `- Affiliate Disclosure: ${normalizeCanonicalUrl('/affiliate-disclosure', origin)}`,
    `- Contact & Error Reporting: ${normalizeCanonicalUrl('/contact', origin)}`,
    '',
    '## Live Interactive Tools',
    `- [ماشین‌حساب اسپرد و کمیسیون آلپاری](${normalizeCanonicalUrl('/tools/spread-commission-calculator', origin)}): Interactive comparison of total trading cost (spread + Pro ECN commission) across Standard, ECN MT4, and Pro ECN using official Alpari contract specifications (includes custom live MT4/MT5 spread override and both metals $18/M scenarios).`,
    '',
    '## Published Guides',
    ...(guides.length > 0
      ? guides.map(
          (entry) =>
            `- [${entry.data.title}](${normalizeCanonicalUrl(`/guides/${entry.id}`, origin)}): ${entry.data.description} (cluster: ${entry.data.cluster} | updatedDate: ${formatDateIso(entry.data.updatedDate)} | lastVerified: ${formatDateIso(entry.data.lastVerified)} | scope: ${entry.data.verificationScope} | sources: ${entry.data.sources.length})`,
        )
      : [`- No guides published yet; live guides hub is available at ${normalizeCanonicalUrl('/guides', origin)}.`]),
    '',
    '## Published Comparisons',
    ...(comparisons.length > 0
      ? comparisons.map(
          (entry) =>
            `- [${entry.data.title}](${normalizeCanonicalUrl(`/comparisons/${entry.id}`, origin)}): ${entry.data.description} (cluster: ${entry.data.cluster} | updatedDate: ${formatDateIso(entry.data.updatedDate)} | lastVerified: ${formatDateIso(entry.data.lastVerified)} | scope: ${entry.data.verificationScope} | sources: ${entry.data.sources.length})`,
        )
      : [`- No comparisons published yet; live comparisons hub is available at ${normalizeCanonicalUrl('/comparisons', origin)}.`]),
    '',
    '## Crawling & Redirect Policy',
    '- Outbound broker affiliate redirects under `/go/*` are marked `noindex, nofollow` and excluded from XML sitemaps.',
  ];

  return new Response(`${lines.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

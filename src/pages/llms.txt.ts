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
    `- Operating Entity (per alpari.com/en/): ${regulation.operatingEntity} (Incorporation No.: ${regulation.incorporationNumber})`,
    `- Claimed Regulator & License: ${regulation.regulator} — License ${regulation.licenseNumber}`,
    `- Jurisdiction Risk Tier: ${regulation.jurisdictionTier} (offshore, non-Tier-1; no statutory FCA/CySEC-style investor compensation scheme)`,
    `- Public Registry Entity Check (${regulation.registryEntityDiscrepancy.status}): ${regulation.registryEntityDiscrepancy.noteFa}`,
    `- Financial Commission Membership: ${regulation.financialCommission.status} (effective ${regulation.financialCommission.effectiveDate}; compensationFundActive: ${regulation.financialCommission.compensationFundActive ? 'true' : 'false'}) — ${regulation.financialCommission.noteFa}`,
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
        `- ${acc.name} (${acc.nameFa}) | status: ${acc.status} | minDepositUsd: ${acc.minDepositUsd} | spreadFrom: ${acc.spreadFrom} (${acc.spreadBasis}) | commission: ${acc.commission} | maxLeverage: ${acc.maxLeverage} | marginCall/stopOut: ${acc.marginCall}/${acc.stopOut} | platforms: ${acc.platforms.join(', ')}`,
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
    '## Published Guides',
    ...(guides.length > 0
      ? guides.map(
          (entry) =>
            `- [${entry.data.title}](${normalizeCanonicalUrl(`/guides/${entry.id}`, origin)}): ${entry.data.description} (lastVerified: ${formatDateIso(entry.data.lastVerified)} | scope: ${entry.data.verificationScope} | sources: ${entry.data.sources.length})`,
        )
      : ['- No guides published yet (Phase 0 bootstrap complete; guides scheduled for Phase 2).']),
    '',
    '## Published Comparisons',
    ...(comparisons.length > 0
      ? comparisons.map(
          (entry) =>
            `- [${entry.data.title}](${normalizeCanonicalUrl(`/comparisons/${entry.id}`, origin)}): ${entry.data.description} (lastVerified: ${formatDateIso(entry.data.lastVerified)} | scope: ${entry.data.verificationScope} | sources: ${entry.data.sources.length})`,
        )
      : ['- No comparisons published yet (Phase 0 bootstrap complete; comparisons scheduled for Phase 2).']),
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

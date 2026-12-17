import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import alpariData from '../data/alpari.json';
import { SITE, normalizeCanonicalUrl } from '../data/site';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const siteBase = site ?? SITE.url;
  const origin = new URL(siteBase).origin;

  const guides = (await getCollection('guides'))
    .filter((entry) => !entry.data.draft && !entry.data.noindex)
    .sort((a, b) => b.data.updatedDate.getTime() - a.data.updatedDate.getTime());

  const comparisons = (await getCollection('comparisons'))
    .filter((entry) => !entry.data.draft && !entry.data.noindex)
    .sort((a, b) => b.data.updatedDate.getTime() - a.data.updatedDate.getTime());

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
    '## Core Topical Clusters',
    '- Accounts & Specifications (`accounts`): Standard MT4/MT5, ECN MT4, Pro ECN MT4/MT5, and discontinued legacy Nano MT4.',
    '- Gold & Forex Costs (`costs`): Real spreads, ECN commissions, swap fees, and all-in trading cost breakdowns.',
    '- Registration, KYC & Iran Deposits (`signup-deposit`): Onboarding, Iranian verification, and local payment rails.',
    '- Net-Melli & Platform Access (`access-platforms`): MT4/MT5 connectivity, cabinet access, and server configuration.',
    '- Cashback & Comparisons (`cashback`, `comparisons`): Rebates and head-to-head Alpari vs. competitor reviews.',
    '',
    '## Alpari Account Specifications Summary (SSOT: src/data/alpari.json)',
    ...alpariData.accounts.map(
      (acc) =>
        `- ${acc.name} (${acc.nameFa}) | status: ${acc.status} | minDepositUsd: ${acc.minDepositUsd} | spreadFrom: ${acc.spreadFrom} | commission: ${acc.commission} | maxLeverage: ${acc.maxLeverage} | platforms: ${acc.platforms.join(', ')}`,
    ),
    '',
    '## Published Guides',
    ...(guides.length > 0
      ? guides.map(
          (entry) =>
            `- [${entry.data.title}](${normalizeCanonicalUrl(`/guides/${entry.id}`, origin)}): ${entry.data.description}`,
        )
      : ['- No guides published yet (Phase 0 bootstrap complete; guides scheduled for Phase 2).']),
    '',
    '## Published Comparisons',
    ...(comparisons.length > 0
      ? comparisons.map(
          (entry) =>
            `- [${entry.data.title}](${normalizeCanonicalUrl(`/comparisons/${entry.id}`, origin)}): ${entry.data.description}`,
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

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const CLUSTERS = [
  'accounts',
  'costs',
  'signup-deposit',
  'access-platforms',
  'cashback',
  'comparisons',
] as const;

export const INTENTS = ['transactional', 'commercial', 'informational', 'tool'] as const;

export const ARCHETYPES = ['decision-landing', 'tactical-guide'] as const;

export const SOURCE_TIERS = [
  'regulatory-registry', // Tier 1: MISA, Financial Commission, Central Bank notices
  'official-legal-en', // Tier 2: Alpari EN Contract Specs, Client Agreement, Risk Disclosure, EN accounts
  'official-site-fa', // Tier 3: Alpari FA website & Help Center
  'official-channel', // Tier 4: Verified official Alpari Telegram/Bale/social (requires publishedDate)
  'platform-docs', // Technical: MetaQuotes MT4/MT5 official docs
  'payment-rail', // Operational: Official TopChange / Tether / network docs
] as const;

export const VERIFICATION_SCOPES = [
  'official-docs-only',
  'registry-and-docs',
  'calculated-from-official-specs',
] as const;

export type Cluster = (typeof CLUSTERS)[number];
export type Intent = (typeof INTENTS)[number];
export type Archetype = (typeof ARCHETYPES)[number];
export type SourceTier = (typeof SOURCE_TIERS)[number];
export type VerificationScope = (typeof VERIFICATION_SCOPES)[number];

const faqItemSchema = z.object({
  question: z.string().min(5),
  answer: z.string().min(10),
});

const sourceItemSchema = z
  .object({
    title: z.string().min(4).max(140),
    url: z
      .string()
      .url()
      .refine(
        (u) => u.startsWith('https://') && !/(\/go\/|referral=)/i.test(u),
        'Source URL must be an HTTPS primary URL and never an affiliate/go redirect.',
      ),
    tier: z.enum(SOURCE_TIERS),
    publishedDate: z.coerce.date().optional(),
    verifiedDate: z.coerce.date(),
    note: z.string().max(240).optional(),
  })
  .superRefine((src, ctx) => {
    if (src.tier === 'official-channel' && !src.publishedDate) {
      ctx.addIssue({
        code: 'custom',
        path: ['publishedDate'],
        message: 'Tier 4 official-channel sources must include publishedDate.',
      });
    }
  });

export type SourceItem = z.infer<typeof sourceItemSchema>;

const contentSchema = z
  .object({
    title: z.string().min(10).max(65),
    description: z.string().min(70).max(160),
    cluster: z.enum(CLUSTERS),
    intent: z.enum(INTENTS),
    archetype: z.enum(ARCHETYPES).default('tactical-guide'),
    breadcrumbLabel: z.string().min(2).max(45).optional(),
    breadcrumbParent: z
      .object({
        name: z.string().min(2).max(40),
        item: z.string().startsWith('/'),
      })
      .optional(),
    badgeLabel: z.string().min(2).max(40).optional(),
    primaryKeyword: z.string().min(4).max(65),
    secondaryKeywords: z.array(z.string().min(3).max(65)).min(1).max(5),
    cannibalizationBoundary: z.string().max(240).optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date(),
    lastVerified: z.coerce.date(),
    verificationScope: z.enum(VERIFICATION_SCOPES).default('official-docs-only'),
    sources: z.array(sourceItemSchema).default([]),
    discrepancyNotes: z.array(z.string().min(10).max(280)).max(5).optional(),
    hasAffiliateLinks: z.boolean().default(false),
    aiAssisted: z.boolean().default(true),
    faqs: z.array(faqItemSchema).optional(),
    draft: z.boolean().default(false),
    noindex: z.boolean().default(false),
  })
  .superRefine((data, ctx) => {
    if (data.updatedDate < data.pubDate) {
      ctx.addIssue({
        code: 'custom',
        path: ['updatedDate'],
        message: 'updatedDate must be >= pubDate.',
      });
    }
    if (!data.draft && !data.noindex && data.sources.length === 0) {
      ctx.addIssue({
        code: 'custom',
        path: ['sources'],
        message: 'Published indexable entries must cite at least 1 primary source.',
      });
    }
  });

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: contentSchema,
});

const comparisons = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/comparisons' }),
  schema: contentSchema,
});

export const collections = { guides, comparisons };

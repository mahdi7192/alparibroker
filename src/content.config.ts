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

const faqItemSchema = z.object({
  question: z.string().min(5),
  answer: z.string().min(10),
});

const contentSchema = z.object({
  title: z.string().min(10).max(65),
  description: z.string().min(70).max(160),
  cluster: z.enum(CLUSTERS),
  intent: z.enum(INTENTS),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date(),
  lastVerified: z.coerce.date(),
  faqs: z.array(faqItemSchema).optional(),
  draft: z.boolean().default(false),
  noindex: z.boolean().default(false),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: contentSchema,
});

const comparisons = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/comparisons' }),
  schema: contentSchema,
});

export const collections = {
  guides,
  comparisons,
};

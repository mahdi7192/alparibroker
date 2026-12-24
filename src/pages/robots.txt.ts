import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const origin = new URL(site ?? SITE.url).origin;

  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /go/',
    '',
    `Sitemap: ${origin}/sitemap-index.xml`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

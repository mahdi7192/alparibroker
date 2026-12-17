// @ts-check
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

function readSiteUrlFromDotEnv() {
  try {
    if (!fs.existsSync('.env')) return undefined;
    const raw = fs.readFileSync('.env', 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const match = /^SITE_URL\s*=\s*(.+)$/.exec(trimmed);
      if (match) {
        return match[1].trim().replace(/^['"]|['"]$/g, '');
      }
    }
  } catch {
    return undefined;
  }
  return undefined;
}

const site = (process.env.SITE_URL || readSiteUrlFromDotEnv() || 'https://alparibroker.com').replace(/\/+$/, '');

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'never',
  compressHTML: true,
  integrations: [
    mdx(),
    sitemap({
      filter(page) {
        const rawPath = new URL(page).pathname;
        const path = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');
        return (
          path !== '/go' &&
          !path.startsWith('/go/') &&
          path !== '/404' &&
          path !== '/404.html' &&
          path !== '/drafts' &&
          !path.startsWith('/drafts/')
        );
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

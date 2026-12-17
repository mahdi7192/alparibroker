import fs from 'node:fs/promises';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');

async function walkHtmlFiles(dir) {
  const results = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await walkHtmlFiles(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(fullPath);
    }
  }
  return results;
}

function getTagAttributes(tagText) {
  const attrs = {};
  const attrRegex = /([a-zA-Z0-9:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let match;
  while ((match = attrRegex.exec(tagText)) !== null) {
    const key = match[1].toLowerCase();
    const val = match[2] ?? match[3] ?? match[4] ?? '';
    attrs[key] = val;
  }
  return attrs;
}

function extractMetaTags(html) {
  const matches = html.match(/<meta\b[^>]*>/gi) ?? [];
  return matches.map(getTagAttributes);
}

function extractLinkTags(html) {
  const matches = html.match(/<link\b[^>]*>/gi) ?? [];
  return matches.map(getTagAttributes);
}

function stripTags(value) {
  return value.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

async function runAudit() {
  const errors = [];

  try {
    await fs.access(DIST_DIR);
  } catch {
    console.error('❌ dist/ directory not found. Run `pnpm build` before `pnpm run seo:audit`.');
    process.exit(1);
  }

  // 1. Check essential crawl/GEO files in dist/
  for (const requiredFile of ['sitemap-index.xml', 'llms.txt', 'robots.txt']) {
    const targetPath = path.join(DIST_DIR, requiredFile);
    try {
      const content = await fs.readFile(targetPath, 'utf8');
      if (!content.trim()) {
        errors.push(`${requiredFile}: file is empty`);
      }
    } catch {
      errors.push(`${requiredFile}: missing in dist/`);
    }
  }

  // 2. Check generated sitemaps exclude /go/ and /404
  const distEntries = await fs.readdir(DIST_DIR);
  for (const fileName of distEntries) {
    if (/^sitemap.*\.xml$/i.test(fileName)) {
      const xml = await fs.readFile(path.join(DIST_DIR, fileName), 'utf8');
      if (/\/go(?:\/|<)/i.test(xml)) {
        errors.push(`${fileName}: unexpectedly contains /go/ route`);
      }
      if (/\/404(?:\/|\.html|<)/i.test(xml)) {
        errors.push(`${fileName}: unexpectedly contains /404 route`);
      }
    }
  }

  // 3. Scan HTML output
  const htmlFiles = await walkHtmlFiles(DIST_DIR);
  let indexableCount = 0;
  let goCount = 0;

  for (const filePath of htmlFiles) {
    const relPath = path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
    const html = await fs.readFile(filePath, 'utf8');

    const htmlOpenMatch = html.match(/<html\b[^>]*>/i);
    const htmlAttrs = htmlOpenMatch ? getTagAttributes(htmlOpenMatch[0]) : {};
    const metas = extractMetaTags(html);
    const links = extractLinkTags(html);
    const robotsMeta = metas.find((m) => m.name?.toLowerCase() === 'robots');

    const isGoRoute = relPath.startsWith('go/');
    const isNotFound = relPath === '404.html' || relPath === '404/index.html';

    if (htmlAttrs.dir?.toLowerCase() !== 'rtl') {
      errors.push(`${relPath}: missing dir="rtl" on <html>`);
    }
    if (htmlAttrs.lang?.toLowerCase() !== 'fa') {
      errors.push(`${relPath}: missing lang="fa" on <html>`);
    }

    if (isGoRoute) {
      goCount += 1;
      const robotsVal = robotsMeta?.content?.toLowerCase() ?? '';
      if (!robotsVal.includes('noindex') || !robotsVal.includes('nofollow')) {
        errors.push(`${relPath}: /go/ route must include robots noindex, nofollow`);
      }
      continue;
    }

    if (isNotFound) {
      const robotsVal = robotsMeta?.content?.toLowerCase() ?? '';
      if (!robotsVal.includes('noindex')) {
        errors.push(`${relPath}: 404 page must include noindex`);
      }
      continue;
    }

    indexableCount += 1;

    // <title>
    const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    if (!titleMatch || !stripTags(titleMatch[1])) {
      errors.push(`${relPath}: missing or empty <title>`);
    }

    // <meta name="description">
    const descMeta = metas.find((m) => m.name?.toLowerCase() === 'description');
    if (!descMeta || !descMeta.content?.trim()) {
      errors.push(`${relPath}: missing or empty <meta name="description">`);
    }

    // <link rel="canonical">
    const canonicalLink = links.find((l) =>
      (l.rel ?? '')
        .toLowerCase()
        .split(/\s+/)
        .includes('canonical'),
    );
    if (!canonicalLink || !/^https?:\/\/\S+$/i.test(canonicalLink.href ?? '')) {
      errors.push(`${relPath}: missing or invalid <link rel="canonical">`);
    }

    // <h1>
    const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    const hasNonEmptyH1 = h1Matches.some((m) => stripTags(m[1]).length > 0);
    if (!hasNonEmptyH1) {
      errors.push(`${relPath}: missing non-empty <h1>`);
    }

    // JSON-LD
    const ldScripts = [...html.matchAll(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    if (ldScripts.length === 0) {
      errors.push(`${relPath}: missing <script type="application/ld+json">`);
    } else {
      let hasValidLd = false;
      for (const scriptMatch of ldScripts) {
        try {
          const parsed = JSON.parse(scriptMatch[1]);
          if (parsed && parsed['@context']) {
            hasValidLd = true;
          }
        } catch (err) {
          errors.push(`${relPath}: invalid JSON-LD (${err instanceof Error ? err.message : String(err)})`);
        }
      }
      if (!hasValidLd) {
        errors.push(`${relPath}: JSON-LD missing @context`);
      }
    }

    // Leak check outside /go/
    if (/referral=/i.test(html) || html.includes('REPLACE_WITH_NEW_REFERRAL_URL')) {
      errors.push(`${relPath}: raw affiliate referral URL leaked outside /go/`);
    }
  }

  if (indexableCount === 0) {
    errors.push('No indexable HTML pages found in dist/');
  }

  if (errors.length > 0) {
    console.error(`❌ SEO Audit failed with ${errors.length} error(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `✅ SEO Audit passed: ${indexableCount} indexable page(s), ${goCount} /go/ redirect route(s), sitemap-index.xml, robots.txt, and llms.txt verified.`,
  );
}

runAudit().catch((err) => {
  console.error('❌ SEO Audit crashed:', err);
  process.exit(1);
});

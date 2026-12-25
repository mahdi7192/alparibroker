import fs from 'node:fs/promises';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const KEYWORD_MAP_PATH = path.resolve(process.cwd(), 'src/data/keyword-map.json');

const REQUIRED_TRUST_ROUTES = ['/about', '/contact'];

const AI_AUTHOR_REGEX = /\b(?:ai|gpt|chatgpt|claude|gemini|llm|openai|anthropic)\b|هوش[\s\u200c]+مصنوعی/iu;

const FORBIDDEN_FAKE_TEST_PATTERNS = [
  {
    label: 'fake hands-on team test claim',
    regex: /تست[\s\u200c]+عملی[\s\u200c]+(?:تیم[\s\u200c]+)?ما/u,
  },
  {
    label: 'fake live-account test claim',
    regex: /روی[\s\u200c]+حساب[\s\u200c]+(?:واقعی|لایو)[\s\u200c]+(?:خود[\s\u200c]+)?(?:تست|آزمایش|ثبت)[\s\u200c]+کردیم/u,
  },
  {
    label: 'fake live-account screenshot claim',
    regex: /اسکرین[\s\u200c]+شات[\s\u200c]+حساب[\s\u200c]+واقعی[\s\u200c]+تیم/u,
  },
  {
    label: 'misleading Tier-1 Comoros regulator claim',
    regex: /رگوله[\s\u200c]+(?:معتبر[\s\u200c]+و[\s\u200c]+)?سطح[\s\u200c]+یک[\s\u200c]+کوموروس/u,
  },
  {
    label: 'fake personal trading experience claim',
    regex: /تجربه[\s\u200c]+شخصی[\s\u200c]+ما[\s\u200c]+در[\s\u200c]+معامله/u,
  },
  {
    label: 'fake personal deposit/withdrawal test claim',
    regex: /ما[\s\u200c]+واریز[\s\u200c]+و[\s\u200c]+برداشت[\s\u200c]+را[\s\u200c]+شخصاً[\s\u200c]+تست[\s\u200c]+کردیم/u,
  },
];

const PERSIAN_STOP_AND_BRAND_TOKENS = new Set([
  'و',
  'در',
  'به',
  'با',
  'از',
  'برای',
  'یا',
  'این',
  'که',
  'را',
  'است',
  'تا',
  'بر',
  'های',
  'ها',
  'یک',
  'آلپاری',
  'الپاری',
  'alpari',
  'بروکر',
  'فارکس',
  'forex',
]);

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

function decodeHtmlEntities(value) {
  return value
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&zwnj;/gi, '\u200c');
}

function getTagAttributes(tagText) {
  const attrs = {};
  const attrRegex = /([a-zA-Z0-9:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let match;
  while ((match = attrRegex.exec(tagText)) !== null) {
    const key = match[1].toLowerCase();
    const val = match[2] ?? match[3] ?? match[4] ?? '';
    attrs[key] = decodeHtmlEntities(val);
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

function extractAnchorTags(html) {
  const matches = html.match(/<a\b[^>]*>/gi) ?? [];
  return matches.map(getTagAttributes);
}

function stripTags(value) {
  return decodeHtmlEntities(value.replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function stripScriptsAndStyles(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ');
}

function extractBodyHtml(html) {
  const match = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  return match ? match[1] : html;
}

function extractFooterHtml(html) {
  const match = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i);
  return match ? match[1] : '';
}

function normalizeFa(input) {
  return String(input ?? '')
    .toLowerCase()
    .replace(/\u064A/g, 'ی')
    .replace(/\u0643/g, 'ک')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/\u200C/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenizeForJaccard(input) {
  const normalized = normalizeFa(input)
    .replace(/\bpro\s+ecn\b/g, 'pro_ecn')
    .replace(/کش\s+بک/g, 'cashback_fa')
    .replace(/ماشین\s+حساب/g, 'calculator_fa')
    .replace(/ثبت\s+نام/g, 'signup_fa')
    .replace(/سواپ\s+فری/g, 'swapfree_fa')
    .replace(/استاپ\s+اوت/g, 'stopout_fa')
    .replace(/نت\s+ملی/g, 'netmelli_fa')
    .replace(/تاپ\s+چنج/g, 'topchange_fa');

  const tokens = normalized
    .split(' ')
    .filter((token) => token.length > 0 && !PERSIAN_STOP_AND_BRAND_TOKENS.has(token));

  return new Set(tokens);
}

function jaccardSimilarity(setA, setB) {
  if (setA.size === 0 && setB.size === 0) return 0;
  let intersection = 0;
  for (const token of setA) {
    if (setB.has(token)) intersection += 1;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function relPathToRoute(relPath) {
  if (relPath === 'index.html') return '/';
  if (relPath.endsWith('/index.html')) {
    return `/${relPath.slice(0, -'/index.html'.length)}`;
  }
  if (relPath.endsWith('.html')) {
    return `/${relPath.slice(0, -'.html'.length)}`;
  }
  return `/${relPath}`;
}

function normalizeHrefPath(href) {
  if (!href) return '';
  const withoutHashQuery = href.split(/[?#]/)[0];
  if (withoutHashQuery === '/') return '/';
  return withoutHashQuery.replace(/\/+$/, '');
}

function hasType(node, targetType) {
  const rawType = node?.['@type'];
  if (Array.isArray(rawType)) {
    return rawType.includes(targetType);
  }
  return rawType === targetType;
}

function isOfficialAlpariHost(urlStr, ownHost) {
  if (!urlStr || typeof urlStr !== 'string') return false;
  try {
    const parsed = new URL(urlStr);
    const host = parsed.hostname.toLowerCase();
    if (ownHost && host === ownHost.toLowerCase()) {
      return false;
    }
    return /(?:^|\.)alpari(?:\.[a-z]{2,}(?:\.[a-z]{2,})?|forex[a-z0-9-]*\.[a-z]{2,}|-forex\.[a-z]{2,})$/i.test(host);
  } catch {
    return false;
  }
}

function collectGraphNodes(ldObjects) {
  const nodes = [];
  for (const obj of ldObjects) {
    if (Array.isArray(obj?.['@graph'])) {
      for (const item of obj['@graph']) {
        if (item && typeof item === 'object') nodes.push(item);
      }
    } else if (obj && typeof obj === 'object') {
      nodes.push(obj);
    }
  }
  return nodes;
}

const MAX_BREADCRUMB_LABEL_LENGTH = 48;

function extractVisibleBreadcrumbs(bodyHtmlVisible) {
  const navRegex = /<nav\b([^>]*)>([\s\S]*?)<\/nav>/gi;
  let navInner = null;
  let navMatch;
  while ((navMatch = navRegex.exec(bodyHtmlVisible)) !== null) {
    const attrs = getTagAttributes(`<nav${navMatch[1]}>`);
    if ((attrs['aria-label'] ?? '').trim() === 'مسیر صفحه') {
      navInner = navMatch[2];
      break;
    }
  }
  if (navInner === null) return null;

  const items = [];
  const liRegex = /<li\b([^>]*)>([\s\S]*?)<\/li>/gi;
  let liMatch;
  while ((liMatch = liRegex.exec(navInner)) !== null) {
    const liAttrs = getTagAttributes(`<li${liMatch[1]}>`);
    if ((liAttrs['aria-hidden'] ?? '').toLowerCase() === 'true') {
      continue;
    }

    const liInner = liMatch[2];
    const cleanedInner = liInner
      .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<span\b[^>]*aria-hidden\s*=\s*(?:"true"|'true'|true)[^>]*>[\s\S]*?<\/span>/gi, ' ');

    const anchorMatch = /<a\b([^>]*)>([\s\S]*?)<\/a>/i.exec(cleanedInner);
    if (anchorMatch) {
      const aAttrs = getTagAttributes(`<a${anchorMatch[1]}>`);
      const name = stripTags(anchorMatch[2]);
      const href = (aAttrs.href ?? '').trim();
      items.push({ name, href });
    } else {
      const currentMatch = /<span\b[^>]*aria-current\s*=\s*(?:"page"|'page'|page)[^>]*>([\s\S]*?)<\/span>/i.exec(
        cleanedInner,
      );
      const name = stripTags(currentMatch ? currentMatch[1] : cleanedInner);
      if (name) {
        items.push({ name, href: null });
      }
    }
  }

  return items;
}

function parseBreadcrumbHref(rawUrl, ownOrigin, requireAbsolute = false) {
  const trimmed = String(rawUrl ?? '').trim();
  if (!trimmed) {
    return { error: 'empty URL' };
  }
  if (trimmed.startsWith('#')) {
    return { error: `hash-only URL "${trimmed}" is not allowed` };
  }
  if (trimmed.includes('#')) {
    return { error: `fragment URL "${trimmed}" is not allowed` };
  }
  if (trimmed.includes('?')) {
    return { error: `query string URL "${trimmed}" is not allowed` };
  }

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (ownOrigin && parsed.origin !== ownOrigin) {
        return { error: `origin mismatch "${trimmed}" (expected ${ownOrigin})` };
      }
      const hasTrailingSlash = parsed.pathname !== '/' && parsed.pathname.endsWith('/');
      const route = parsed.pathname === '/' ? '/' : parsed.pathname.replace(/\/+$/, '');
      return { route, hasTrailingSlash };
    } catch {
      return { error: `malformed URL "${trimmed}"` };
    }
  }

  if (requireAbsolute) {
    return { error: `expected absolute canonical URL, got "${trimmed}"` };
  }

  if (!trimmed.startsWith('/')) {
    return { error: `expected root-relative or absolute URL, got "${trimmed}"` };
  }

  const hasTrailingSlash = trimmed !== '/' && trimmed.endsWith('/');
  const route = trimmed === '/' ? '/' : trimmed.replace(/\/+$/, '');
  return { route, hasTrailingSlash };
}

function normalizeUrlList(value) {
  if (!value) return [];
  const list = Array.isArray(value) ? value : [value];
  return list
    .map((item) => {
      if (typeof item === 'string') return item.trim();
      if (item && typeof item === 'object' && typeof item.url === 'string') return item.url.trim();
      return '';
    })
    .filter(Boolean);
}

async function runAudit() {
  const errors = [];
  const warnings = [];

  try {
    await fs.access(DIST_DIR);
  } catch {
    console.error('❌ dist/ directory not found. Run `pnpm build` before `pnpm run seo:audit`.');
    process.exit(1);
  }

  // 0. Load and validate keyword-map.json (Gates 1 & 2 registry-level checks)
  let keywordMap;
  const mapByRoute = new Map();
  const primaryOwners = new Map(); // normalized primaryKeyword -> route

  try {
    const rawMap = await fs.readFile(KEYWORD_MAP_PATH, 'utf8');
    keywordMap = JSON.parse(rawMap);
    if (!Array.isArray(keywordMap?.routes) || keywordMap.routes.length === 0) {
      errors.push('src/data/keyword-map.json: missing non-empty `routes` array');
    } else {
      for (const entry of keywordMap.routes) {
        if (!entry?.route || typeof entry.route !== 'string') {
          errors.push('src/data/keyword-map.json: route entry missing string `route`');
          continue;
        }
        if (mapByRoute.has(entry.route)) {
          errors.push(`src/data/keyword-map.json: duplicate route "${entry.route}"`);
        } else {
          mapByRoute.set(entry.route, entry);
        }

        const normPrimary = normalizeFa(entry.primaryKeyword);
        if (!normPrimary) {
          errors.push(`src/data/keyword-map.json: route "${entry.route}" missing valid primaryKeyword`);
        } else if (primaryOwners.has(normPrimary)) {
          errors.push(
            `Gate 1 (Duplicate primaryKeyword): "${entry.primaryKeyword}" shared by "${primaryOwners.get(normPrimary)}" and "${entry.route}"`,
          );
        } else {
          primaryOwners.set(normPrimary, entry.route);
        }
      }

      // Gate 2 (Registry-level): exact normalized equality between Route A primaryKeyword and Route B secondaryKeywords
      for (const entry of keywordMap.routes) {
        const secondaries = Array.isArray(entry.secondaryKeywords) ? entry.secondaryKeywords : [];
        for (const sec of secondaries) {
          const normSec = normalizeFa(sec);
          const ownerRoute = primaryOwners.get(normSec);
          if (ownerRoute && ownerRoute !== entry.route) {
            errors.push(
              `Gate 2 (Secondary keyword leak): "${entry.route}" secondaryKeyword "${sec}" exact-matches primaryKeyword of "${ownerRoute}"`,
            );
          }
        }
      }
    }
  } catch (err) {
    errors.push(
      `src/data/keyword-map.json: failed to load or parse (${err instanceof Error ? err.message : String(err)})`,
    );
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
  const indexablePages = [];
  const builtIndexableRoutes = new Set();
  let goCount = 0;

  for (const filePath of htmlFiles) {
    const relPath = path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
    const html = await fs.readFile(filePath, 'utf8');

    const htmlOpenMatch = html.match(/<html\b[^>]*>/i);
    const htmlAttrs = htmlOpenMatch ? getTagAttributes(htmlOpenMatch[0]) : {};
    const metas = extractMetaTags(html);
    const links = extractLinkTags(html);
    const robotsMeta = metas.find((m) => m.name?.toLowerCase() === 'robots');
    const robotsVal = robotsMeta?.content?.toLowerCase() ?? '';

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
      if (!robotsVal.includes('noindex') || !robotsVal.includes('nofollow')) {
        errors.push(`${relPath}: /go/ route must include robots noindex, nofollow`);
      }
      continue;
    }

    if (isNotFound) {
      if (!robotsVal.includes('noindex')) {
        errors.push(`${relPath}: 404 page must include noindex`);
      }
      continue;
    }

    if (robotsVal.includes('noindex')) {
      continue;
    }

    const routePath = relPathToRoute(relPath);
    builtIndexableRoutes.add(routePath);

    // Gate 5: URL hygiene & keyword-map registry membership
    if (/%[0-9a-f]{2}/i.test(routePath)) {
      errors.push(`Gate 5 (${relPath}): route "${routePath}" contains percent-encoded characters`);
    }
    const isValidRouteSlug = routePath === '/' || /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/.test(routePath);
    if (!isValidRouteSlug) {
      errors.push(
        `Gate 5 (${relPath}): route "${routePath}" must be ASCII kebab-case with <= 2 path segments and no trailing slash`,
      );
    }
    if (mapByRoute.size > 0 && !mapByRoute.has(routePath)) {
      errors.push(`Gate 5 (${relPath}): indexable route "${routePath}" is not registered in src/data/keyword-map.json`);
    }

    // <title>
    const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const titleText = titleMatch ? stripTags(titleMatch[1]) : '';
    if (!titleText) {
      errors.push(`${relPath}: missing or empty <title>`);
    }

    // <meta name="description">
    const descMeta = metas.find((m) => m.name?.toLowerCase() === 'description');
    const descText = descMeta?.content?.trim() ?? '';
    if (!descText) {
      errors.push(`${relPath}: missing or empty <meta name="description">`);
    }

    // <link rel="canonical">
    const canonicalLink = links.find((l) =>
      (l.rel ?? '')
        .toLowerCase()
        .split(/\s+/)
        .includes('canonical'),
    );
    let ownHost = '';
    let ownOrigin = '';
    if (!canonicalLink || !/^https?:\/\/\S+$/i.test(canonicalLink.href ?? '')) {
      errors.push(`${relPath}: missing or invalid <link rel="canonical">`);
    } else {
      try {
        const parsedCanonical = new URL(canonicalLink.href);
        ownHost = parsedCanonical.hostname;
        ownOrigin = parsedCanonical.origin;
      } catch {
        ownHost = '';
        ownOrigin = '';
      }
    }

    // <h1>
    const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    const h1Text = h1Matches.map((m) => stripTags(m[1])).find((t) => t.length > 0) ?? '';
    if (!h1Text) {
      errors.push(`${relPath}: missing non-empty <h1>`);
    }

    // Visible body & footer checks
    const bodyHtmlRaw = extractBodyHtml(html);
    const bodyHtmlVisible = stripScriptsAndStyles(bodyHtmlRaw);
    const bodyAnchors = extractAnchorTags(bodyHtmlVisible);
    const visibleBodyHrefs = new Set(bodyAnchors.map((a) => (a.href ?? '').trim()).filter(Boolean));
    const visibleBodyText = stripTags(bodyHtmlVisible).replace(/\u064A/g, 'ی').replace(/\u0643/g, 'ک');

    // Footer disclaimer & Trust-page links
    const footerHtml = extractFooterHtml(bodyHtmlVisible);
    if (!footerHtml) {
      errors.push(`${relPath}: missing <footer> element`);
    } else {
      const footerNorm = normalizeFa(stripTags(footerHtml));
      if (!footerNorm.includes(normalizeFa('سلب مسئولیت')) || !footerNorm.includes(normalizeFa('وب‌سایت رسمی بروکر آلپاری'))) {
        errors.push(`${relPath}: <footer> missing mandatory independent disclaimer`);
      }
      const footerLinkPaths = new Set(
        extractAnchorTags(footerHtml)
          .map((a) => normalizeHrefPath(a.href ?? ''))
          .filter(Boolean),
      );
      for (const trustRoute of REQUIRED_TRUST_ROUTES) {
        if (!footerLinkPaths.has(trustRoute)) {
          errors.push(`${relPath}: <footer> missing required trust link "${trustRoute}"`);
        }
      }
    }

    // Affiliate /go/ rel attribute check
    for (const anchor of bodyAnchors) {
      const href = (anchor.href ?? '').trim();
      if (/^\/go(?:\/|$)/i.test(href)) {
        const relTokens = new Set(
          (anchor.rel ?? '')
            .toLowerCase()
            .split(/\s+/)
            .filter(Boolean),
        );
        for (const requiredRel of ['nofollow', 'sponsored', 'noopener']) {
          if (!relTokens.has(requiredRel)) {
            errors.push(`${relPath}: affiliate link "${href}" missing rel="${requiredRel}"`);
          }
        }
      }
    }

    // Negated-safe fake-test banlist checks on visible <body> text
    for (const rule of FORBIDDEN_FAKE_TEST_PATTERNS) {
      if (rule.regex.test(visibleBodyText)) {
        errors.push(`${relPath}: forbidden phrase matched (${rule.label})`);
      }
    }

    // JSON-LD parsing & YMYL/Trust validation
    const ldScripts = [
      ...html.matchAll(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi),
    ];
    const parsedLdObjects = [];
    if (ldScripts.length === 0) {
      errors.push(`${relPath}: missing <script type="application/ld+json">`);
    } else {
      let hasValidLd = false;
      for (const scriptMatch of ldScripts) {
        try {
          const parsed = JSON.parse(scriptMatch[1]);
          if (parsed && parsed['@context']) {
            hasValidLd = true;
            parsedLdObjects.push(parsed);
          }
        } catch (err) {
          errors.push(`${relPath}: invalid JSON-LD (${err instanceof Error ? err.message : String(err)})`);
        }
      }
      if (!hasValidLd) {
        errors.push(`${relPath}: JSON-LD missing @context`);
      }
    }

    const graphNodes = collectGraphNodes(parsedLdObjects);
    const nodeById = new Map();
    for (const node of graphNodes) {
      if (typeof node['@id'] === 'string') {
        nodeById.set(node['@id'], node);
      }
    }

    // Organization trust policy & anti-impersonation check
    const orgNode = graphNodes.find((n) => hasType(n, 'Organization'));
    if (!orgNode) {
      errors.push(`${relPath}: JSON-LD missing Organization node`);
    } else {
      const orgExternalUrls = [...normalizeUrlList(orgNode.url), ...normalizeUrlList(orgNode.sameAs)];
      for (const candidateUrl of orgExternalUrls) {
        if (isOfficialAlpariHost(candidateUrl, ownHost)) {
          errors.push(`${relPath}: JSON-LD Organization impersonates official Alpari domain (${candidateUrl})`);
        }
      }
    }

    // Article checks (anti-fake-person/AI author + content route date/citation parity)
    const articleNodes = graphNodes.filter(
      (n) => hasType(n, 'Article') || hasType(n, 'BlogPosting') || hasType(n, 'NewsArticle'),
    );

    for (const articleNode of articleNodes) {
      const authors = Array.isArray(articleNode.author)
        ? articleNode.author
        : articleNode.author
          ? [articleNode.author]
          : [];
      for (const rawAuthor of authors) {
        const resolvedAuthor =
          rawAuthor && typeof rawAuthor === 'object' && rawAuthor['@id'] && !rawAuthor['@type']
            ? nodeById.get(rawAuthor['@id']) ?? rawAuthor
            : rawAuthor;
        if (typeof resolvedAuthor === 'string') {
          if (AI_AUTHOR_REGEX.test(resolvedAuthor)) {
            errors.push(`${relPath}: JSON-LD Article.author lists AI/LLM name ("${resolvedAuthor}")`);
          }
          continue;
        }
        if (hasType(resolvedAuthor, 'Person')) {
          errors.push(`${relPath}: JSON-LD Article.author must not use @type "Person"`);
        }
        if (typeof resolvedAuthor?.name === 'string' && AI_AUTHOR_REGEX.test(resolvedAuthor.name)) {
          errors.push(`${relPath}: JSON-LD Article.author lists AI/LLM name ("${resolvedAuthor.name}")`);
        }
      }
    }

    const isContentArticleRoute = /^\/(?:guides|comparisons)\/[^/]+$/.test(routePath);
    if (isContentArticleRoute) {
      const primaryArticle = articleNodes[0];
      if (!primaryArticle) {
        errors.push(`${relPath}: content article route missing Article JSON-LD node`);
      } else {
        const pubTs = Date.parse(String(primaryArticle.datePublished ?? ''));
        const modTs = Date.parse(String(primaryArticle.dateModified ?? ''));
        if (Number.isNaN(pubTs) || Number.isNaN(modTs)) {
          errors.push(`${relPath}: Article JSON-LD missing valid datePublished or dateModified`);
        } else if (modTs < pubTs) {
          errors.push(`${relPath}: Article JSON-LD dateModified is earlier than datePublished`);
        }

        const citationUrls = normalizeUrlList(primaryArticle.citation);
        if (citationUrls.length === 0) {
          errors.push(`${relPath}: Article JSON-LD must include non-empty citation array`);
        }
        for (const citedUrl of citationUrls) {
          if (!citedUrl.startsWith('https://') || /\/go\/|referral=/i.test(citedUrl)) {
            errors.push(`${relPath}: invalid Article.citation URL "${citedUrl}"`);
          }
          if (!visibleBodyHrefs.has(citedUrl)) {
            errors.push(`${relPath}: Article.citation URL "${citedUrl}" not found in visible <body> <a> links`);
          }
        }

        const basedOnUrls = normalizeUrlList(primaryArticle.isBasedOn);
        for (const basedUrl of basedOnUrls) {
          if (!basedUrl.startsWith('https://') || /\/go\/|referral=/i.test(basedUrl)) {
            errors.push(`${relPath}: invalid Article.isBasedOn URL "${basedUrl}"`);
          }
        }
      }
    }

    // Leak check outside /go/
    if (/referral=/i.test(html) || html.includes('REPLACE_WITH_NEW_REFERRAL_URL')) {
      errors.push(`${relPath}: raw affiliate referral URL leaked outside /go/`);
    }

    const visibleBreadcrumbs = routePath === '/' ? null : extractVisibleBreadcrumbs(bodyHtmlVisible);
    const breadcrumbNodes = graphNodes.filter((n) => hasType(n, 'BreadcrumbList'));

    indexablePages.push({
      relPath,
      route: routePath,
      ownOrigin,
      title: titleText,
      h1: h1Text,
      description: descText,
      normTitle: normalizeFa(titleText),
      normH1: normalizeFa(h1Text),
      normDesc: normalizeFa(descText),
      titleTokens: tokenizeForJaccard(titleText),
      h1Tokens: tokenizeForJaccard(h1Text),
      type: mapByRoute.get(routePath)?.type ?? 'unknown',
      visibleBreadcrumbs,
      breadcrumbNodes,
    });
  }

  if (indexablePages.length === 0) {
    errors.push('No indexable HTML pages found in dist/');
  }

  // 4. Verify all Trust Pages exist as built indexable routes
  for (const trustRoute of REQUIRED_TRUST_ROUTES) {
    if (!builtIndexableRoutes.has(trustRoute)) {
      errors.push(`Trust page missing or non-indexable in dist/: "${trustRoute}"`);
    }
  }

  // 4b. Breadcrumb Parity & Hygiene Gate (every non-home indexable page)
  for (const page of indexablePages) {
    if (page.route === '/') continue;

    const visibleItems = page.visibleBreadcrumbs;
    const ldNodes = page.breadcrumbNodes ?? [];

    if (!visibleItems || visibleItems.length === 0) {
      errors.push(`Breadcrumb (${page.relPath}): missing visible <nav aria-label="مسیر صفحه"> breadcrumb items`);
    }

    if (ldNodes.length === 0) {
      errors.push(`Breadcrumb (${page.relPath}): missing JSON-LD BreadcrumbList node`);
    } else if (ldNodes.length > 1) {
      errors.push(`Breadcrumb (${page.relPath}): found ${ldNodes.length} BreadcrumbList nodes (expected 1)`);
    }

    if (!visibleItems || visibleItems.length === 0 || ldNodes.length === 0) {
      continue;
    }

    const rawElements = Array.isArray(ldNodes[0]?.itemListElement) ? ldNodes[0].itemListElement : [];
    if (rawElements.length === 0) {
      errors.push(`Breadcrumb (${page.relPath}): JSON-LD BreadcrumbList has empty itemListElement`);
      continue;
    }

    if (visibleItems.length < 2) {
      errors.push(`Breadcrumb (${page.relPath}): expected at least 2 breadcrumb items (found ${visibleItems.length})`);
    }

    if (visibleItems.length !== rawElements.length) {
      errors.push(
        `Breadcrumb (${page.relPath}): visible item count (${visibleItems.length}) != JSON-LD BreadcrumbList count (${rawElements.length})`,
      );
    }

    const pairCount = Math.min(visibleItems.length, rawElements.length);
    for (let i = 0; i < pairCount; i += 1) {
      const vis = visibleItems[i];
      const ldEl = rawElements[i];
      const isLast = i === rawElements.length - 1 && visibleItems.length === rawElements.length;
      const expectedPos = i + 1;

      if (ldEl?.position !== expectedPos) {
        errors.push(
          `Breadcrumb (${page.relPath}): JSON-LD ListItem[${i}] position is ${JSON.stringify(ldEl?.position)} (expected ${expectedPos})`,
        );
      }

      const ldName = decodeHtmlEntities(String(ldEl?.name ?? '')).replace(/\s+/g, ' ').trim();
      if (!ldName) {
        errors.push(`Breadcrumb (${page.relPath}): JSON-LD ListItem[${i}] missing non-empty name`);
      }
      if (vis.name !== ldName) {
        errors.push(
          `Breadcrumb (${page.relPath}): item #${expectedPos} label mismatch — visible "${vis.name}" vs JSON-LD "${ldName}"`,
        );
      }

      if (vis.name.length > MAX_BREADCRUMB_LABEL_LENGTH) {
        errors.push(
          `Breadcrumb (${page.relPath}): visible item #${expectedPos} label exceeds ${MAX_BREADCRUMB_LABEL_LENGTH} chars (${vis.name.length} chars: "${vis.name}")`,
        );
      }
      if (ldName.length > MAX_BREADCRUMB_LABEL_LENGTH) {
        errors.push(
          `Breadcrumb (${page.relPath}): JSON-LD item #${expectedPos} label exceeds ${MAX_BREADCRUMB_LABEL_LENGTH} chars (${ldName.length} chars: "${ldName}")`,
        );
      }

      const rawLdItem =
        typeof ldEl?.item === 'string'
          ? ldEl.item
          : typeof ldEl?.item?.['@id'] === 'string'
            ? ldEl.item['@id']
            : typeof ldEl?.item?.url === 'string'
              ? ldEl.item.url
              : '';

      if (!isLast) {
        if (!vis.href) {
          errors.push(`Breadcrumb (${page.relPath}): parent item #${expectedPos} ("${vis.name}") missing visible <a href>`);
        }
        const visParsed = vis.href ? parseBreadcrumbHref(vis.href, page.ownOrigin, false) : null;
        const ldParsed = parseBreadcrumbHref(rawLdItem, page.ownOrigin, true);

        if (visParsed?.error) {
          errors.push(`Breadcrumb (${page.relPath}): parent #${expectedPos} invalid visible href (${visParsed.error})`);
        } else if (visParsed?.hasTrailingSlash) {
          errors.push(`Breadcrumb (${page.relPath}): parent #${expectedPos} visible href "${vis.href}" has forbidden trailing slash`);
        }

        if (ldParsed.error) {
          errors.push(`Breadcrumb (${page.relPath}): parent #${expectedPos} invalid JSON-LD item (${ldParsed.error})`);
        } else if (ldParsed.hasTrailingSlash) {
          errors.push(`Breadcrumb (${page.relPath}): parent #${expectedPos} JSON-LD item "${rawLdItem}" has forbidden trailing slash`);
        }

        if (visParsed && !visParsed.error && !ldParsed.error && visParsed.route !== ldParsed.route) {
          errors.push(
            `Breadcrumb (${page.relPath}): parent #${expectedPos} URL mismatch — visible "${vis.href}" (${visParsed.route}) vs JSON-LD "${rawLdItem}" (${ldParsed.route})`,
          );
        }

        const parentRoute = !ldParsed.error ? ldParsed.route : visParsed && !visParsed.error ? visParsed.route : null;
        if (parentRoute) {
          if (!builtIndexableRoutes.has(parentRoute)) {
            errors.push(
              `Breadcrumb (${page.relPath}): parent #${expectedPos} route "${parentRoute}" is not a built indexable route in dist/`,
            );
          }
          if (page.route.startsWith('/tools/') && parentRoute === '/guides') {
            errors.push(
              `Breadcrumb (${page.relPath}): /tools/* page must not use "/guides" as a breadcrumb parent`,
            );
          }
        }
      } else if (rawLdItem) {
        const ldParsed = parseBreadcrumbHref(rawLdItem, page.ownOrigin, true);
        if (ldParsed.error) {
          errors.push(`Breadcrumb (${page.relPath}): current item #${expectedPos} invalid JSON-LD item (${ldParsed.error})`);
        } else if (ldParsed.hasTrailingSlash) {
          errors.push(`Breadcrumb (${page.relPath}): current item #${expectedPos} JSON-LD item "${rawLdItem}" has forbidden trailing slash`);
        } else if (ldParsed.route !== page.route) {
          errors.push(
            `Breadcrumb (${page.relPath}): current item #${expectedPos} JSON-LD item "${ldParsed.route}" does not match page route "${page.route}"`,
          );
        }
      }
    }
  }

  // 5. Gate 2 (Page-level exact normalized checks) & Gate 3 (Duplicate title/h1/description)
  const seenTitles = new Map();
  const seenH1s = new Map();
  const seenDescs = new Map();

  for (const page of indexablePages) {
    if (page.normTitle) {
      if (seenTitles.has(page.normTitle)) {
        errors.push(`Gate 3 (Duplicate <title>): "${page.route}" duplicates "${seenTitles.get(page.normTitle)}"`);
      } else {
        seenTitles.set(page.normTitle, page.route);
      }
    }
    if (page.normH1) {
      if (seenH1s.has(page.normH1)) {
        errors.push(`Gate 3 (Duplicate <h1>): "${page.route}" duplicates "${seenH1s.get(page.normH1)}"`);
      } else {
        seenH1s.set(page.normH1, page.route);
      }
    }
    if (page.normDesc) {
      if (seenDescs.has(page.normDesc)) {
        errors.push(
          `Gate 3 (Duplicate <meta description>): "${page.route}" duplicates "${seenDescs.get(page.normDesc)}"`,
        );
      } else {
        seenDescs.set(page.normDesc, page.route);
      }
    }

    // Gate 2: exact normalized equality against OTHER routes' primaryKeyword or OWN route's excludes
    for (const [label, normVal] of [
      ['<title>', page.normTitle],
      ['<h1>', page.normH1],
    ]) {
      if (!normVal) continue;
      const ownerRoute = primaryOwners.get(normVal);
      if (ownerRoute && ownerRoute !== page.route) {
        errors.push(`Gate 2 (${label} collision): "${page.route}" exact-matches primaryKeyword of "${ownerRoute}"`);
      }
      const mapEntry = mapByRoute.get(page.route);
      if (mapEntry && Array.isArray(mapEntry.excludes)) {
        for (const excluded of mapEntry.excludes) {
          if (normalizeFa(excluded) === normVal) {
            errors.push(`Gate 2 (${label} excluded keyword): "${page.route}" exact-matches excluded term "${excluded}"`);
          }
        }
      }
    }
  }

  // 6. Gate 4: Compound-aware Persian Jaccard similarity on <title> and <h1>
  for (let i = 0; i < indexablePages.length; i += 1) {
    for (let j = i + 1; j < indexablePages.length; j += 1) {
      const a = indexablePages[i];
      const b = indexablePages[j];
      const sameType = a.type !== 'unknown' && a.type === b.type;

      for (const [field, tokensA, tokensB] of [
        ['<title>', a.titleTokens, b.titleTokens],
        ['<h1>', a.h1Tokens, b.h1Tokens],
      ]) {
        const minSize = Math.min(tokensA.size, tokensB.size);
        if (minSize < 3) continue;
        const sim = jaccardSimilarity(tokensA, tokensB);
        if (sameType && sim >= 0.85) {
          errors.push(
            `Gate 4 (High ${field} Jaccard=${sim.toFixed(2)}): same-type "${a.route}" vs "${b.route}"`,
          );
        } else if (sim >= 0.7) {
          warnings.push(
            `Gate 4 (${field} Jaccard=${sim.toFixed(2)}): "${a.route}" (${a.type}) vs "${b.route}" (${b.type})`,
          );
        }
      }
    }
  }

  if (warnings.length > 0) {
    console.warn(`⚠️  SEO Audit warnings (${warnings.length}):`);
    for (const warn of warnings) {
      console.warn(`  - ${warn}`);
    }
  }

  if (errors.length > 0) {
    console.error(`❌ SEO Audit failed with ${errors.length} error(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `✅ SEO Audit passed: ${indexablePages.length} indexable page(s), ${goCount} /go/ redirect route(s), ${mapByRoute.size} mapped route(s), Trust/YMYL checks, Breadcrumb parity, sitemap-index.xml, robots.txt, and llms.txt verified.`,
  );
}

runAudit().catch((err) => {
  console.error('❌ SEO Audit crashed:', err);
  process.exit(1);
});

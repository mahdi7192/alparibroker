import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const ROOT_DIR = process.cwd();
const SPEC_DIR = path.join(ROOT_DIR, 'spec');
const STATE_PATH = path.join(SPEC_DIR, 'state.json');
const TRUTH_DIR = path.join(SPEC_DIR, 'truth');
const TECH_TRUTH_DIR = path.join(TRUTH_DIR, 'tech');
const PAGES_TRUTH_DIR = path.join(TRUTH_DIR, 'pages');
const LINK_GRAPH_PATH = path.join(TRUTH_DIR, 'link-graph.json');
const SIGNALS_DIR = path.join(SPEC_DIR, 'signals');
const KEYWORD_RESEARCH_PATH = path.join(SIGNALS_DIR, 'keyword-research.json');
const GSC_LATEST_PATH = path.join(SIGNALS_DIR, 'gsc-latest.json');
const CHANGES_DIR = path.join(SPEC_DIR, 'changes');
const ARCHIVE_DIR = path.join(SPEC_DIR, 'archive');

const KEYWORD_MAP_PATH = path.join(ROOT_DIR, 'src/data/keyword-map.json');
const ALPARI_JSON_PATH = path.join(ROOT_DIR, 'src/data/alpari.json');
const AFFILIATE_JSON_PATH = path.join(ROOT_DIR, 'src/data/affiliate.json');
const SITE_TS_PATH = path.join(ROOT_DIR, 'src/data/site.ts');
const CONTENT_DIR = path.join(ROOT_DIR, 'src/content');

const STAGE_MACHINES = {
  tech: {
    'tech-design': ['proposed', 'designed', 'implementing', 'verifying', 'archived'],
    'tech-infra': ['proposed', 'designed', 'implementing', 'verifying', 'archived'],
    'tech-perf': ['proposed', 'designed', 'implementing', 'verifying', 'archived'],
    'tech-feature': ['proposed', 'designed', 'implementing', 'verifying', 'archived'],
  },
  content: {
    'new-article': [
      'discovered',
      'researched',
      'brief-ready',
      'producing',
      'verifying',
      'ready-to-publish',
      'archived',
    ],
    refresh: [
      'discovered',
      'researched',
      'brief-ready',
      'producing',
      'verifying',
      'ready-to-publish',
      'archived',
    ],
    consolidate: [
      'discovered',
      'researched',
      'brief-ready',
      'producing',
      'verifying',
      'ready-to-publish',
      'archived',
    ],
    'keyword-discovery': ['discovered', 'researched', 'verifying', 'archived'],
    'fact-sync': ['discovered', 'verified', 'applying', 'verifying', 'archived'],
    'verify-only': ['discovered', 'verified', 'applying', 'verifying', 'archived'],
  },
  hybrid: {
    'tool-page': [
      'discovered',
      'researched',
      'brief-ready',
      'designed',
      'producing',
      'verifying',
      'ready-to-publish',
      'archived',
    ],
  },
};

const HALF_SPACE_HINTS = [
  { bad: /می\s+شود/gu, good: 'می‌شود' },
  { bad: /نمی\s+شود/gu, good: 'نمی‌شود' },
  { bad: /حساب\s+ها/gu, good: 'حساب‌ها' },
  { bad: /معامله\s+گران/gu, good: 'معامله‌گران' },
  { bad: /به\s+روز\s*رسانی/gu, good: 'به‌روزرسانی' },
  { bad: /ثبت\s+نام/gu, good: 'ثبت‌نام' },
  { bad: /کش\s+بک/gu, good: 'کش‌بک' },
  { bad: /سواپ\s+فری/gu, good: 'سواپ‌فری' },
  { bad: /استاپ\s+اوت/gu, good: 'استاپ‌اوت' },
];

function todayIso() {
  return new Date().toISOString().slice(0, 10);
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

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function readJson(filePath) {
  const raw = await fs.readFile(filePath, 'utf8');
  return JSON.parse(raw);
}

async function writeJson(filePath, data) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, '\n');
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(normalized);
  if (!match) {
    return { data: {}, body: normalized };
  }
  const yamlText = match[1];
  const body = match[2];
  const data = {};
  const lines = yamlText.split('\n');
  let currentListKey = null;

  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const listItemMatch = /^\s+-\s+(.*)$/.exec(line);
    if (listItemMatch && currentListKey) {
      const val = listItemMatch[1].trim().replace(/^["']|["']$/g, '');
      if (!Array.isArray(data[currentListKey])) data[currentListKey] = [];
      data[currentListKey].push(val);
      continue;
    }
    const kvMatch = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (kvMatch) {
      const key = kvMatch[1];
      let val = kvMatch[2].trim();
      currentListKey = null;
      if (val === '') {
        currentListKey = key;
        data[key] = [];
      } else if (val === 'true') {
        data[key] = true;
      } else if (val === 'false') {
        data[key] = false;
      } else {
        data[key] = val.replace(/^["']|["']$/g, '');
      }
    }
  }
  return { data, body };
}

function parseCliArgs(argv) {
  const positionals = [];
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token.startsWith('--')) {
      const eqIdx = token.indexOf('=');
      if (eqIdx !== -1) {
        flags[token.slice(2, eqIdx)] = token.slice(eqIdx + 1);
      } else {
        const key = token.slice(2);
        const next = argv[i + 1];
        if (next && !next.startsWith('--')) {
          flags[key] = next;
          i += 1;
        } else {
          flags[key] = true;
        }
      }
    } else {
      positionals.push(token);
    }
  }
  return { positionals, flags };
}

function getStagesForChange(track, changeType) {
  const trackMap = STAGE_MACHINES[track];
  if (!trackMap) return null;
  return trackMap[changeType] ?? null;
}

function countLiteralMarkers(obj, marker, currentPath = '') {
  const matches = [];
  if (typeof obj === 'string') {
    if (obj.includes(marker)) {
      matches.push(currentPath || '(root)');
    }
    return matches;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      matches.push(...countLiteralMarkers(item, marker, `${currentPath}[${idx}]`));
    });
    return matches;
  }
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      const nextPath = currentPath ? `${currentPath}.${k}` : k;
      matches.push(...countLiteralMarkers(v, marker, nextPath));
    }
  }
  return matches;
}

async function listContentEntries() {
  const entries = [];
  for (const collection of ['guides', 'comparisons']) {
    const colDir = path.join(CONTENT_DIR, collection);
    if (!(await exists(colDir))) continue;
    const files = await fs.readdir(colDir);
    for (const fileName of files) {
      if (!fileName.endsWith('.md') && !fileName.endsWith('.mdx')) continue;
      const fullPath = path.join(colDir, fileName);
      const id = fileName.replace(/\.(md|mdx)$/i, '');
      const raw = await fs.readFile(fullPath, 'utf8');
      const { data, body } = parseFrontmatter(raw);
      entries.push({
        collection,
        id,
        route: `/${collection}/${id}`,
        filePath: fullPath,
        data,
        body,
      });
    }
  }
  return entries;
}

async function listPageTruthSpecs() {
  const specs = [];
  if (!(await exists(PAGES_TRUTH_DIR))) return specs;
  const files = await fs.readdir(PAGES_TRUTH_DIR);
  for (const fileName of files) {
    if (!fileName.endsWith('.spec.md')) continue;
    const fullPath = path.join(PAGES_TRUTH_DIR, fileName);
    const raw = await fs.readFile(fullPath, 'utf8');
    const { data } = parseFrontmatter(raw);
    if (data.route) {
      specs.push({ filePath: fullPath, data });
    }
  }
  return specs;
}

async function listActiveChanges() {
  const changes = [];
  if (!(await exists(CHANGES_DIR))) return changes;
  const dirs = await fs.readdir(CHANGES_DIR, { withFileTypes: true });
  for (const dirent of dirs) {
    if (!dirent.isDirectory()) continue;
    const changeDir = path.join(CHANGES_DIR, dirent.name);
    const metaPath = path.join(changeDir, 'meta.json');
    let meta = null;
    let metaError = null;
    try {
      meta = await readJson(metaPath);
    } catch (err) {
      metaError = err instanceof Error ? err.message : String(err);
    }
    changes.push({
      dirName: dirent.name,
      changeDir,
      metaPath,
      meta,
      metaError,
    });
  }
  changes.sort((a, b) => a.dirName.localeCompare(b.dirName));
  return changes;
}

async function countArchivedChanges() {
  if (!(await exists(ARCHIVE_DIR))) return 0;
  const entries = await fs.readdir(ARCHIVE_DIR, { withFileTypes: true });
  return entries.filter((e) => e.isDirectory()).length;
}

function getVerifyTier(route, intent, state) {
  const volatileSet = new Set(state?.verification?.volatileRoutes ?? []);
  if (volatileSet.has(route)) return 'volatile';
  if (intent === 'commercial' || intent === 'transactional' || intent === 'tool') return 'commercial';
  return 'evergreen';
}

function daysBetween(dateStr, nowDate = new Date()) {
  if (!dateStr) return null;
  const ts = Date.parse(String(dateStr));
  if (Number.isNaN(ts)) return null;
  const diffMs = nowDate.getTime() - ts;
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}

function extractHttpsUrls(markdown) {
  const urls = [...String(markdown).matchAll(/https:\/\/[^\s)>\]"'`]+/gi)].map((m) => m[0]);
  return urls.filter((u) => !/^https:\/\/(?:www\.)?example\.(?:com|org|net)/i.test(u));
}

function routeToContentFileCandidates(route) {
  const match = /^\/(guides|comparisons)\/([a-z0-9-]+)$/.exec(route ?? '');
  if (!match) return null;
  const [, collection, slug] = match;
  return [
    path.join(CONTENT_DIR, collection, `${slug}.mdx`),
    path.join(CONTENT_DIR, collection, `${slug}.md`),
  ];
}

function routeToTruthSlug(route) {
  if (!route || route === '/') return 'index';
  const clean = route.replace(/^\/+/, '');
  const parts = clean.split('/').filter(Boolean);
  return parts[parts.length - 1] || 'index';
}

async function computeStatusSnapshot() {
  const state = await readJson(STATE_PATH);
  const keywordMap = await readJson(KEYWORD_MAP_PATH);
  const alpari = await readJson(ALPARI_JSON_PATH);
  const affiliate = await readJson(AFFILIATE_JSON_PATH);
  const siteRaw = await fs.readFile(SITE_TS_PATH, 'utf8');
  const linkGraph = await readJson(LINK_GRAPH_PATH);
  const keywordResearch = await readJson(KEYWORD_RESEARCH_PATH);
  const gscLatest = await readJson(GSC_LATEST_PATH);
  const contentEntries = await listContentEntries();
  const pageTruthSpecs = await listPageTruthSpecs();
  const activeChanges = await listActiveChanges();
  const archivedCount = await countArchivedChanges();

  const todoVerifyPaths = countLiteralMarkers(alpari, 'TODO_VERIFY');
  const alpariSectionCounts = {};
  for (const p of todoVerifyPaths) {
    const top = p.split(/[.[]/)[0] || p;
    alpariSectionCounts[top] = (alpariSectionCounts[top] ?? 0) + 1;
  }

  const affiliateTodoCount =
    countLiteralMarkers(affiliate, 'REPLACE_WITH_NEW_REFERRAL_URL').length +
    countLiteralMarkers(affiliate, 'TODO_CONFIGURE').length;
  const siteTodoCount = (siteRaw.match(/TODO_CONFIGURE/g) ?? []).length;

  const contentByRoute = new Map(contentEntries.map((e) => [e.route, e]));
  const activeChangeByRoute = new Map();
  for (const ch of activeChanges) {
    if (ch.meta?.route) {
      activeChangeByRoute.set(ch.meta.route, ch.meta.id || ch.dirName);
    }
  }

  const routeCounts = {
    total: keywordMap.routes.length,
    live: 0,
    planned: 0,
    draftInContent: 0,
    inProgressChange: 0,
  };
  const clusterStats = {};

  const routeByPath = new Map();
  for (const r of keywordMap.routes) {
    routeByPath.set(r.route, r);
    const cluster = r.cluster || 'unknown';
    if (!clusterStats[cluster]) {
      clusterStats[cluster] = { total: 0, live: 0, inProgress: 0, draft: 0, planned: 0 };
    }
    clusterStats[cluster].total += 1;

    if (r.status === 'live') {
      routeCounts.live += 1;
      clusterStats[cluster].live += 1;
    } else if (activeChangeByRoute.has(r.route)) {
      routeCounts.inProgressChange += 1;
      clusterStats[cluster].inProgress += 1;
    } else if (contentByRoute.has(r.route)) {
      routeCounts.draftInContent += 1;
      clusterStats[cluster].draft += 1;
    } else {
      routeCounts.planned += 1;
      clusterStats[cluster].planned += 1;
    }
  }

  const liveRoutesSet = new Set(keywordMap.routes.filter((r) => r.status === 'live').map((r) => r.route));
  const slaDaysMap = state?.verification?.verifySlaDays ?? { volatile: 30, commercial: 90, evergreen: 180 };
  const stalePages = [];
  const checkedRoutesForSla = new Set();

  for (const entry of contentEntries) {
    if (entry.data.draft === true || entry.data.noindex === true) continue;
    checkedRoutesForSla.add(entry.route);
    const mapped = routeByPath.get(entry.route);
    const tier = getVerifyTier(entry.route, entry.data.intent || mapped?.intent, state);
    const slaDays = slaDaysMap[tier] ?? 90;
    const ageDays = daysBetween(entry.data.lastVerified);
    if (ageDays !== null && ageDays > slaDays) {
      stalePages.push({ route: entry.route, tier, ageDays, slaDays, lastVerified: entry.data.lastVerified });
    }
  }

  for (const spec of pageTruthSpecs) {
    const route = spec.data.route;
    if (!route || checkedRoutesForSla.has(route) || spec.data.status !== 'live') continue;
    const mapped = routeByPath.get(route);
    const tier = spec.data.verifyTier || getVerifyTier(route, mapped?.intent, state);
    const slaDays = slaDaysMap[tier] ?? 90;
    const ageDays = daysBetween(spec.data.lastVerified);
    if (ageDays !== null && ageDays > slaDays) {
      stalePages.push({ route, tier, ageDays, slaDays, lastVerified: spec.data.lastVerified });
    }
  }

  const pendingLinks = Array.isArray(linkGraph.pendingLinks) ? linkGraph.pendingLinks : [];
  const actionablePendingLinks = pendingLinks.filter((lnk) => liveRoutesSet.has(lnk.to));

  const liveArticlesCount = contentEntries.filter((e) => e.data.draft !== true && e.data.noindex !== true).length;

  return {
    state,
    keywordMap,
    alpari,
    keywordResearch,
    gscLatest,
    contentEntries,
    liveArticlesCount,
    routeCounts,
    clusterStats,
    todoVerify: {
      total: todoVerifyPaths.length,
      sections: alpariSectionCounts,
      paths: todoVerifyPaths,
    },
    configTodo: {
      affiliate: affiliateTodoCount,
      siteContact: siteTodoCount,
    },
    activeChanges: activeChanges.map((ch) => ({
      id: ch.meta?.id ?? ch.dirName,
      track: ch.meta?.track ?? 'unknown',
      changeType: ch.meta?.changeType ?? 'unknown',
      stage: ch.meta?.stage ?? 'invalid',
      priority: ch.meta?.priority ?? 99,
      route: ch.meta?.route ?? null,
      title: ch.meta?.title ?? '',
      humanGate: ch.meta?.humanGate ?? 'none',
      blockers: ch.meta?.blockers ?? [],
      metaError: ch.metaError,
    })),
    archivedCount,
    stalePages,
    pendingLinksCount: pendingLinks.length,
    actionablePendingLinks,
  };
}

async function cmdStatus(flags) {
  const snap = await computeStatusSnapshot();
  if (flags.json) {
    console.log(JSON.stringify(snap, null, 2));
    return;
  }

  console.log('=== Alpari Broker Spec-Ops Dashboard ===');
  console.log(
    `Project Stage: ${snap.state.projectStage} | Active Phase: ${snap.state.activePhase} | GSC: ${snap.state.gsc.mode}`,
  );
  console.log(
    `Routes (${snap.routeCounts.total} mapped): live=${snap.routeCounts.live}, in-progress=${snap.routeCounts.inProgressChange}, draft-mdx=${snap.routeCounts.draftInContent}, planned=${snap.routeCounts.planned} | Live Articles=${snap.liveArticlesCount}`,
  );
  console.log(
    `Keyword Research: ${snap.keywordResearch.meta?.status ?? 'unknown'} (${snap.keywordResearch.validatedRoutes?.length ?? 0} validated, ${snap.keywordResearch.candidates?.length ?? 0} candidates)`,
  );
  console.log(
    `SSOT Blockers: alpari.json TODO_VERIFY=${snap.todoVerify.total} (${Object.entries(snap.todoVerify.sections)
      .map(([k, v]) => `${k}:${v}`)
      .join(', ')}) | Secret/Domain Config TODO=${snap.configTodo.affiliate + snap.configTodo.siteContact}`,
  );
  console.log(
    `Changes: active=${snap.activeChanges.length}, archived=${snap.archivedCount} | Stale Pages=${snap.stalePages.length} | Pending Links=${snap.pendingLinksCount} (actionable=${snap.actionablePendingLinks.length})`,
  );

  console.log('\nClusters:');
  for (const [cluster, st] of Object.entries(snap.clusterStats)) {
    console.log(
      `  - ${cluster}: total=${st.total} (live=${st.live}, in-progress=${st.inProgress}, draft=${st.draft}, planned=${st.planned})`,
    );
  }

  console.log('\nActive Change Packets:');
  if (snap.activeChanges.length === 0) {
    console.log('  (none)');
  } else {
    for (const ch of snap.activeChanges) {
      const blockerText = ch.blockers.length > 0 ? ` | blockers=${ch.blockers.length}` : '';
      const routeText = ch.route ? ` | route=${ch.route}` : '';
      console.log(
        `  - [P${ch.priority}] ${ch.id} (${ch.track}/${ch.changeType}) -> stage="${ch.stage}"${routeText}${blockerText}`,
      );
    }
  }

  if (snap.stalePages.length > 0) {
    console.log('\nStale Pages Exceeding Verification SLA:');
    for (const sp of snap.stalePages) {
      console.log(`  - ${sp.route} (${sp.tier}: ${sp.ageDays}d > ${sp.slaDays}d, lastVerified=${sp.lastVerified})`);
    }
  }

  if (snap.actionablePendingLinks.length > 0) {
    console.log('\nActionable Pending Inbound Links (target route is now live):');
    for (const lnk of snap.actionablePendingLinks) {
      console.log(`  - Add link in ${lnk.from} -> ${lnk.to} (anchor: "${lnk.suggestedAnchor}")`);
    }
  }
}

function buildNextRecommendations(snap) {
  const recommendations = [];
  const activeRouteSet = new Set(snap.activeChanges.map((c) => c.route).filter(Boolean));
  const sortedActive = [...snap.activeChanges].sort((a, b) => {
    const aBlocked = a.blockers.length > 0 ? 1 : 0;
    const bBlocked = b.blockers.length > 0 ? 1 : 0;
    if (aBlocked !== bBlocked) return aBlocked - bBlocked;
    return a.priority - b.priority;
  });

  if (snap.state.projectStage === 'greenfield') {
    for (const ch of sortedActive) {
      const stages = getStagesForChange(ch.track, ch.changeType) ?? [];
      const curIdx = stages.indexOf(ch.stage);
      const nextStage = curIdx >= 0 && curIdx + 1 < stages.length ? stages[curIdx + 1] : null;
      let suggestedCmd = `pnpm run spec:validate ${ch.id}`;
      if (nextStage === 'archived') {
        suggestedCmd = `pnpm run spec:archive ${ch.id}`;
      } else if (nextStage) {
        suggestedCmd = `pnpm run spec:advance ${ch.id} ${nextStage}`;
      }

      let reason = `Active ${ch.track}/${ch.changeType} at stage "${ch.stage}"`;
      if (ch.changeType === 'fact-sync' && snap.todoVerify.total > 0) {
        reason = `Resolves ${snap.todoVerify.total} TODO_VERIFY markers in src/data/alpari.json before Phase 2 content`;
      } else if (ch.changeType === 'keyword-discovery' && snap.keywordResearch.meta?.status === 'unverified-seed') {
        reason = 'Validates the 42-route seed map against live Persian Google SERP & Top-5 competitors';
      } else if (ch.changeType === 'tech-design') {
        reason = 'Unlocks Phase 1 DESIGN.md, Persian typography, and dynamic article templates';
      }

      recommendations.push({
        priority: ch.priority,
        category: 'active-change',
        target: ch.id,
        reason,
        nextCommand: suggestedCmd,
        humanGate: ch.humanGate,
      });
    }

    const wave1 = snap.state.waves?.wave1 ?? [];
    for (const route of wave1) {
      if (recommendations.length >= 5) break;
      const mapped = snap.keywordMap.routes.find((r) => r.route === route);
      if (!mapped || mapped.status === 'live' || activeRouteSet.has(route)) continue;
      const slug = routeToTruthSlug(route);
      const isTool = mapped.type === 'tools';
      recommendations.push({
        priority: 3,
        category: 'wave1-planned',
        target: route,
        reason: `Wave 1 pillar/money route ("${mapped.primaryKeyword}") — create after wave0 blockers`,
        nextCommand: isTool
          ? `pnpm run spec:new hybrid tool-page ${slug} --route=${route}`
          : `pnpm run spec:new content new-article ${slug} --route=${route}`,
        humanGate: 'auto-after-maker-checker',
      });
    }
  } else {
    const alerts = snap.gscLatest?.alerts ?? {};
    for (const item of alerts.cannibalization ?? []) {
      recommendations.push({
        priority: 1,
        category: 'gsc-cannibalization',
        target: item.query,
        reason: `GSC cannibalization detected across ${item.pages?.map((p) => p.page).join(', ')}`,
        nextCommand: `pnpm run spec:new content consolidate ${normalizeFa(item.query).replace(/\s+/g, '-').slice(0, 32) || 'query-merge'}`,
      });
    }
    for (const item of alerts.decay ?? []) {
      recommendations.push({
        priority: 1,
        category: 'gsc-decay',
        target: item.route || item.key,
        reason: `Traffic decay (${item.dropPercent}% click drop)`,
        nextCommand: `pnpm run spec:new content refresh ${routeToTruthSlug(item.route || item.key)} --route=${item.route || item.key}`,
      });
    }
    for (const ch of sortedActive) {
      const stages = getStagesForChange(ch.track, ch.changeType) ?? [];
      const curIdx = stages.indexOf(ch.stage);
      const nextStage = curIdx >= 0 && curIdx + 1 < stages.length ? stages[curIdx + 1] : null;
      recommendations.push({
        priority: ch.priority,
        category: 'active-change',
        target: ch.id,
        reason: `Continue active change at stage "${ch.stage}"`,
        nextCommand: nextStage === 'archived' ? `pnpm run spec:archive ${ch.id}` : `pnpm run spec:advance ${ch.id} ${nextStage ?? ch.stage}`,
      });
    }
    for (const item of alerts.strikingDistance ?? []) {
      recommendations.push({
        priority: 2,
        category: 'gsc-striking-distance',
        target: item.page || item.query,
        reason: `Striking distance pos=${item.position}, impressions=${item.impressions}`,
        nextCommand: item.page ? `pnpm run spec:new content refresh ${routeToTruthSlug(item.page)} --route=${item.page}` : 'pnpm run spec:status',
      });
    }
    for (const sp of snap.stalePages) {
      recommendations.push({
        priority: 2,
        category: 'verify-sla',
        target: sp.route,
        reason: `lastVerified age (${sp.ageDays}d) exceeds ${sp.tier} SLA (${sp.slaDays}d)`,
        nextCommand: `pnpm run spec:new content verify-only verify-${routeToTruthSlug(sp.route)} --route=${sp.route}`,
      });
    }
    for (const lnk of snap.actionablePendingLinks) {
      recommendations.push({
        priority: 2,
        category: 'pending-inbound-link',
        target: `${lnk.from} -> ${lnk.to}`,
        reason: `Target ${lnk.to} is live; add inbound link in ${lnk.from}`,
        nextCommand: `pnpm run spec:new content refresh ${routeToTruthSlug(lnk.from)} --route=${lnk.from}`,
      });
    }
    for (const r of snap.keywordMap.routes) {
      if (r.status === 'planned' && !activeRouteSet.has(r.route)) {
        const slug = routeToTruthSlug(r.route);
        recommendations.push({
          priority: 3,
          category: 'planned-route',
          target: r.route,
          reason: `Planned ${r.cluster} route ("${r.primaryKeyword}")`,
          nextCommand:
            r.type === 'tools'
              ? `pnpm run spec:new hybrid tool-page ${slug} --route=${r.route}`
              : `pnpm run spec:new content new-article ${slug} --route=${r.route}`,
        });
      }
    }
  }

  return recommendations.slice(0, 5);
}

async function cmdNext(flags) {
  const snap = await computeStatusSnapshot();
  const top5 = buildNextRecommendations(snap);
  if (flags.json) {
    console.log(JSON.stringify({ projectStage: snap.state.projectStage, recommendations: top5 }, null, 2));
    return;
  }

  console.log(`=== Top Recommended Next Actions (stage: ${snap.state.projectStage}) ===`);
  if (top5.length === 0) {
    console.log('All mapped work is complete and up to date.');
    return;
  }
  top5.forEach((rec, i) => {
    console.log(`${i + 1}. [P${rec.priority}] (${rec.category}) ${rec.target}`);
    console.log(`   Why:  ${rec.reason}`);
    console.log(`   Next: ${rec.nextCommand}`);
  });
}

function buildResearchTemplate({ changeId, changeType, routeInfo, clusterSiblings, isBrownfield }) {
  const kwPrimary = routeInfo?.primaryKeyword ?? '<!-- FILL: کلمه کلیدی اصلی -->';
  const kwSec = routeInfo?.secondaryKeywords?.length ? routeInfo.secondaryKeywords.join('، ') : '<!-- FILL: کلمات کلیدی فرعی -->';
  const excludes = routeInfo?.excludes?.length ? routeInfo.excludes.join('، ') : 'ندارد';
  const siblingsText =
    clusterSiblings.length > 0
      ? clusterSiblings.map((s) => `- \`${s.route}\` (${s.status}): ${s.primaryKeyword}`).join('\n')
      : '- مسیر دیگری در این کلاستر ثبت نشده است.';

  const brownfieldSection = isBrownfield
    ? `
## ۴. ممیزی هم‌پوشانی با مقالات موجود (Brownfield Overlap Audit)
<!-- FILL: بررسی کامل H1/H2های مقالات منتشرشده هم‌کلاستر؛ تصمیم قطعی که چرا این موضوع نیاز به URL مستقل دارد (یا باید در صفحه قبلی ادغام شود). -->
`
    : '';

  return `# پژوهش SERP، رقبا و منابع رسمی — \`${changeId}\` (${changeType})

- **مسیر هدف:** \`${routeInfo?.route ?? 'نامشخص'}\`
- **کلاستر / نیت:** \`${routeInfo?.cluster ?? 'نامشخص'}\` / \`${routeInfo?.intent ?? 'نامشخص'}\`
- **کلمه کلیدی اصلی:** ${kwPrimary}
- **کلمات کلیدی فرعی:** ${kwSec}
- **موارد ممنوع (Excludes):** ${excludes}

## ۱. بررسی هم‌مسیرهای کلاستر در نقشه سایت
${siblingsText}

## ۲. تحلیل ۵ رقیب برتر گوگل فارسی (SERP Top-5)
<!-- FILL: حداقل ۲ لینک https:// معتبر از نتایج صفحه اول گوگل فارسی + ساختار تیترهای رقبا + خطاها یا اطلاعات منقضی‌شده آن‌ها را ثبت کنید. -->

| رتبه | دامنه و URL رقیب (\`https://\`) | نقاط قوت / المان‌ها | خطاها و شکاف‌ها (فرصت Information Gain ما) |
| :--- | :--- | :--- | :--- |
| ۱ | — | — | — |

## ۳. منابع رسمی Tier 1–4 و استعلام \`alpari.json\`
<!-- FILL: لینک مستقیم https:// به منابع رسمی آلپاری، رجیستری یا مدارک پرداخت را ثبت کنید. -->
${brownfieldSection}
`;
}

function buildBriefTemplate({ changeId, changeType, routeInfo, isBrownfield }) {
  const retroHint = isBrownfield
    ? '<!-- FILL: فهرست ۲ تا ۵ مقاله منتشرشده قبلی که باید در این تغییر به‌روزرسانی شوند و به این صفحه لینک بدهند (الزامی در وضعیت Brownfield). -->'
    : '<!-- FILL: لینک‌های برگشتی موردنیاز از صفحات زنده فعلی یا ثبت در spec/truth/link-graph.json برای صفحات planned. -->';

  return `# بریف و اسپک سئو — \`${changeId}\` (${changeType})

- **مسیر هدف:** \`${routeInfo?.route ?? 'نامشخص'}\`
- **Title پیشنهادی (<= ۶۰ کاراکتر):** <!-- FILL: عنوان سئو -->
- **H1 پیشنهادی:** <!-- FILL: تیتر یک صفحه -->
- **Meta Description (۱۲۰ تا ۱۵۵ کاراکتر):** <!-- FILL: توضیحات متا -->

## Information Gain
<!-- FILL: دقیقاً چه داده رسمی، فرمول محاسباتی، مقایسه تناقض EN-vs-FA یا ابزار/جدولی در این صفحه هست که ۵ رقیب اول گوگل ندارند؟ -->

## ساختار پیشنهادی (\`H2\` / \`H3\`) و دلتای تغییر
<!-- FILL: طرح کلی تیترها (یا برای refresh: بخش‌های ADDED / MODIFIED / REMOVED) + فیلدهای موردنیاز از src/data/alpari.json -->

## Asset Manifest
<!-- FILL: فهرست دقیق Assetهای سبک (نمودار SVG داده‌محور، جدول مقایسه، تصویر OG با width/height و alt فارسی؛ بدون اسکرین‌شات جعلی حساب لایو) یا ذکر صریح عدم نیاز با دلیل. -->

## Internal Link Delta
### لینک‌های خروجی از این صفحه (به پیلار، هم‌سطح‌ها و ماشین‌حساب‌ها)
<!-- FILL: مسیر هدف + انکرتکست فارسی پیشنهادی -->

### لینک‌های برگشتی (Retroactive Inbound Links)
${retroHint}
`;
}

function buildEvidenceTemplate({ changeId, changeType, routeInfo }) {
  return `# شواهد راستی‌آزمایی رسمی — \`${changeId}\` (${changeType})

- **مسیر یا دامنه مرتبط:** \`${routeInfo?.route ?? 'src/data/alpari.json'}\`

## شواهد استعلام‌شده از منابع Tier 1–4
<!-- FILL: حداقل یک لینک مستقیم https:// به منبع رسمی + نقل‌قول/مقدار مشاهده‌شده + تاریخ بررسی را وارد کنید. -->

| فیلد یا موضوع | سطح منبع (Tier) | لینک مستقیم (\`https://\`) | مقدار مشاهده‌شده | تاریخ بررسی |
| :--- | :--- | :--- | :--- | :--- |
| — | — | — | — | — |
`;
}

function buildProposalTemplate({ changeId, changeType, title }) {
  return `# پروپوزال تغییر فنی: ${title} (\`${changeId}\`)

- **نوع تغییر:** \`${changeType}\`

## ۱. مسئله و هدف تغییر
<!-- FILL: شرح مشکل فنی، تاثیر بر Lighthouse / CLS / UX / زیرساخت و معیار موفقیت -->

## ۲. فایل‌ها و مسیرهای درگیر
<!-- FILL: فهرست فایل‌های src/ یا scripts/ درگیر بدون نقض DESIGN.md -->
`;
}

function buildDesignTemplate({ changeId, track }) {
  return `# طراحی فنی و معماری — \`${changeId}\` (${track})

<!-- FILL: معماری کامپوننت، ساختار داده، بودجه جاوااسکریپت (۰ پیش‌فرض یا client:visible) و نکات RTL/WCAG را تکمیل کنید. -->
`;
}

function buildVerifyReportTemplate({ changeId, track, changeType }) {
  return `# گزارش راستی‌آزمایی مستقل — \`${changeId}\`

- **مسیر / نوع:** \`${track}/${changeType}\`

## ۱. گیت‌های ماشینی
<!-- FILL: نتیجه pnpm check && pnpm build && pnpm run seo:audit && pnpm run spec:validate ${changeId} -->

## ۲. بررسی بازرس مستقل (Independent Verifier)
<!-- FILL: تطبیق منابع رسمی، مرز هم‌نوع‌خواری، نبود ادعای جعلی، کیفیت نگارش فارسی و نیم‌فاصله -->
`;
}

function buildTasksTemplate({ changeId, track, changeType }) {
  if (track === 'tech') {
    return `# چک‌لیست اجرای \`${changeId}\`

- [ ] تکمیل \`proposal.md\` و \`design.md\`
- [ ] دریافت تایید موردنیاز (در صورت وجود تغییر بصری)
- [ ] پیاده‌سازی تغییر فنی با رعایت بودجه ۰ جاوااسکریپت پیش‌فرض و قوانین Astro 7
- [ ] اجرای گیت ماشینی و ثبت گزارش در \`verify-report.md\`
`;
  }
  if (changeType === 'fact-sync' || changeType === 'verify-only') {
    return `# چک‌لیست اجرای \`${changeId}\`

- [ ] استعلام مستقیم منابع رسمی Tier 1–4 و تکمیل \`evidence.md\`
- [ ] به‌روزرسانی \`src/data/alpari.json\` و صفحات وابسته (یا فقط \`lastVerified\` در \`verify-only\`)
- [ ] اجرای \`pnpm check && pnpm build && pnpm run seo:audit && pnpm run spec:validate ${changeId}\`
- [ ] بازبینی مستقل ایجنت دوم و تکمیل \`verify-report.md\`
`;
  }
  if (changeType === 'keyword-discovery') {
    return `# چک‌لیست اجرای \`${changeId}\`

- [ ] سرچ زنده گوگل فارسی و ثبت تحلیل رقبا در \`research.md\`
- [ ] به‌روزرسانی \`spec/signals/keyword-research.json\` و اولویت موج‌ها در \`spec/state.json\`
- [ ] اجرای گیت ماشینی و تکمیل \`verify-report.md\`
`;
  }
  return `# چک‌لیست اجرای \`${changeId}\`

- [ ] اجرای سرچ زنده SERP، تحلیل ۵ رقیب و ثبت منابع در \`research.md\`
- [ ] تدوین \`brief.md\` شامل Information Gain، Asset Manifest و Internal Link Delta
- [ ] تولید Assetها، نگارش/بازنگری MDX و اعمال لینک‌های برگشتی
- [ ] اجرای \`pnpm check && pnpm build && pnpm run seo:audit && pnpm run spec:validate ${changeId}\`
- [ ] بازبینی مستقل ایجنت دوم (Maker-Checker) و ثبت نتیجه در \`verify-report.md\`
`;
}

async function cmdNew(positionals, flags) {
  const [track, changeType, rawSlug] = positionals;
  if (!track || !changeType || !rawSlug) {
    console.error('Usage: pnpm run spec:new <tech|content|hybrid> <changeType> <slug> [--route=/...] [--title="..."] [--priority=2]');
    process.exit(1);
  }
  const stages = getStagesForChange(track, changeType);
  if (!stages) {
    const allowed = Object.entries(STAGE_MACHINES)
      .map(([t, map]) => `${t}: ${Object.keys(map).join(', ')}`)
      .join(' | ');
    console.error(`❌ Invalid track/changeType "${track}/${changeType}". Allowed: ${allowed}`);
    process.exit(1);
  }
  if (!/^[a-z0-9][a-z0-9-]*$/.test(rawSlug)) {
    console.error(`❌ Invalid slug "${rawSlug}". Must be lowercase ASCII kebab-case (^[a-z0-9][a-z0-9-]*$).`);
    process.exit(1);
  }

  let prefix = track;
  if (track === 'content' && (changeType === 'fact-sync' || changeType === 'verify-only')) {
    prefix = 'fact';
  }
  const changeId = rawSlug.startsWith(`${prefix}-`) ? rawSlug : `${prefix}-${rawSlug}`;
  const changeDir = path.join(CHANGES_DIR, changeId);
  if (await exists(changeDir)) {
    console.error(`❌ Change directory already exists: spec/changes/${changeId}`);
    process.exit(1);
  }

  const state = await readJson(STATE_PATH);
  const keywordMap = await readJson(KEYWORD_MAP_PATH);
  const contentEntries = await listContentEntries();
  const liveArticlesCount = contentEntries.filter((e) => e.data.draft !== true && e.data.noindex !== true).length;
  const isBrownfield = state.projectStage !== 'greenfield' || liveArticlesCount > 0;

  const route = typeof flags.route === 'string' ? flags.route : null;
  let routeInfo = null;
  let clusterSiblings = [];
  if (route) {
    routeInfo = keywordMap.routes.find((r) => r.route === route) ?? { route, cluster: 'unregistered', intent: 'commercial' };
    if (routeInfo.cluster && routeInfo.cluster !== 'unregistered') {
      clusterSiblings = keywordMap.routes.filter((r) => r.cluster === routeInfo.cluster && r.route !== route);
    }
    if (!keywordMap.routes.some((r) => r.route === route)) {
      console.warn(`⚠️  Route "${route}" is not yet in src/data/keyword-map.json (treat as candidate until approved into map).`);
    }
  }

  const priority = flags.priority ? Number(flags.priority) : 2;
  const title =
    typeof flags.title === 'string'
      ? flags.title
      : routeInfo?.primaryKeyword
        ? `${changeType}: ${routeInfo.primaryKeyword}`
        : `${track}/${changeType}: ${changeId}`;

  const initialStage = stages[0];
  const today = todayIso();
  const humanGate =
    track === 'tech' && changeType === 'tech-design'
      ? 'required-before-implementing'
      : track === 'tech'
        ? 'auto-after-verify'
        : 'auto-after-maker-checker';

  const meta = {
    id: changeId,
    track,
    changeType,
    stage: initialStage,
    priority: Number.isFinite(priority) ? priority : 2,
    projectStageAtCreation: state.projectStage,
    route,
    title,
    dependsOnFacts: [],
    blockers: [],
    humanGate,
    verification: {
      automatedPassed: false,
      independentVerifierPassed: false,
      verifierSummary: '',
    },
    createdAt: today,
    updatedAt: today,
    history: [
      {
        stage: initialStage,
        date: today,
        note: `Created via spec:new (${track}/${changeType})`,
      },
    ],
  };

  await fs.mkdir(changeDir, { recursive: true });
  await writeJson(path.join(changeDir, 'meta.json'), meta);
  await fs.writeFile(path.join(changeDir, 'tasks.md'), buildTasksTemplate({ changeId, track, changeType }), 'utf8');
  await fs.writeFile(
    path.join(changeDir, 'verify-report.md'),
    buildVerifyReportTemplate({ changeId, track, changeType }),
    'utf8',
  );

  if (track === 'tech') {
    await fs.writeFile(path.join(changeDir, 'proposal.md'), buildProposalTemplate({ changeId, changeType, title }), 'utf8');
    await fs.writeFile(path.join(changeDir, 'design.md'), buildDesignTemplate({ changeId, track }), 'utf8');
  } else if (changeType === 'fact-sync' || changeType === 'verify-only') {
    await fs.writeFile(path.join(changeDir, 'evidence.md'), buildEvidenceTemplate({ changeId, changeType, routeInfo }), 'utf8');
  } else if (changeType === 'keyword-discovery') {
    await fs.writeFile(
      path.join(changeDir, 'research.md'),
      buildResearchTemplate({ changeId, changeType, routeInfo, clusterSiblings, isBrownfield }),
      'utf8',
    );
  } else {
    await fs.writeFile(
      path.join(changeDir, 'research.md'),
      buildResearchTemplate({ changeId, changeType, routeInfo, clusterSiblings, isBrownfield }),
      'utf8',
    );
    await fs.writeFile(
      path.join(changeDir, 'brief.md'),
      buildBriefTemplate({ changeId, changeType, routeInfo, isBrownfield }),
      'utf8',
    );
    if (track === 'hybrid') {
      await fs.writeFile(path.join(changeDir, 'design.md'), buildDesignTemplate({ changeId, track }), 'utf8');
    }
  }

  console.log(`✅ Created change packet at spec/changes/${changeId} (stage: ${initialStage})`);
}

function getRequiredFilesForChange(track, changeType) {
  const base = ['meta.json', 'tasks.md', 'verify-report.md'];
  if (track === 'tech') return [...base, 'proposal.md', 'design.md'];
  if (changeType === 'fact-sync' || changeType === 'verify-only') return [...base, 'evidence.md'];
  if (changeType === 'keyword-discovery') return [...base, 'research.md'];
  if (track === 'hybrid') return [...base, 'research.md', 'brief.md', 'design.md'];
  return [...base, 'research.md', 'brief.md'];
}

async function validateChangePacket(changeDir, overrideStage, state, keywordMap) {
  const errors = [];
  const warnings = [];
  const dirName = path.basename(changeDir);
  const metaPath = path.join(changeDir, 'meta.json');

  let meta;
  try {
    meta = await readJson(metaPath);
  } catch (err) {
    errors.push(`${dirName}: invalid or missing meta.json (${err instanceof Error ? err.message : String(err)})`);
    return { errors, warnings, meta: null };
  }

  const requiredMetaKeys = ['id', 'track', 'changeType', 'stage', 'priority', 'createdAt', 'updatedAt', 'verification'];
  for (const key of requiredMetaKeys) {
    if (meta[key] === undefined || meta[key] === null || meta[key] === '') {
      errors.push(`${dirName}: meta.json missing required field "${key}"`);
    }
  }

  const stages = getStagesForChange(meta.track, meta.changeType);
  if (!stages) {
    errors.push(`${dirName}: invalid track/changeType "${meta.track}/${meta.changeType}"`);
    return { errors, warnings, meta };
  }

  const effectiveStage = overrideStage ?? meta.stage;
  const stageIdx = stages.indexOf(effectiveStage);
  if (stageIdx === -1) {
    errors.push(`${dirName}: invalid stage "${effectiveStage}" for ${meta.track}/${meta.changeType} (allowed: ${stages.join(', ')})`);
    return { errors, warnings, meta };
  }

  const requiredFiles = getRequiredFilesForChange(meta.track, meta.changeType);
  for (const fileName of requiredFiles) {
    if (!(await exists(path.join(changeDir, fileName)))) {
      errors.push(`${dirName}: missing required file "${fileName}"`);
    }
  }

  if (errors.length > 0) {
    return { errors, warnings, meta };
  }

  const hasStageAtOrAfter = (stageName) => {
    const targetIdx = stages.indexOf(stageName);
    return targetIdx !== -1 && stageIdx >= targetIdx;
  };

  if (hasStageAtOrAfter('researched')) {
    const researchPath = path.join(changeDir, 'research.md');
    const raw = await fs.readFile(researchPath, 'utf8');
    if (raw.includes('<!-- FILL:')) {
      errors.push(`${dirName}: research.md still contains unfilled <!-- FILL: --> markers`);
    }
    const urls = extractHttpsUrls(raw);
    if (urls.length < 2) {
      errors.push(`${dirName}: research.md must include at least 2 real https:// URLs (found ${urls.length})`);
    }
  }

  if (hasStageAtOrAfter('verified')) {
    const evidencePath = path.join(changeDir, 'evidence.md');
    const raw = await fs.readFile(evidencePath, 'utf8');
    if (raw.includes('<!-- FILL:')) {
      errors.push(`${dirName}: evidence.md still contains unfilled <!-- FILL: --> markers`);
    }
    const urls = extractHttpsUrls(raw);
    if (urls.length < 1) {
      errors.push(`${dirName}: evidence.md must include at least 1 real https:// primary source URL`);
    }
  }

  if (hasStageAtOrAfter('designed')) {
    const designPath = path.join(changeDir, 'design.md');
    const raw = await fs.readFile(designPath, 'utf8');
    if (raw.includes('<!-- FILL:')) {
      errors.push(`${dirName}: design.md still contains unfilled <!-- FILL: --> markers`);
    }
  }

  if (hasStageAtOrAfter('brief-ready')) {
    const briefPath = path.join(changeDir, 'brief.md');
    const raw = await fs.readFile(briefPath, 'utf8');
    if (raw.includes('<!-- FILL:')) {
      errors.push(`${dirName}: brief.md still contains unfilled <!-- FILL: --> markers`);
    }
    for (const heading of ['Information Gain', 'Asset Manifest', 'Internal Link Delta']) {
      if (!raw.toLowerCase().includes(heading.toLowerCase())) {
        errors.push(`${dirName}: brief.md missing required section "${heading}"`);
      }
    }
    if (state.projectStage !== 'greenfield') {
      const retroMatch = /###\s*لینک‌های برگشتی[^\n]*\n([\s\S]*?)(?:\n##|$)/i.exec(raw);
      const retroBody = (retroMatch?.[1] ?? '').replace(/<!--[\s\S]*?-->/g, '').trim();
      if (!retroBody) {
        errors.push(`${dirName}: brief.md Retroactive Inbound Links cannot be empty when projectStage="${state.projectStage}"`);
      }
    }
  }

  if (hasStageAtOrAfter('producing') && (meta.changeType === 'new-article' || meta.changeType === 'refresh')) {
    if (meta.route && /^\/(?:guides|comparisons)\/[a-z0-9-]+$/.test(meta.route)) {
      if (!keywordMap.routes.some((r) => r.route === meta.route)) {
        errors.push(`${dirName}: route "${meta.route}" must be registered in src/data/keyword-map.json before producing`);
      }
      const candidates = routeToContentFileCandidates(meta.route);
      let foundFile = null;
      for (const cand of candidates ?? []) {
        if (await exists(cand)) {
          foundFile = cand;
          break;
        }
      }
      if (!foundFile) {
        errors.push(`${dirName}: target content file not found for route "${meta.route}" (.md or .mdx in src/content/)`);
      } else {
        const rawContent = await fs.readFile(foundFile, 'utf8');
        const { data, body } = parseFrontmatter(rawContent);
        for (const hint of HALF_SPACE_HINTS) {
          if (hint.bad.test(rawContent)) {
            warnings.push(`${dirName}: half-space hygiene hint in ${path.relative(ROOT_DIR, foundFile)} (prefer "${hint.good}")`);
          }
        }
        if (data.draft !== true && body.includes('TODO_VERIFY')) {
          errors.push(`${dirName}: published content (${path.relative(ROOT_DIR, foundFile)}) contains literal TODO_VERIFY`);
        }
      }
    }
  }

  if (hasStageAtOrAfter('verifying')) {
    const verifyPath = path.join(changeDir, 'verify-report.md');
    const raw = await fs.readFile(verifyPath, 'utf8');
    if (raw.includes('<!-- FILL:')) {
      errors.push(`${dirName}: verify-report.md still contains unfilled <!-- FILL: --> markers`);
    }
  }

  const requiresVerifierSignoff =
    effectiveStage === 'ready-to-publish' || effectiveStage === 'archived';
  if (requiresVerifierSignoff) {
    if (meta.verification?.automatedPassed !== true) {
      errors.push(`${dirName}: meta.verification.automatedPassed must be true before "${effectiveStage}"`);
    }
    if (state?.verification?.makerCheckerRequired && meta.verification?.independentVerifierPassed !== true) {
      errors.push(`${dirName}: meta.verification.independentVerifierPassed must be true before "${effectiveStage}"`);
    }
  }

  return { errors, warnings, meta };
}

async function validateCoreSpecFiles() {
  const errors = [];
  let state = null;
  try {
    state = await readJson(STATE_PATH);
    if (!['greenfield', 'growth', 'mature'].includes(state.projectStage)) {
      errors.push(`spec/state.json: invalid projectStage "${state.projectStage}"`);
    }
  } catch (err) {
    errors.push(`spec/state.json: failed to parse (${err instanceof Error ? err.message : String(err)})`);
  }

  try {
    const lg = await readJson(LINK_GRAPH_PATH);
    if (!Array.isArray(lg.activeLinks) || !Array.isArray(lg.pendingLinks)) {
      errors.push('spec/truth/link-graph.json: activeLinks and pendingLinks must be arrays');
    }
  } catch (err) {
    errors.push(`spec/truth/link-graph.json: failed to parse (${err instanceof Error ? err.message : String(err)})`);
  }

  try {
    const kr = await readJson(KEYWORD_RESEARCH_PATH);
    if (!Array.isArray(kr.validatedRoutes) || !Array.isArray(kr.candidates)) {
      errors.push('spec/signals/keyword-research.json: validatedRoutes and candidates must be arrays');
    }
  } catch (err) {
    errors.push(`spec/signals/keyword-research.json: failed to parse (${err instanceof Error ? err.message : String(err)})`);
  }

  try {
    const gsc = await readJson(GSC_LATEST_PATH);
    if (!gsc.alerts || !Array.isArray(gsc.pages) || !Array.isArray(gsc.queries)) {
      errors.push('spec/signals/gsc-latest.json: missing pages, queries, or alerts');
    }
  } catch (err) {
    errors.push(`spec/signals/gsc-latest.json: failed to parse (${err instanceof Error ? err.message : String(err)})`);
  }

  return { errors, state };
}

async function cmdValidate(positionals) {
  const targetId = positionals[0];
  const { errors, state } = await validateCoreSpecFiles();
  const warnings = [];
  const keywordMap = await readJson(KEYWORD_MAP_PATH);

  if (targetId) {
    const changeDir = path.join(CHANGES_DIR, targetId);
    if (!(await exists(changeDir))) {
      console.error(`❌ Change packet not found: spec/changes/${targetId}`);
      process.exit(1);
    }
    const res = await validateChangePacket(changeDir, null, state, keywordMap);
    errors.push(...res.errors);
    warnings.push(...res.warnings);
  } else {
    const changes = await listActiveChanges();
    for (const ch of changes) {
      const res = await validateChangePacket(ch.changeDir, null, state, keywordMap);
      errors.push(...res.errors);
      warnings.push(...res.warnings);
    }
  }

  if (warnings.length > 0) {
    console.warn(`⚠️  Spec-Ops warnings (${warnings.length}):`);
    for (const w of warnings) console.warn(`  - ${w}`);
  }
  if (errors.length > 0) {
    console.error(`❌ Spec-Ops validation failed with ${errors.length} error(s):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`✅ Spec-Ops validation passed${targetId ? ` (${targetId})` : ''}.`);
}

async function cmdAdvance(positionals, flags) {
  const [changeId, nextStage] = positionals;
  if (!changeId || !nextStage) {
    console.error('Usage: pnpm run spec:advance <change-id> <next-stage> [--note="..."]');
    process.exit(1);
  }
  const changeDir = path.join(CHANGES_DIR, changeId);
  if (!(await exists(changeDir))) {
    console.error(`❌ Change packet not found: spec/changes/${changeId}`);
    process.exit(1);
  }

  const { errors: coreErrors, state } = await validateCoreSpecFiles();
  const keywordMap = await readJson(KEYWORD_MAP_PATH);
  const res = await validateChangePacket(changeDir, nextStage, state, keywordMap);
  const allErrors = [...coreErrors, ...res.errors];

  if (res.warnings.length > 0) {
    console.warn(`⚠️  Spec-Ops warnings (${res.warnings.length}):`);
    for (const w of res.warnings) console.warn(`  - ${w}`);
  }
  if (allErrors.length > 0) {
    console.error(`❌ Cannot advance "${changeId}" to "${nextStage}":`);
    for (const e of allErrors) console.error(`  - ${e}`);
    process.exit(1);
  }

  const metaPath = path.join(changeDir, 'meta.json');
  const meta = await readJson(metaPath);
  const today = todayIso();
  meta.stage = nextStage;
  meta.updatedAt = today;
  meta.history = Array.isArray(meta.history) ? meta.history : [];
  meta.history.push({
    stage: nextStage,
    date: today,
    note: typeof flags.note === 'string' ? flags.note : `Advanced to ${nextStage}`,
  });

  await writeJson(metaPath, meta);
  console.log(`✅ Advanced "${changeId}" to stage "${nextStage}".`);
}

async function cmdArchive(positionals, flags) {
  const [changeId] = positionals;
  if (!changeId) {
    console.error('Usage: pnpm run spec:archive <change-id> [--force]');
    process.exit(1);
  }
  const changeDir = path.join(CHANGES_DIR, changeId);
  if (!(await exists(changeDir))) {
    console.error(`❌ Change packet not found: spec/changes/${changeId}`);
    process.exit(1);
  }

  const force = Boolean(flags.force);
  const { errors: coreErrors, state } = await validateCoreSpecFiles();
  const keywordMap = await readJson(KEYWORD_MAP_PATH);
  const metaPath = path.join(changeDir, 'meta.json');
  const meta = await readJson(metaPath);
  const stages = getStagesForChange(meta.track, meta.changeType);
  if (!stages) {
    console.error(`❌ Invalid track/changeType in meta.json: ${meta.track}/${meta.changeType}`);
    process.exit(1);
  }

  const preArchiveStage = stages[stages.length - 2];
  if (!force) {
    const res = await validateChangePacket(changeDir, preArchiveStage, state, keywordMap);
    const errors = [...coreErrors, ...res.errors];

    if (meta.verification?.automatedPassed !== true) {
      errors.push(`${changeId}: meta.verification.automatedPassed must be true before archiving`);
    }
    if (state?.verification?.makerCheckerRequired && meta.verification?.independentVerifierPassed !== true) {
      errors.push(`${changeId}: meta.verification.independentVerifierPassed must be true before archiving`);
    }

    const tasksPath = path.join(changeDir, 'tasks.md');
    if (await exists(tasksPath)) {
      const tasksRaw = await fs.readFile(tasksPath, 'utf8');
      const unchecked = tasksRaw.match(/^\s*-\s+\[\s\]\s+/gm) ?? [];
      if (unchecked.length > 0) {
        errors.push(`${changeId}: tasks.md still has ${unchecked.length} unchecked task(s)`);
      }
    }

    if (errors.length > 0) {
      console.error(`❌ Cannot archive "${changeId}":`);
      for (const e of errors) console.error(`  - ${e}`);
      process.exit(1);
    }
  }

  const today = todayIso();

  if (meta.track === 'tech') {
    await fs.mkdir(TECH_TRUTH_DIR, { recursive: true });
    const truthFile = path.join(TECH_TRUTH_DIR, `${changeId}.spec.md`);
    const proposalRaw = (await exists(path.join(changeDir, 'proposal.md')))
      ? await fs.readFile(path.join(changeDir, 'proposal.md'), 'utf8')
      : '';
    const techSpec = `---
specId: ${changeId}
track: ${meta.track}
changeType: ${meta.changeType}
status: live
lastVerified: ${today}
---

# ${meta.title}

- **تغییر بایگانی‌شده:** \`${changeId}\`
- **تاریخ بایگانی:** \`${today}\`

${proposalRaw.trim()}
`;
    await fs.writeFile(truthFile, techSpec, 'utf8');
  }

  if (meta.route) {
    await fs.mkdir(PAGES_TRUTH_DIR, { recursive: true });
    const slug = routeToTruthSlug(meta.route);
    const pageTruthPath = path.join(PAGES_TRUTH_DIR, `${slug}.spec.md`);
    const mapped = keywordMap.routes.find((r) => r.route === meta.route);
    const deps = Array.isArray(meta.dependsOnFacts) ? meta.dependsOnFacts : [];
    const pageSpec = `---
route: "${meta.route}"
type: ${mapped?.type ?? 'guides'}
cluster: ${mapped?.cluster ?? 'unknown'}
intent: ${mapped?.intent ?? 'commercial'}
status: live
primaryKeyword: "${mapped?.primaryKeyword ?? meta.title}"
dependsOnFacts:
${deps.length > 0 ? deps.map((d) => `  - "${d}"`).join('\n') : '  []'}
lastVerified: ${today}
lastRefreshed: ${today}
---

# اسپک زنده مسیر \`${meta.route}\`

- **عنوان تغییر:** ${meta.title}
- **آخرین تغییر بایگانی‌شده:** \`${changeId}\` (\`${today}\`)
`;
    await fs.writeFile(pageTruthPath, pageSpec, 'utf8');

    if (mapped && mapped.status === 'planned') {
      mapped.status = 'live';
      keywordMap.meta.updatedAt = today;
      await writeJson(KEYWORD_MAP_PATH, keywordMap);
      console.log(`🔄 Updated keyword-map.json route "${meta.route}" status -> "live".`);
    }

    const linkGraph = await readJson(LINK_GRAPH_PATH);
    const pendingForRoute = (linkGraph.pendingLinks ?? []).filter((l) => l.to === meta.route);
    if (pendingForRoute.length > 0) {
      console.log(`\n🔗 Retroactive Inbound Link Tasks for newly live "${meta.route}":`);
      for (const lnk of pendingForRoute) {
        console.log(`  - Update ${lnk.from} to link -> ${lnk.to} (anchor: "${lnk.suggestedAnchor}")`);
      }
    }
  }

  meta.stage = 'archived';
  meta.updatedAt = today;
  meta.archivedAt = today;
  meta.history = Array.isArray(meta.history) ? meta.history : [];
  meta.history.push({ stage: 'archived', date: today, note: 'Archived and synced to spec/truth/' });
  await writeJson(metaPath, meta);

  await fs.mkdir(ARCHIVE_DIR, { recursive: true });
  let archiveDest = path.join(ARCHIVE_DIR, `${today}-${changeId}`);
  let suffix = 2;
  while (await exists(archiveDest)) {
    archiveDest = path.join(ARCHIVE_DIR, `${today}-${changeId}-${suffix}`);
    suffix += 1;
  }
  await fs.rename(changeDir, archiveDest);
  console.log(`✅ Archived "${changeId}" -> ${path.relative(ROOT_DIR, archiveDest)}`);

  const entries = await listContentEntries();
  const liveArticles = entries.filter((e) => e.data.draft !== true && e.data.noindex !== true).length;
  const growthMin = state?.stageThresholds?.growthMinLiveContent ?? 10;
  const matureMin = state?.stageThresholds?.matureMinLiveContent ?? 40;
  if (state.projectStage === 'greenfield' && liveArticles >= growthMin) {
    console.log(`💡 Milestone reached (${liveArticles} >= ${growthMin} live articles): consider updating projectStage -> "growth" in spec/state.json.`);
  } else if (state.projectStage === 'growth' && liveArticles >= matureMin) {
    console.log(`💡 Milestone reached (${liveArticles} >= ${matureMin} live articles): consider updating projectStage -> "mature" in spec/state.json.`);
  }
}

function parseCsvLine(line) {
  const fields = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          cur += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      fields.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  fields.push(cur);
  return fields;
}

function parseCsvText(rawText) {
  const clean = rawText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const lines = clean.split('\n').filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const headers = parseCsvLine(lines[0]).map((h) => h.trim().toLowerCase());
  const rows = [];
  for (let i = 1; i < lines.length; i += 1) {
    const vals = parseCsvLine(lines[i]);
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = (vals[idx] ?? '').trim();
    });
    rows.push(obj);
  }
  return rows;
}

function toNumber(val, fallback = 0) {
  if (typeof val === 'number') return Number.isFinite(val) ? val : fallback;
  const cleaned = String(val ?? '').replace(/,/g, '').trim();
  const n = Number.parseFloat(cleaned);
  return Number.isFinite(n) ? n : fallback;
}

function parseCtr(val) {
  if (typeof val === 'number') return val > 1 ? val / 100 : val;
  const s = String(val ?? '').trim();
  if (!s) return 0;
  if (s.endsWith('%')) {
    return toNumber(s.slice(0, -1), 0) / 100;
  }
  const n = toNumber(s, 0);
  return n > 1 ? n / 100 : n;
}

function toRoutePath(pageVal) {
  if (!pageVal) return '';
  const s = String(pageVal).trim();
  if (!s) return '';
  try {
    if (/^https?:\/\//i.test(s)) {
      const p = new URL(s).pathname;
      return p === '/' ? '/' : p.replace(/\/+$/, '');
    }
  } catch {
    // fallback below
  }
  const clean = s.split(/[?#]/)[0];
  if (clean === '/') return '/';
  return clean.startsWith('/') ? clean.replace(/\/+$/, '') : `/${clean.replace(/\/+$/, '')}`;
}

function normalizeGscRow(raw) {
  const lowered = {};
  for (const [k, v] of Object.entries(raw)) {
    lowered[k.toLowerCase().trim()] = v;
  }
  const query = String(
    lowered.query ?? lowered['top queries'] ?? lowered.keyword ?? '',
  ).trim();
  const pageRaw = lowered.page ?? lowered['top pages'] ?? lowered.url ?? lowered.route ?? '';
  const page = toRoutePath(pageRaw);
  const clicks = toNumber(lowered.clicks, 0);
  const impressions = toNumber(lowered.impressions, 0);
  const ctr = parseCtr(lowered.ctr);
  const position = toNumber(lowered.position, 0);
  return { query, page, clicks, impressions, ctr, position };
}

async function cmdIngestGsc(positionals, flags) {
  const [inputPath] = positionals;
  if (!inputPath) {
    console.error('Usage: pnpm run spec:ingest-gsc <path-to-csv-or-json> [--dry-run]');
    process.exit(1);
  }
  const resolvedInput = path.resolve(ROOT_DIR, inputPath);
  if (!(await exists(resolvedInput))) {
    console.error(`❌ GSC input file not found: ${inputPath}`);
    process.exit(1);
  }

  const rawText = await fs.readFile(resolvedInput, 'utf8');
  let rawRows = [];
  if (resolvedInput.toLowerCase().endsWith('.json')) {
    const parsed = JSON.parse(rawText);
    if (Array.isArray(parsed)) {
      rawRows = parsed;
    } else if (parsed && typeof parsed === 'object') {
      rawRows = [...(parsed.queries ?? []), ...(parsed.pages ?? []), ...(parsed.rows ?? [])];
    }
  } else {
    rawRows = parseCsvText(rawText);
  }

  const rows = rawRows.map(normalizeGscRow).filter((r) => r.query || r.page);
  const keywordMap = await readJson(KEYWORD_MAP_PATH);
  const priorGsc = await readJson(GSC_LATEST_PATH);

  const knownKeywords = new Set();
  for (const r of keywordMap.routes) {
    const normPrimary = normalizeFa(r.primaryKeyword);
    if (normPrimary) knownKeywords.add(normPrimary);
    for (const sec of r.secondaryKeywords ?? []) {
      const normSec = normalizeFa(sec);
      if (normSec) knownKeywords.add(normSec);
    }
  }

  const pagesAgg = new Map();
  const queriesAgg = new Map();
  const queryPagesMap = new Map();

  for (const row of rows) {
    if (row.page) {
      const cur = pagesAgg.get(row.page) ?? {
        route: row.page,
        clicks: 0,
        impressions: 0,
        weightedPosSum: 0,
      };
      cur.clicks += row.clicks;
      cur.impressions += row.impressions;
      cur.weightedPosSum += row.position * Math.max(row.impressions, 1);
      pagesAgg.set(row.page, cur);
    }
    if (row.query) {
      const normQ = normalizeFa(row.query);
      const curQ = queriesAgg.get(normQ) ?? {
        query: row.query,
        normQuery: normQ,
        clicks: 0,
        impressions: 0,
        weightedPosSum: 0,
        pages: new Set(),
      };
      curQ.clicks += row.clicks;
      curQ.impressions += row.impressions;
      curQ.weightedPosSum += row.position * Math.max(row.impressions, 1);
      if (row.page) curQ.pages.add(row.page);
      queriesAgg.set(normQ, curQ);

      if (row.page) {
        if (!queryPagesMap.has(normQ)) queryPagesMap.set(normQ, new Map());
        const pMap = queryPagesMap.get(normQ);
        const curQP = pMap.get(row.page) ?? { page: row.page, clicks: 0, impressions: 0, position: row.position };
        curQP.clicks += row.clicks;
        curQP.impressions += row.impressions;
        pMap.set(row.page, curQP);
      }
    }
  }

  const pages = [...pagesAgg.values()].map((p) => {
    const impressions = p.impressions;
    const ctr = impressions > 0 ? Number((p.clicks / impressions).toFixed(4)) : 0;
    const position = Number((p.weightedPosSum / Math.max(impressions, 1)).toFixed(2));
    return { route: p.route, clicks: p.clicks, impressions, ctr, position };
  });

  const queries = [...queriesAgg.values()].map((q) => {
    const impressions = q.impressions;
    const ctr = impressions > 0 ? Number((q.clicks / impressions).toFixed(4)) : 0;
    const position = Number((q.weightedPosSum / Math.max(impressions, 1)).toFixed(2));
    return {
      query: q.query,
      normQuery: q.normQuery,
      clicks: q.clicks,
      impressions,
      ctr,
      position,
      pages: [...q.pages],
    };
  });

  const strikingDistance = [];
  const ctrDrops = [];
  for (const row of rows) {
    if (row.position >= 4 && row.position <= 15 && row.impressions >= 100) {
      strikingDistance.push({
        query: row.query || null,
        page: row.page || null,
        position: row.position,
        impressions: row.impressions,
        clicks: row.clicks,
      });
    }
    if (row.position > 0 && row.position <= 5 && row.ctr < 0.04 && row.impressions >= 200) {
      ctrDrops.push({
        query: row.query || null,
        page: row.page || null,
        position: row.position,
        ctr: row.ctr,
        impressions: row.impressions,
      });
    }
  }

  const cannibalization = [];
  for (const [normQ, pMap] of queryPagesMap.entries()) {
    if (pMap.size < 2) continue;
    const sorted = [...pMap.values()].sort((a, b) => b.impressions - a.impressions);
    const totalImp = sorted.reduce((sum, x) => sum + x.impressions, 0);
    if (totalImp > 0 && sorted[1].impressions >= totalImp * 0.2) {
      cannibalization.push({
        query: queriesAgg.get(normQ)?.query ?? normQ,
        totalImpressions: totalImp,
        pages: sorted,
      });
    }
  }

  const decay = [];
  const prevPageClicks = new Map((priorGsc.pages ?? []).map((p) => [p.route, p.clicks]));
  for (const p of pages) {
    const prev = prevPageClicks.get(p.route);
    if (typeof prev === 'number' && prev >= 20 && p.clicks <= prev * 0.75) {
      decay.push({
        route: p.route,
        previousClicks: prev,
        currentClicks: p.clicks,
        dropPercent: Math.round(((prev - p.clicks) / prev) * 100),
      });
    }
  }

  const contentGaps = queries
    .filter((q) => q.impressions >= 100 && !knownKeywords.has(q.normQuery))
    .map((q) => ({
      query: q.query,
      impressions: q.impressions,
      clicks: q.clicks,
      position: q.position,
    }));

  const snapshot = {
    meta: {
      status: 'snapshot',
      windowDays: 28,
      ingestedAt: todayIso(),
      source: path.basename(resolvedInput),
    },
    pages,
    queries,
    alerts: {
      strikingDistance,
      ctrDrops,
      cannibalization,
      decay,
      contentGaps,
    },
  };

  console.log(`=== GSC Ingestion Summary (${flags['dry-run'] ? 'DRY-RUN' : 'APPLIED'}) ===`);
  console.log(`Rows parsed: ${rows.length} | Unique pages: ${pages.length} | Unique queries: ${queries.length}`);
  console.log(
    `Alerts -> strikingDistance=${strikingDistance.length}, ctrDrops=${ctrDrops.length}, cannibalization=${cannibalization.length}, decay=${decay.length}, contentGaps=${contentGaps.length}`,
  );

  if (!flags['dry-run']) {
    await writeJson(GSC_LATEST_PATH, snapshot);
    const state = await readJson(STATE_PATH);
    state.gsc = {
      ...(state.gsc ?? {}),
      mode: 'snapshot',
      lastIngested: todayIso(),
      snapshotPath: 'spec/signals/gsc-latest.json',
    };
    state.updatedAt = todayIso();
    await writeJson(STATE_PATH, state);
    console.log('✅ Updated spec/signals/gsc-latest.json and spec/state.json.');
  }
}

async function main() {
  const [command, ...rest] = process.argv.slice(2);
  const { positionals, flags } = parseCliArgs(rest);

  switch (command) {
    case 'status':
      await cmdStatus(flags);
      break;
    case 'next':
      await cmdNext(flags);
      break;
    case 'new':
      await cmdNew(positionals, flags);
      break;
    case 'validate':
      await cmdValidate(positionals);
      break;
    case 'advance':
      await cmdAdvance(positionals, flags);
      break;
    case 'archive':
      await cmdArchive(positionals, flags);
      break;
    case 'ingest-gsc':
      await cmdIngestGsc(positionals, flags);
      break;
    default:
      console.log('Spec-Ops CLI commands: status | next | new | advance | validate | archive | ingest-gsc');
      process.exit(command ? 1 : 0);
  }
}

main().catch((err) => {
  console.error('❌ Spec-Ops CLI failed:', err);
  process.exit(1);
});

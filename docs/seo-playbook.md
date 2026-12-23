# 2026 Technical SEO, On-Page & GEO Playbook

## 1. URL & Slug Standard

- **Language of slugs:** Short, descriptive **English kebab-case** slugs only (e.g., `/guides/alpari-ecn-account`, `/comparisons/alpari-vs-amarkets`, `/tools/spread-commission-calculator`).
- **Strictly forbidden:** Persian characters or percent-encoded UTF-8 strings in URLs, date prefixes, stop words, or deep nested folders (`> 2` path segments).
- **Trailing slash policy:** `trailingSlash: 'never'` globally across `astro.config.mjs`, `@astrojs/sitemap`, `normalizeCanonicalUrl()`, and all internal `<a href>` links.
  - Root path is `/`.
  - All other paths omit trailing slashes (e.g., `https://alparibroker.com/guides/alpari-ecn-account`).

## 2. Head Metadata Contract (`src/components/SEOHead.astro`)

| Element | Standard | Validation / Rules |
| --- | --- | --- |
| `<title>` | `<= 60` chars ideal (Zod hard cap `65`) | Primary keyword early, natural Persian, avoid keyword stuffing |
| `<meta name="description">` | `120–155` chars ideal (Zod `70–160`) | Clear value proposition + factual detail, unique per URL |
| `<link rel="canonical">` | Exact query-stripped canonical URL | Always emitted on indexable pages; omitted when `noindex=true` |
| `<link rel="alternate">` | `hreflang="fa-IR"` | Points to canonical URL for Persian Iran targeting |
| `<meta name="robots">` | `index, follow` (or `noindex, nofollow`) | Set `noindex` on `/404`, `/go/*`, drafts, and utility pages |
| Open Graph & Twitter | `og:locale="fa_IR"`, `summary_large_image` | Include `og:url`, `og:title`, `og:description`, `og:image`, `og:image:alt` |

## 3. Structured Data (`src/components/JsonLd.astro`)

All structured data uses a single `@graph` payload inside `<script type="application/ld+json">` with `<` safely escaped as `\u003c`:

- **Site-wide (every indexable page):**
  - `WebSite` (`@id: "${origin}/#website"`, `inLanguage: "fa-IR"`, `publisher`)
  - `Organization` (`@id: "${origin}/#organization"`, independent publisher identity — never impersonate Alpari or set `url`/`sameAs` to `alpari.*`). Must emit trust policy metadata: `description`, `publishingPrinciples` (`${origin}/editorial-policy`), `correctionsPolicy` (`${origin}/editorial-policy#corrections`), `ethicsPolicy` (`${origin}/affiliate-disclosure`), `knowsAbout`, and `contactPoint` (`contactType: "editorial"`, `url: "${origin}/contact"`, `availableLanguage: ["fa", "en"]`, omitting `email` while `SITE.contact.status === 'TODO_CONFIGURE'`).
- **Trust & Policy Pages (`pageType` prop):**
  - `AboutPage` (`/about`) and `ContactPage` (`/contact`) emit a typed `WebPage` subtype node (`@id: "${pageUrl}#webpage"`, `isPartOf: { '@id': websiteId }`, `mainEntity: { '@id': orgId }`).
- **Navigation & Content pages:**
  - `BreadcrumbList` matching visible breadcrumb hierarchy
  - `Article` on guides & comparisons with `author: { '@id': orgId }`, `publisher: { '@id': orgId }`, `publishingPrinciples: "${origin}/editorial-policy"`, `datePublished`, `dateModified`, `inLanguage: "fa-IR"`, `mainEntityOfPage`, plus:
    - `citation`: array of `{ '@type': 'CreativeWork', name, url }` mirroring visible `<body>` source links 1:1.
    - `isBasedOn`: array of primary URLs from frontmatter `sources` where `tier` is in Tier 1–3 (`regulatory-registry`, `official-legal-en`, `official-site-fa`).
- **Intent-triggered schemas:**
  - `FAQPage` auto-generated whenever frontmatter `faqs` array is non-empty (must mirror visible FAQ text 1:1)
  - `HowTo` for step-by-step onboarding, KYC, deposit, and `MT4`/`MT5` connection walkthroughs
  - `SoftwareApplication` (`applicationCategory: "FinanceApplication"`, `operatingSystem: "Web"`) for interactive calculators in Phase 2

## 4. Smart 3-Layer Internal Linking Strategy (Non-Forced, Focus-Preserving)

Every page belongs to one primary topical cluster. Avoid bloated "Related Posts" spam grids and never force unnatural keyword links inside prose. Instead apply three intentional layers:

1. **Contextual In-Text Links (Layer A):** Link naturally using descriptive Persian anchor text only where a trader hits a real decision or concept boundary (1–2 organic links per major section; zero forced repetition).
2. **Curated "گام بعدی" Strip at Page End (Layer B):** Place a compact, intent-sequenced strip of **2–3 logical next-step links** near the bottom (e.g., *مقایسه حساب‌ها* -> *واریز تتر و تاپ‌چنج* -> *ماشین‌حساب اسپرد*), keeping reading focus clean while passing PageRank up to the pillar, sideways to sibling comparisons, and laterally to `/tools/*` and contextual `<AffiliateLink>` placements.
3. **Mandatory Retroactive Bidirectional Sync (Layer C — `spec/truth/link-graph.json`):**
   - Outbound links to `planned` routes are logged in `spec/truth/link-graph.json` (`pendingLinks`).
   - Whenever a new route goes live, agents **must** review `pendingLinks` and update relevant older live articles (`/` / pillar / siblings) with natural inbound links, then move those entries into `activeLinks`.
   - Maintain a clean **<= 3 clicks from `/`** crawl depth for every indexable page.

## 5. Crawling, Indexing & GEO (`robots.txt`, Sitemap, `llms.txt`)

- **`public/robots.txt`:** Allows `/`, disallows `/go/`, and declares `Sitemap: <SITE_URL>/sitemap-index.xml` (update domain if deploying under a custom domain).
- **XML Sitemap:** Generated by `@astrojs/sitemap`; configured in `astro.config.mjs` to exclude `/go/*`, `/404`, and `/drafts/*`, respecting `trailingSlash: 'never'`.
- **`src/pages/llms.txt.ts` (`/llms.txt`):** Exposes machine-readable site context, independent disclaimer, `official-sources-only` methodology (`liveAccountTesting: false`), verified regulatory/entity provenance (`Parlance Trading Ltd`, MISA `T2023236`, Financial Commission withdrawal `2024-02-06`), `alpari.json` account summary, primary source registry, official changelog, topical hubs, and published indexable URLs with per-entry provenance metadata for AI answer engines (GEO).

## 6. E-E-A-T, Core Web Vitals & Anti-Scaled-Content Checklist

- **Answer-first structure:** Answer the trader's core question in the opening 2–3 sentences before expanding into tables and edge cases.
- **Verifiable Information Gain:** Pull numeric tables directly from `src/data/alpari.json`; display transparent `lastVerified` dates and honest caveats (including discontinued `Nano MT4`, active `Micro MT4`, EN-vs-FA spec discrepancies, and broker trade-offs).
- **Real pros & cons:** Every review or comparison must list concrete drawbacks (e.g., offshore MISA jurisdiction risk, withdrawn Financial Commission membership, higher min deposit on `Pro ECN`, spread widening around news, payment rail fees) alongside strengths.
- **Core Web Vitals 98–100 target:** Zero unrequested client JS, zero layout shift (`CLS = 0`), semantic headings (single `<h1>`, clean `<h2>`/`<h3>` hierarchy), and fast static TTFB.
- **Mandatory release gate:** Every build must pass `pnpm check && pnpm build && pnpm run seo:audit`.

## 7. YMYL Trust Architecture, AI Transparency & Official-Source Provenance

### 7.1 Organizational Authorship Only (Zero Fake Personas / Zero AI Bylines)

- **Authorship model:** Every article and comparison is authored by the independent organizational desk (`SITE.editorialDeskName`: `تحریریه راهنمای آلپاری`) via `Article.author: { '@id': orgId }` (`Organization`), clicking through to `/editorial-policy`.
- **Hard bans:**
  - **NEVER** fabricate human author personas, AI headshots, or fake financial credentials (`Person` schema is banned for fabricated authors; Google's Search Quality Rater Guidelines §4.5.3 classify fabricated creator profiles as deceptive -> Lowest YMYL rating).
  - **NEVER** assign an AI/LLM model name as the `Article.author` byline; disclose AI assistance transparently under "How", not "Who".
  - **NEVER** create `/author/*` pages.
- **Strict parent-brand isolation (`AGENTS.md` Guardrail #3):** Maintain 100% anonymity with respect to any external parent brand; configure a dedicated anonymous domain contact email before production launch.

### 7.2 Mandatory Trust Pages (Zero-JS `.astro` Routes Linked in Every Footer)

Every indexable page footer must render the independent non-official Persian disclaimer (`SITE.disclaimer`) alongside links to four static zero-JS Trust Pages:
1. `/about` (`AboutPage`) — Independent educational/analytical mission ("Why"), strict non-affiliation with Alpari or external parent brands, and non-financial-advice boundary.
2. `/editorial-policy` — Organizational desk authorship, transparent AI-assisted drafting grounded in `alpari.json` ("How"), 6-tier source hierarchy, `official-sources-only` / no live-account testing scope, and `#corrections` policy.
3. `/affiliate-disclosure` — `/go/*` IB/affiliate routing (`rel="nofollow sponsored noopener"`), zero extra user cost, strict editorial separation, and Forex/CFD capital risk disclosure.
4. `/contact` (`ContactPage`) — Editorial error reporting (`#report-error`) for outdated specs/spreads/rails; explicitly clarifies this is NOT Alpari customer support.

### 7.3 6-Tier Source Hierarchy & Citation Parity (`SOURCE_TIERS`)

Every published indexable guide and comparison MUST cite at least one HTTPS primary source in frontmatter `sources[]` (`src/content.config.ts`) and render it visibly in HTML (`SourcesBox.astro`) with 1:1 parity in JSON-LD `Article.citation`:

| Priority | `SOURCE_TIERS` Enum | Scope | Validation & Precedence Rules |
| --- | --- | --- | --- |
| **Tier 1** | `regulatory-registry` | Public registries & dispute bodies (MISA register, Financial Commission status, Central Bank notices) | Highest authority on licensing, legal entities, and investor protection; overrides broker marketing text. |
| **Tier 2** | `official-legal-en` | Alpari EN `Contract Specifications`, `Client Agreement`, `Risk Disclosure`, active `Terms of Business`, EN account specs | Binding broker-side authority for numbers, formulas, margin/stop-out, and execution rules; overrides FA summaries on conflict. |
| **Tier 3** | `official-site-fa` | Alpari official Persian website (`alpari.com/fa/`) & Help Center | Authoritative for Persian UI labels and localized onboarding; cross-check numerical claims against Tier 2. |
| **Tier 4** | `official-channel` | Verified official Alpari Telegram / Bale / social channels (ONLY handles confirmed directly from `alpari.com/fa/`) | Operational/time-sensitive notices (payment rails, holidays, mirror notices). **MUST include `publishedDate`** in Zod and volatility caveats. |
| **Technical** | `platform-docs` | Official MetaQuotes `MT4`/`MT5` documentation | Technical platform installation and terminal behavior only. |
| **Operational** | `payment-rail` | Official payment processor / network documentation (e.g., TopChange, Tether network docs) | Transfer mechanics and rail limits only; zero generic Iranian exchange tutorials. |

- **Source URL hygiene:** Zod rejects non-`https://` URLs and any `/go/` or `referral=` URL inside `sources[]`.
- **Unverified handles/mirrors:** Never publish unverified Telegram handles or regional mirror domains; keep them `TODO_VERIFY` until confirmed directly on `alpari.com`.

### 7.4 Layered, Conversion-Safe AI Transparency ("Who, How, Why")

- **No alarming warning banners or defensive repetition:** Never place disruptive AI warning boxes or repeated «بدون تست لایو» / «مستقل و غیررسمی» disclaimers above the fold or inside article bodies.
- **3-layer placement:**
  1. Full methodology, `official-sources-only` (`liveAccountTesting: false`) scope, and AI-assisted drafting workflow live **once** on `/editorial-policy`.
  2. Clean article/landing metadata (`تحریریه راهنمای آلپاری` + Jalali freshness `دی ۱۴۰۵` with ISO `<time datetime>`) + calm 1-line `<AffiliateDisclosure />` on pages containing `<AffiliateLink>`.
  3. Collapsed `<details>` bottom `<SourcesBox />` drawer (`منابع رسمی این صفحه (دی ۱۴۰۵ · N منبع)`) on `/guides/*` and `/comparisons/*` containing a clean numbered hairline list of clickable primary `<a>` links in static HTML DOM (100% `seo-audit.mjs` citation parity), optional trader-impacting discrepancy notes, and subtle footer links to `/editorial-policy` (`روش بررسی ما`) and `/contact#report-error` (`گزارش مغایرت`). Homepage `/` and hub pages omit `<SourcesBox />` while preserving direct official links inline where relevant.

### 7.5 Anti-Fake-Date Rule (Dec 2026 QRG Compliance)

- **Decoupled timestamps:** `updatedDate` (`Article.dateModified`) MUST reflect real substantive content updates and satisfy `updatedDate >= pubDate`.
- **`lastVerified` moves independently:** Routine re-verification that confirms existing specs remain unchanged updates `lastVerified` ONLY — **never** auto-bump `updatedDate` / `dateModified` on routine builds or deploys.

### 7.6 Official-Source-Only Information Gain (Zero Fake Live Testing)

Because this hub does **not** run live-account tests (`liveAccountTesting: false`), every page earns YMYL Trust and Information Gain through five verifiable pillars:
1. **Cross-Document & EN-vs-FA Discrepancy Auditing:** Flag exact contradictions across official Alpari pages/languages (e.g., `Micro` `1.2` vs `1.5` pips; `Alpari (Comoros) Ltd.` on MISA register vs `Parlance Trading Ltd` on site footer).
2. **Deterministic All-In Cost Math:** Convert official contract specs (spread minimums, FX per-lot & Metals per-million-notional commissions, triple Wednesday swaps, Alpari Rewards) into interactive USD/lot calculators.
3. **Structured Official Changelog:** Maintain dated Tier 1–4 broker updates in `src/data/alpari.json` (`changelog[]`), rendered inside owning guides and `/` (promoted to `/updates` only after `>= 8` verified entries).
4. **Public Regulatory Cross-Checking & Legal Fine-Print Summaries:** Surface direct registry proofs (Financial Commission withdrawal on `2024-02-06`, offshore MISA risk, key `Client Agreement` clauses).
5. **Published Spec vs. Market Variable Boundaries:** Explicitly separate contractual constants (min deposit, stop-out %, commission formula) from live market variables (floating spread widening during news/rollover, slippage).

- **Strictly forbidden Persian claims:** Affirmative fabricated-test phrases («تست عملی تیم ما»، «روی حساب واقعی تست کردیم»، «اسکرین‌شات حساب واقعی تیم تحریریه») and outdated/misleading claims («رگوله سطح یک کوموروس»، affirmative «دارای بیمه ۲۰ هزار یورویی فایننشال کامیشن»).

### 7.7 Automated Release Gates (`scripts/seo-audit.mjs`)

`pnpm run seo:audit` enforces:
- **YMYL Trust & Schema gates:** Presence and indexability of `/about`, `/editorial-policy`, `/affiliate-disclosure`, `/contact` + footer links; mandatory `SITE.disclaimer` on every indexable page; zero fabricated `Person` or AI authors on `Article`; valid `Organization` policy URLs and zero Alpari impersonation; 1:1 visible `<body>` citation parity on `/guides/<slug>` and `/comparisons/<slug>` (excluding hubs); `dateModified >= datePublished`; `rel="nofollow sponsored noopener"` on every `/go/*` link; and negated-safe affirmative fake-test banlist checks.
- **Anti-Cannibalization gates (`src/data/keyword-map.json`):** Unique normalized `primaryKeyword` (Gate 1); exact-match cross-page keyword leak check (Gate 2); zero duplicate `<title>`, `<h1>`, or meta descriptions (Gate 3); compound-aware Persian token Jaccard similarity check bucketed by page `type` (Gate 4: FAIL `>= 0.85` same-type, WARN `>= 0.70` cross-type); and strict ASCII kebab-case `<= 2`-segment registry parity for all indexable routes in `dist/` (Gate 5).

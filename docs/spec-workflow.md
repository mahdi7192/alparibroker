# Unified Spec-Ops Workflow (`spec/`)

This repository uses an OpenSpec-inspired operating layer under `spec/` (outside `src/`) so technical delivery, live SEO keyword research, official-source verification, article production, and post-launch Search Console iteration share one versioned state machine.

> **Chat-First Operation:** The project owner interacts strictly through natural Persian chat. All `pnpm run spec:*` commands listed in §6 are executed automatically by AI agents behind the scenes (see `AGENTS.md`).

---

## 1. Directory Architecture

```text
spec/
├── state.json                     # Project stage (greenfield | growth | mature), SLA days, GSC mode, waves
├── truth/                         # Living mirror of the currently deployed site
│   ├── tech/                      # Technical architecture specs (foundation.spec.md + archived tech specs)
│   ├── clusters/                  # Cluster coverage snapshot (index.md)
│   ├── pages/                     # Per-route Page Specs (<slug>.spec.md with dependsOnFacts & SLA dates)
│   └── link-graph.json            # Active internal links + pendingLinks waiting for planned routes
├── signals/                       # External SEO & market intelligence snapshots
│   ├── keyword-research.json      # Live SERP validation, difficulty, priorityScore, new candidates
│   ├── gsc-latest.json            # Standardized Google Search Console snapshot & alert buckets
│   ├── competitor-watch.md        # Top-5 Persian SERP competitor analysis & Information Gain gaps
│   └── trends-log.md              # Iran-specific broker & search trend signals
├── changes/                       # Active Change Packets (one folder per in-flight task)
└── archive/                       # Completed Change Packets (YYYY-MM-DD-<change-id>/)
```

---

## 2. Tracks & Stage Machines

| Track | Change Types | Stage Machine |
| :--- | :--- | :--- |
| **`tech`** | `tech-design`, `tech-infra`, `tech-perf`, `tech-feature` | `proposed -> designed -> implementing -> verifying -> archived` |
| **`content`** | `new-article`, `refresh`, `consolidate` | `discovered -> researched -> brief-ready -> producing -> verifying -> ready-to-publish -> archived` |
| **`content`** | `keyword-discovery` | `discovered -> researched -> verifying -> archived` |
| **`content`** | `fact-sync`, `verify-only` | `discovered -> verified -> applying -> verifying -> archived` |
| **`hybrid`** | `tool-page` (interactive calculators) | `discovered -> researched -> brief-ready -> designed -> producing -> verifying -> ready-to-publish -> archived` |

### 5 Content Change Types
1. **`keyword-discovery`**: Validates the 42-route seed map (`src/data/keyword-map.json`) against live Persian Google SERPs, competitor gaps, and trends; updates `spec/signals/keyword-research.json` and `waves`.
2. **`fact-sync`**: Resolves `TODO_VERIFY` values or updates broker changes in `src/data/alpari.json` from Tier 1–4 official sources with `evidence.md`, then flags dependent pages via `dependsOnFacts`.
3. **`new-article`**: Produces a new guide/comparison/tool page through live SERP research, SEO/Asset brief, MDX authoring (`draft: true` -> `false`), and internal link delta.
4. **`refresh`**: Updates an existing live page based on GSC decay/striking-distance alerts, competitor changes, or updated broker facts (`ADDED / MODIFIED / REMOVED` delta in `brief.md`), updating both `updatedDate` and `lastVerified`.
5. **`verify-only` / `consolidate`**: `verify-only` runs scheduled SLA checks updating ONLY `lastVerified` when specs have not changed (Anti-Fake-Date compliance); `consolidate` merges cannibalizing URLs cleanly.

---

## 3. Lifecycle Adaptation (`greenfield` -> `growth` -> `mature`)

- **`greenfield`** *(0–9 live articles)*: `spec:next` prioritizes resolving `alpari.json` `TODO_VERIFY` blockers, live SERP keyword validation, and Phase 1 `DESIGN.md` foundation before Wave 1 pillar routes. Outbound links targeting `planned` routes are recorded in `spec/truth/link-graph.json` (`pendingLinks`) and surfaced automatically when the target goes live.
- **`growth`** *(10–39 live articles)*: Every new article requires a **Brownfield Overlap Audit** in `research.md` (proving no cannibalization against live `H1`/`H2` headings) and non-empty **Retroactive Inbound Links** in `brief.md` (updating 2–5 older live articles).
- **`mature`** *(40+ live articles + GSC active)*: Prioritizes highest-ROI Search Console actions (`cannibalization`, `decay`, `strikingDistance`, `ctrDrops`), SLA renewals, `fact-sync` waves, and validated `contentGaps`.

---

## 4. Three-Layer Maker-Checker Verification

Designed so the project owner never needs to manually verify Forex specs or SEO details:
1. **Layer 1 (Machine Gates):** `pnpm check && pnpm build && pnpm run seo:audit && pnpm run spec:validate`.
2. **Layer 2 (Independent Subagent Verifier):** Fresh-context subagent cross-checks numbers against Tier 1–4 primary URLs, verifies Information Gain vs. Top-5 SERP competitors, checks zero fake live-account tests, and checks Persian `نیم‌فاصله` hygiene before setting `meta.verification.independentVerifierPassed = true`.
3. **Layer 3 (Selective Human Escalation):** Only asks the user for visual UX/design approval (`DESIGN.md`), secrets/referral/domain config (`affiliate.json`, `site.ts`, GSC keys), or external access blocks (CAPTCHA/Cloudflare).

---

## 5. Google Search Console (GSC) Feedback Loop

- While pre-launch, `spec/state.json` keeps `gsc.mode: "offline"`.
- Post-launch, export GSC Performance CSV (or JSON from Google Sheets / GSC API) and run:
  ```bash
  pnpm run spec:ingest-gsc <path-to-csv-or-json> [--dry-run]
  ```
- Updates `spec/signals/gsc-latest.json` and classifies 5 actionable alert buckets:
  - `strikingDistance`: `position 4–15` with `impressions >= 100`
  - `ctrDrops`: `position <= 5` with `ctr < 4%` and `impressions >= 200`
  - `cannibalization`: normalized query split across `>= 2` pages where runner-up receives `>= 20%` of impressions
  - `decay`: `>= 25%` click drop vs. prior snapshot where previous clicks `>= 20`
  - `contentGaps`: queries with `impressions >= 100` not matched in `src/data/keyword-map.json`

---

## 6. CLI Quick Reference (`scripts/spec-ops.mjs`)

- `pnpm run spec:status [--json]` — Live dashboard across routes, clusters, `TODO_VERIFY` counts, active changes, SLA alerts, and actionable pending links.
- `pnpm run spec:next [--json]` — Top 5 stage-aware prioritized actions with exact next commands.
- `pnpm run spec:new <tech|content|hybrid> <changeType> <slug> [--route=/...] [--title="..."] [--priority=2]` — Scaffold a Change Packet.
- `pnpm run spec:advance <change-id> <next-stage> [--note="..."]` — Enforce stage validation gates before advancing `meta.json`.
- `pnpm run spec:validate [change-id]` — Validate `spec/` state files and stage-appropriate Change Packet requirements.
- `pnpm run spec:archive <change-id> [--force]` — Verify completion, sync `spec/truth/` & `src/data/keyword-map.json`, surface pending inbound link tasks, and move packet to `spec/archive/`.
- `pnpm run spec:ingest-gsc <file> [--dry-run]` — Ingest GSC CSV/JSON into `spec/signals/gsc-latest.json`.

---
name: spec-orchestrator
description: >-
  Use this skill when checking project progress, deciding what SEO or technical
  task to work on next, creating/advancing/archiving Change Packets in `spec/`,
  or transitioning the site between `greenfield`, `growth`, and `mature` stages.
---

# Spec-Ops Orchestrator

Coordinates technical delivery (`tech`), SEO content production (`content`), and interactive calculators (`hybrid`) through `spec/` and `scripts/spec-ops.mjs`.

## Procedure

1. **Inspect Live State & Priorities (Silent behind-the-scenes CLI):**
   - The user operates 100% via natural chat — run `pnpm run spec:status` and `pnpm run spec:next` internally and NEVER ask the user to run CLI commands.
   - Read [spec/state.json](../../../spec/state.json) to check `projectStage` (`greenfield` | `growth` | `mature`), `gsc.mode`, and `verification.humanGates`.

2. **Select or Create the Active Change Packet:**
   - Work on the highest-priority unblocked item in `spec/changes/`, or create a new packet with:
     ```bash
     pnpm run spec:new <tech|content|hybrid> <changeType> <slug> [--route=/...]
     ```
   - Never start authoring content or changing `src/` code without an active packet in `spec/changes/`.

3. **Route to the Proper Track Skill:**
   - `track: "content"` (`keyword-discovery`, `fact-sync`, `new-article`, `refresh`, `verify-only`, `consolidate`) -> read and follow [seo-content-pipeline](../seo-content-pipeline/SKILL.md).
   - `track: "tech"` or `track: "hybrid"` -> read and follow [tech-spec-delivery](../tech-spec-delivery/SKILL.md) (and [seo-content-pipeline](../seo-content-pipeline/SKILL.md) for `hybrid` SEO brief/research).

4. **Respect Human Gates vs. Autopilot Rules:**
   - **Require user decision ONLY for:**
     - Visual/UX design choices (`humanGate: "required-before-implementing"`, e.g. `DESIGN.md`).
     - Secrets, referral URLs (`src/data/affiliate.json`), contact email (`src/data/site.ts`), domain, or GSC credentials.
     - External access blocks (`CAPTCHA`, Cloudflare challenge, or unresolvable primary-source conflicts).
   - **Autopilot with Maker-Checker:** Technical infra (`techInfra`), content briefs (`contentBrief`), and article publishing (`contentPublish`) proceed via [maker-checker-verify](../maker-checker-verify/SKILL.md) without forcing the project owner to manually verify Forex/SEO details.

5. **Advance, Verify, Archive & Summarize:**
   - Enforce stage gates internally with `pnpm run spec:advance <change-id> <next-stage>`.
   - Complete Maker-Checker verification (`automatedPassed: true` and `independentVerifierPassed: true`) before running `pnpm run spec:archive <change-id>`.
   - Check if live article count crossed `growthMinLiveContent` (`10`) or `matureMinLiveContent` (`40`) and update `spec/state.json` `projectStage` when ready.
   - Report to the user with a concise 5-line plain-Persian executive summary (what changed, verification results, direct primary-source links, and plain-language next options — never raw CLI instructions).

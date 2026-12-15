# Agent Instructions

## Project Skills

Repo-local skills live in `.agents/skills/`.

Do not add new canonical project skills under runtime-specific export folders.

## Public Repo Boundary

This repository is public. Treat committed files and generated pages as
publishable.

- Do not publish private repo names, customer examples, prototype names,
  unreleased roadmap, secrets, or non-public package information.
- Use `npm run check:content-boundary` after public-facing copy or skill changes.

## Source Of Truth

- Product/domain context: `CONTEXT.md`.
- Agent-facing repo instructions: `AGENTS.md`.
- Broad verification: `npm run check:site-verify && npm run test:rendered`.
- Product pages live in `src/pages/*.astro`; shared metadata in `src/data/product-status.json` (versions must match the npm registry — the validator enforces it).
- The honesty gates: `scripts/validate.mjs` (registry/version/page-state checks) and `scripts/check-content-boundary.cjs`.

## Design system

UI, brand, and product-copy rules live in `DESIGN.md` in `@kontourai/ui` (https://github.com/kontourai/ui/blob/main/DESIGN.md; also shipped at `node_modules/@kontourai/ui/DESIGN.md` from 1.13.0). Follow its brand and copy rules, and don't resolve anything the doc marks OPEN. This site does not load the product `--k-*` tokens: it styles with its own palette (`--color-*` and the per-product `--accent` in `src/styles/global.css`, typed in `src/lib/theme.ts` and checked by `npm run check:theme-tokens`). Under the owner's 2026-10-01 OPEN-11 decision, the marketing site retains its own palette as a documented exception. Use the site's tokens instead of hard-coded colors. Moving the site to `--k-*` would require a new design decision.

## Match Checks To Change Type

- Docs/interface-only changes: `npm run check:content-boundary` plus source inspection.
- Public copy or product metadata changes: `npm run check:site-verify && npm run test:rendered`.
- Before PR merge readiness: `npm run check:site-verify && npm run test:rendered`.
- After any Kontour package release: run `npm run sync-versions` to pull the latest npm versions into `product-status.json`, then commit. The validator enforces the match at deploy; `sync-versions --check` catches drift in CI.
- After refreshing a product page's copy/screenshots: set that product's `marketingReviewed` to the version you reconciled against (`node scripts/check-marketing-freshness.mjs` is the advisory signal the ops desk watches).
- Screenshot recaptures MUST go through `node scripts/capture-marketing-screenshot.mjs --asset <path> --url <local product UI> --product-version <ver>`: it rejects unstyled/broken renders (styled-render guard) and stamps `marketing-assets.json` with the file's sha256. `npm run check:marketing-assets` (part of `npm run validate`, deploy-blocking) fails if any committed visual's bytes don't match its manifest hash — never hand-edit a `sha256`. Externally produced assets (GIFs) are stamped with `--stamp <path>`. Human-review every new capture visually before commit.

## Useful Commands

Run the site check before Veritas readiness. It builds the pages first because validation reads `dist/`. The Station source check uses the GitHub API. For repeated checks, use an authenticated environment with read access to public content.

- `npm run check:site-verify && npm run test:rendered` — broad repo verification before merge readiness.
- `npm run check:content-boundary` — focused public-boundary check after public-facing copy or agent instruction changes.
- `npm run sync-versions` — refresh all version pins in `product-status.json` from npm after any release (idempotent; prints a diff of what changed)
- `npm run sync-versions:check` — CI gate: exits non-zero if any pin is stale, prints which ones
- `npx --no @kontourai/veritas readiness` — runs the governance check below with the repo's
  `@kontourai/veritas` devDependency. CI runs readiness through the shared readiness action that
  `.github/workflows/veritas-advisory.yml` calls, which installs its own Veritas. Never drop the
  `@kontourai/` scope: the unscoped `veritas` package belongs to another project. Leave the
  governance block below as Veritas writes it; it is byte-matched against the canonical text.

<!-- veritas:governance-block:start -->
This repo uses Veritas for AI governance. Read `.veritas/GOVERNANCE.md` before making changes.
After changes, run `npx --no @kontourai/veritas readiness` and address any FAIL lines before finishing.
If npx says the package is missing, install this repo's dependencies, adding `@kontourai/veritas` as a development dependency if it is not one, and run it again.
<!-- veritas:governance-block:end -->

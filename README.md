# kontourai.io

Public website and developer-facing product map for
[Kontour AI](https://kontourai.io): the narrative, product pages, release-status
metadata, receipts, and documentation that explain how the suite fits together.

This repository is a public read surface, not the authority for product runtime
behavior. Product repositories own their implementations and public contracts;
the files here translate verified public facts into the website.

## Local development

Requires Node.js 22.12 or newer.

```sh
pnpm install
npm run dev
```

The pnpm version is pinned in `package.json` (`packageManager`). Dependency
install scripts are blocked by default; `allowBuilds` in `pnpm-workspace.yaml`
decides each package that asks for one, by exact version, and currently allows
none. Scripts
are still run with `npm run …` — that only invokes `package.json` scripts and
does not depend on which tool installed `node_modules`.

Useful verification commands:

```sh
npm run check:content-boundary  # public-copy safety check
npm run check:site-verify       # production build, validators, and generated home-page assertion
npm run validate                # metadata, security, receipts, theme, and sitemap checks
npm run test:rendered           # production build plus Playwright coverage
```

Run `npm run check:site-verify && npm run test:rendered` before treating a site change as
merge-ready.

## Commands and contact links

Cloudflare can mistake a pinned version like `fieldwork@0.15.2` for an email
address. Use [LiteralText](src/components/LiteralText.astro) around published
versions and public contact links outside a Terminal. Terminal already wraps
its contents. Avoid nesting these markers. The rendered tests check the built
HTML, including versions supplied by receipt data.

After deploying the current build, compare the live HTML with `dist/` before
JavaScript runs.

```sh
CHECK_LIVE_LITERALS=1 pnpm exec playwright test tests/literal-text.spec.mjs
```

## Source map

- [`src/pages/`](src/pages/) contains Astro routes and product pages.
- [`src/lib/products.ts`](src/lib/products.ts) is the shared public product
  catalog.
- [`src/data/product-status.json`](src/data/product-status.json) records public
  package versions, lifecycle state, source links, and marketing-review
  freshness.
- [`src/data/receipts/`](src/data/receipts/) contains the trust bundles rendered
  by the public receipts experience.
- [`docs/product-line-vision.md`](docs/product-line-vision.md) explains the public
  product-line framing; the owning product docs remain authoritative for runtime
  behavior.
- [`CONTEXT.md`](CONTEXT.md) defines repository vocabulary and source-of-truth
  boundaries; [`AGENTS.md`](AGENTS.md) records contributor and verification
  guidance.

## Keeping product claims current

After a public Kontour package release, refresh and verify version pins:

```sh
npm run sync-versions
npm run sync-versions:check
```

When product-page copy or screenshots are reviewed against a newer release,
update that product's `marketingReviewed` entry in
`src/data/product-status.json`. The validation scripts intentionally fail when
published package versions and public metadata drift.

## Public content boundary

Station's product pages, public app policy, and this website's own privacy
notice also use Corpus's shared input/output review checks:

```sh
npm run station:sync:check
```

`src/data/station-source-review.json` records the reviewed source and public-copy
hashes, dates, notes and limits. Product references are GitHub URLs; no sibling
checkout layout is assumed. `validate`, `build`, and the daily Product content
freshness workflow run the check. CI supplies its read-only GitHub token.
Inspect changed claims and callers before recording new hashes. The check has
no automatic refresh command and does not qualify legal/store declarations,
provider retention, installed runtimes or deployed pages.

For local work, append `-- --checkout kontourai/station=/path/to/checkout` to
the command. Use `STATION_REVIEW_CHECKOUT=/path/to/checkout npm run check:site-verify`
to reuse that choice for a full local build and validation. Both read local working
bytes. Verify the revision first. CI and Cloudflare Pages reject local overrides.
Keep registry version checks, screenshot capture provenance and publication
verification separate from this source review.

Treat every tracked file and rendered page as publishable. Do not add secrets,
private repository names, customer details, prototype names, or unreleased
roadmap claims. The content-boundary check is required after any public-facing
copy or documentation change.


## Brand downloads

`/brand/` serves corporate marks and product interface icons from the pinned
`@kontourai/ui` release. After changing that pin or the export inventory, run
`npm run export:brand-downloads` to regenerate light/dark SVGs, transparent PNGs,
source fingerprints and the ZIP in `public/brand-assets/`. Inspect the generated
artwork and run the rendered download/accessibility checks before publishing.
The marketing palette exception remains in force; this imports artwork only.

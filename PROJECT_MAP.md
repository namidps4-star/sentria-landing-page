# Project map

Last checked against the repository: 2026-11-19 (branch `new_feat`). Update this file in the same commit as any architectural change. If it disagrees with the code, the code wins; fix this file.

## Overview

`sentria-landing-page` is the public marketing site for SentrIA at sentriahq.dev. It is a static Next.js 16 App Router site: no database, no API routes, no server-side data fetching and no authentication. Every page is built from typed content modules in `content/` and the components in `components/`. The product app (`app.sentriahq.dev`) and the data backend are separate repositories and are not part of this one.

Stack: Next.js 16.4.6, React 19, TypeScript 5.7 (strict), ESLint 9 (`eslint-config-next`), pnpm (`pnpm-lock.yaml`), Playwright browser suites in `tests/e2e`, three.js 0.187 (Africa globe), deployed on Vercel (`vercel.json`, framework `nextjs`).

## Directories

| Path | Responsibility |
| --- | --- |
| `app/` | Routes and layouts only. `(home)` = `/`, `(en)` = English pages, `(fr)` = French pages, `_shell/` = the shared site shell and metadata. |
| `components/` | UI. One component per file; no data beyond props and the `content/` modules. |
| `content/` | All copy and data as typed modules: `en-*.ts` and `fr.ts` (homepage copy), `articles.ts` + `article-pages/` (articles), `africa-*.ts` and `sector-*.ts` (Africa and sector pages), `prices.ts` (plan prices), `legal.ts`, `seo.ts`. Business rules for copy live here, not in components. |
| `styles/`, `app/*.css` | Stylesheets. `app/globals.css` and `app/revamp.css` are the homepage's tokens and base styles; `styles/` holds the section partials imported by the layouts. |
| `public/` | Static files served as-is (photos, icons, email logo). About 60 MB. `public/agri/` holds the photos of the agriculture planned blocks. |
| `assets/` | Source images. Not served. |
| `docs/` | `DESIGN.md` (design law for the homepage) and `mockups/` (design references). |
| `email/` | Outreach email footer (`footer.html`, `footer.txt`). Not part of the build. |
| `legacy/` | The previous single-page site (`legacy/index.html`). Excluded from lint and types; used as the reference for the content guard. |
| `tests/e2e/` | Playwright browser suites, run by `scripts/verify.sh` (through `run-all.js`) against the production build. `routes.js` reads every route from the build and the sitemap; `perf.js` checks LCP, CLS, INP and load time against `perf-budget.json`. |
| `scripts/` | Verification: `verify.sh` (all checks) and `check_secrets.sh` (secret scan). |
| `.githooks/` | Git hooks. `pre-commit` runs the secret scan. Enable once per clone: `git config core.hooksPath .githooks`. |
| `.claude/` | Assistant configuration: `settings.json` (permission rules) and `skills/`. |

## Entry points

- `proxy.ts`: runs on every request except `_next`, `api`, and files with an extension. It stores the visitor's country in the `sentria_country` cookie (from Vercel's `x-vercel-ip-country`) and redirects `/` to `/fr` or `/en` by browser language.
- `app/(home)/layout.tsx` and `app/(home)/page.tsx`: the root page.
- `app/(en)/layout.tsx`, `app/(fr)/layout.tsx`: the two language trees. Each sets `<html lang>` through `SiteShell`.
- `next.config.mjs`: image formats and sizes; `poweredByHeader: false`.
- `image-types.d.ts`: image import types. `next-env.d.ts` is generated and gitignored, so a fresh checkout (CI runs `tsc` before `next build`) needs this file.

## Routes

- English (`app/(en)`): `/en`, `/activities`, `/activities/[activity]`, `/africa`, `/africa/hub`, `/africa/en/[activity]` (English slugs; French slugs redirect here), `/articles`, `/articles/[slug]`, `/sectors/[sector]`, `/privacy`, `/terms`, `/motion`, `/sitemap.xml`, `/robots.txt`.
- French (`app/(fr)`): `/fr`, `/fr/activites`, `/fr/activites/[activity]`, `/afrique`, `/afrique/hub`, `/afrique/fr/[activity]`, `/fr/articles`, `/fr/secteurs/[sector]`, `/fr/privacy`, `/fr/terms`, and the French article pages under `/articles/` (one route file per slug).
- There are no `route.ts` handlers. Nothing is served under `/api`.

## Data flow

- Build time: `content/` modules render to static HTML (`generateStaticParams` for activity and sector pages). Article and sitemap pages revalidate hourly (`revalidate = 3600`).
- Request time: `proxy.ts` only reads the Vercel country header and sets a cookie. `components/pricing.tsx` and the FAQ read that cookie in the browser to pick the currency.
- No database, no environment variables read by application code, no `fetch` calls in `app/`, `components/` or `content/`.

## Authentication and authorization

None in this repository. The header's "Sign in" link goes to `https://app.sentriahq.dev`, which is outside this repo. The demo booking widget is Calendly, loaded in the browser.

## External integrations

- Calendly: `components/demo.tsx` loads `assets.calendly.com/assets/external/widget.js` and shows `calendly.com/hello-sentria/30min`.
- Vercel: the `x-vercel-ip-country` header in `proxy.ts`.
- Google Preferred Sources: a plain footer link to `https://google.com/preferences/source?q=sentriahq.dev` (`components/footer.tsx`). It is an anchor, not a script, stylesheet or iframe. The embed button needs a script from `news.google.com`, which is not allowed here without approval.
- Sign-in target: `app.sentriahq.dev` (`components/header.tsx`).
- Source links: the articles and Africa pages link out to published reports (PubMed, Springer, NHS Wales, WHO and others). Links are checked by hand, not by the build.
- Photos: static files in `public/`. No credit line anywhere (see `docs/DESIGN.md` section 9).

## Critical business logic

- Plan prices: `content/prices.ts` mirrors the billing list the app uses. Changing a price here without changing the app creates a mismatch the visitor will see.
- Money in the visitor's currency, everywhere: every money figure on the site is held as a USD example figure and shown in the currency of the visitor's country. `components/wc-format.ts` holds the example rates (`RATE`, not live rates) and the formatters: `exMoney` (full), `exMoneyShort` (compact, for a stat or chart label), `exCount` (the count-up figure and its suffix) and `fillMoney`, which fills the `{m:<usd>}` and `{ms:<usd>}` tokens that copy carries. `components/money-text.tsx` (`M`) prints a token string from a server component. Plan prices are set per market in `content/prices.ts` and are not converted; `content/pharmacy-features.ts` and `content/wholesale-cards.ts` are also set per market. A new money figure goes in as a token or a USD number, never as a currency string.
- Copy and translation: `content/fr.ts` maps English strings to French for the homepage. Every visible change must be made in both languages.
- Article updates: `content/articles.ts` (`ARTICLE_UPDATES`, `liveUpdate`, `isLive`) decides which text and cards are visible by date (UTC).
- SEO: `content/seo.ts` (titles, descriptions, hreflang), `app/(en)/sitemap.ts`, the `alternates` metadata on each Africa page.
- Search titles and descriptions of the pages whose own text does not fit a result: `content/seo-pages.ts` (activity titles and the pharmacy description, six article overrides, the two legal descriptions, and `seoDescription` for card text under 70 or over 160 characters). `tests/e2e/routes.js` fails any sitemap page with a title over 60 characters, a description outside 70 to 160, or a description shared inside one language.
- Home structured data: `components/home-structured-data.tsx` writes the `SoftwareApplication` (prices from `SITE_PRICES`) and `FAQPage` (the visible FAQ's own data) blocks on `/en` and `/fr` only; the organization and site blocks are in `app/_shell/shell.tsx`. `tests/e2e/structured-data.js` guards it.
- Sector page addresses: `content/sector-urls.ts` lists each sector's EN and FR slug; the sector pages, their canonical and hreflang, and the sitemap read it.
- Agriculture planned features: `content/agri-planned.ts` (copy EN/FR and which activities show them) feeds `components/agri-planned-features.tsx`, placed by the sector page and the four activity routes.
- Africa activity addresses: `content/africa-urls.ts` maps each French activity key to its English slug; `components/activity-ring.tsx` builds links from it.
- Phantom stock on the pharmacy pages: `content/pharmacy-blocks.ts` holds the block's copy (`key: "phantom"`, first of `PHARMACY_BLOCKS`) and `components/wc-phantom-card.tsx` draws its card from `content/stock-check.ts`, the same source the homepage section reads, so the two cannot drift. `components/pharmacy-features.tsx` places it on the four pharmacy activity routes; its `only` prop renders one block on its own, which the two healthcare sector pages use for this one. Not live yet, so the card and the block both say so.
- Stock check on the homepage: `content/stock-check.ts` holds the copy and the example rows, each tagged with the alert key it stands for; `components/stock-check.tsx` renders it between Cockpit and Pricing. None of the five checks is live, so both cards say so. Money is held as a USD example figure (`usd`) and shown in the visitor's currency.

## Sensitive files and restricted areas

Changes here need explicit approval and a note in the commit message:

- `proxy.ts`: country cookie and root redirects. A mistake here changes every page.
- `next.config.mjs`, `vercel.json`, `package.json`, `pnpm-lock.yaml`: build, runtime and dependencies. Upgrades affect production.
- `content/prices.ts`: must match the app's billing list.
- `content/legal.ts`, `app/(en)/privacy`, `app/(en)/terms` and their French versions: legal text; needs a legal reviewer.
- `email/`: outreach footer; opt-out wording needs legal review.
- `scripts/verify.sh`, `scripts/check_secrets.sh`, `.githooks/`, `.claude/settings.json`, `AGENTS.md`, `CLAUDE.md`: the harness. Weakening any of them needs approval.
- `tests/e2e/`: the reference lists and selectors. A test change must keep its assertion.
- `.gitignore` ignores `HANDOFF.md` and `handoff.md`. They are local notes, not sources of truth.

## Known open items

- `AGENTS.md` still names Next.js 16.3.8; the lockfile is on 16.4.6. `AGENTS.md` is part of the harness, so the owner updates it.
- `tests/e2e/pricing.js` compares the price list with the app only when the app repo sits next to this one; on CI it prints that the comparison was skipped.

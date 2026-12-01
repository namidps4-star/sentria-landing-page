# Access, tokens and branch rules

Written 2026-12-01 for the chantier "Enforce the harness". Facts here were read from GitHub and from the workflow files that day. Lines marked TO FILL IN need the founder.

## Branch protection

| Repo | Visibility | Protected today | Planned |
| --- | --- | --- | --- |
| sentria-landing-page | public | none | `main`: required check `verify`, admins included, no force-push, no deletion. `new_feat`: no force-push, no deletion. |
| sentria-frontend | public | none | `main`: required checks `frontend`, `browsers`, `scan`, admins included, no force-push, no deletion. `new_feat`: no force-push, no deletion. |
| sentria (backend) | private | none | Branch rules need GitHub Pro on a private repository. Until then: no protection possible. Pushing to `main` stays a rule in `CLAUDE.md`. |

The rules are set by the founder in GitHub, Settings, Branches. The assistant's session cannot write them: the proxy it runs through refuses writes to the branch-protection API (HTTP 403).

A commit that already has the required checks green can still be pushed to a protected `main`, so a fast-forward from a green `new_feat` keeps working.

## CI tokens

Every workflow declares `permissions: contents: read`: landing `verify.yml`; frontend `ci.yml`, `e2e.yml`, `smoke.yml`, `secret-scan.yml`, `security.yml`; backend `ci.yml`, `secret-scan.yml`, `security.yml`. No workflow writes to the repository, deploys, or reads a production secret.

## What the assistant session can reach

- GitHub: admin permission on all three repos (read from the API). It pushes only to the branches named in each repo's `CLAUDE.md`: landing and frontend `new_feat`; backend `claude/laughing-noether-91k4gu` and `retail_tst`. Never `main` without the founder's go-ahead.
- Connectors attached to the session: Render (can update environment variables), Supabase (can run migrations and SQL), Stripe live mode (can read and write), Notion, Unsplash, and Windsor with Search Console (read only).
- This goes further than the chantier's step 3 ("no deploy or secret-write permission for AI sessions"). Closing it means removing the Render, Supabase and Stripe write connectors from the session, or replacing them with read-only ones. TO FILL IN: the founder's decision.

## Who can change production

- Vercel (landing, app): TO FILL IN.
- Render (backend, retail): TO FILL IN.
- Supabase: TO FILL IN.
- Stripe: TO FILL IN.
- GitHub repository owners and admins: TO FILL IN.

## Rules the assistant follows

- Migrations are run by the owner in the Supabase SQL editor.
- Prices (`content/prices.ts`) and legal text change only with the founder's approval.
- A failing check is reported, never skipped or loosened.

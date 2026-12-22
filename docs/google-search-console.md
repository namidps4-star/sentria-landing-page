# Google Search Console

What is already done in the code, what is left for a person to do in the browser, and how to read
the result. Checked against the repository and the live site on 2026-12-22.

## 1. What the code already does

| Item | Where | State |
| --- | --- | --- |
| robots.txt | `app/(en)/robots.ts` | Allows the whole site, names the sitemap. Live. |
| sitemap.xml | `app/(en)/sitemap.ts` | 114 URLs. Rebuilt hourly (`revalidate = 3600`). Live. |
| Title and description per page | `content/seo.ts`, `content/seo-pages.ts`, each route's `generateMetadata` | Every sitemap page has its own, in English and French. |
| Canonical and hreflang | each route's `alternates` | Every sitemap page names itself as canonical and its twin as the other language. |
| Structured data | `app/_shell/shell.tsx` (organization, site), `components/home-structured-data.tsx` (SoftwareApplication, FAQPage) | Live on `/en` and `/fr`. |
| Social image | `app/opengraph-image.png`, `public/opengraph-image.png` | Serves 200, about 144 KB. |
| The signed-in app | `sentria-frontend/app/layout.tsx` and `app/robots.ts` | `robots: { index: false, follow: false }`. Crawlable so the tag is seen, never indexed. `/t/` is disallowed. |

`tests/e2e/routes.js` enforces most of this on every run: no sitemap page is noindex, every indexable
page is in the sitemap, titles 60 characters or fewer, descriptions 70 to 160, no two pages in one
language share a title or a description, hreflang pairs point at each other.

## 2. What is left, and only a person can do it

Search Console needs a Google sign-in, so it cannot be done from the repository.

1. Open https://search.google.com/search-console and add `sentriahq.dev` as a **Domain** property.
   It asks for a DNS TXT record. Add it at the registrar that holds the domain, then press Verify.
   A Domain property covers http, https and every subdomain, which a URL-prefix property does not.
2. Sitemaps in the left menu. Submit `sitemap.xml`. It should read Success and discover 114 pages.
3. URL Inspection, then Request indexing, on the pages that matter first. Google allows roughly
   ten a day.

Priority order for step 3:

```
https://sentriahq.dev/en
https://sentriahq.dev/fr
https://sentriahq.dev/africa
https://sentriahq.dev/afrique
https://sentriahq.dev/africa/en/pharmacy
https://sentriahq.dev/afrique/fr/pharmacie
https://sentriahq.dev/africa/en/pharma-wholesaler
https://sentriahq.dev/africa/en/farm
https://sentriahq.dev/activities/pharmacy
https://sentriahq.dev/fr/activites/pharmacie
```

## 3. How to read Indexing, then Pages

The reason wording is the whole answer. The common ones:

- **Discovered, currently not indexed.** Google knows the URL and has not fetched it. Nothing is
  wrong with the page. It means low crawl budget, which comes from a young site with few links.
  Waiting and earning links is the fix. Requesting indexing helps a little.
- **Crawled, currently not indexed.** Google fetched it and chose not to keep it. This is a content
  judgement: the page reads as thin, or as a near copy of another one. Fix the page, do not resubmit.
- **Duplicate without user-selected canonical**, or **Google chose a different canonical than the
  user**. Something is wrong in the code. Find the two pages that look alike and check their
  canonical tags.
- **Alternate page with proper canonical tag.** Normal and expected for a language twin. Not a fault.
- **Page with redirect.** Normal for `/`, which redirects to `/en` or `/fr` by browser language
  (`proxy.ts`).

If URL Inspection shows a Google-selected canonical that differs from the declared one on a page
that should stand alone, that is a code bug. Bring it back here.

## 4. Where indexation is decided in the code

- `content/sector-pages.ts`, the `SECTOR_PAGE` map. An Africa activity with an entry gets a search
  title, a description, hreflang to its twin and a sitemap line. One without an entry is marked
  `robots: { index: false, follow: false }` by the Africa route and left out of the sitemap.
  Three activities were missing from this map until 2026-12-21 and were invisible to Google.
- `app/(en)/sitemap.ts`, `INDEXED_ACTIVITIES`, which reads that same map.
- `content/seo-pages.ts` for the pages whose own text does not fit a search result.

## 5. Target phrases

From `content/seo-pages.ts`: pharmacy stock management software, pharmacy expiry alerts; in French,
logiciel de gestion de stock pharmacie, alerte péremption pharmacie. Markets: Benin, Côte d'Ivoire,
Senegal, Kenya, Uganda. One page, one main phrase. `tests/e2e/routes.js` checks that the pharmacy
pages carry their phrase in the title and the description.

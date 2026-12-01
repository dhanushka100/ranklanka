# RankLanka — Search Engine Optimization (SEO) playbook

## Implemented in the site

- Unique page titles and descriptions for the homepage, YouTube index, conditional
  YouTube topic pages, creator profiles, 13 curated directories, the websites
  directory, category hub, Insights articles, creator comparison and methodology.
- Self-referencing canonical URLs for indexable pages, derived from
  `NEXT_PUBLIC_SITE_URL` (or the production `ranklanka.vercel.app` fallback).
- Open Graph and Twitter summary metadata.
- Structured `WebSite`, `CollectionPage`, `Article` and
  `BreadcrumbList` JSON-LD where relevant; no fake star-rating or
  ranking structured data.
- HTML breadcrumbs and internal navigation to all directories.
- A sitemap containing **eligible** canonical URLs (no arbitrary daily
  `lastmod` dates). Curated directory last-modified dates come from the
  editorial review date, not deployment time.
- Indexable directories now contain original user guidance and candid limits
  on what each list measures.
- Simulated website scores live at `/websites/demo` and remain `noindex`.
  Demo profiles, private/admin pages and the form stay `noindex`.
  Robots rules allow crawlers to read those `noindex` tags while APIs
  are disallowed.
- YouTube topic pages with fewer than three available matching creators
  remain `noindex` and are omitted from the sitemap, as they are thin.
- Existing Google HTML verification and IndexNow key files have been
  retained unchanged.

## Verified Search Console baseline — 1 December 2026

These are **first-party Google Search Console observations**, not estimates,
search rankings, or proof of what will be indexed next.

- Property: `https://ranklanka.vercel.app/`; connected through the verified
  site-owner Google account in OpenSEO.
- Performance window: **1–28 November 2026** (Search Console reporting lag).
  The query and page reports returned **no rows**, and the date result for
  November 28 recorded **0 clicks and 0 impressions**. This is too early to
  infer click-through performance or meaningful keyword positions.
- Google URL Inspection: `/` was **Submitted and indexed**; mobile crawl was
  successful on **29 November 2026**, with the expected canonical home URL.
- Inspection of `/youtube`, `/rankings`, `/rankings/universities`,
  `/rankings/apps`, `/websites`, `/methodology`, `/blog` and
  `/compare` showed **URL is unknown to Google** on 1 December. Unknown
  means no indexed state is known to Search Console, **not** a site penalty.
- `/status`, `/submit`, and `/websites/demo` are deliberately
  `noindex` and should not be submitted for manual indexing.
- The owner-submitted sitemap had **Success**, reporting 110 discovered URLs
  as of **29 November 2026**. Discovered does not mean indexed.
- The new YouTube hub contains a crawlable, source-grounded preview of the
  highest public subscriber totals **within the currently discovered sample**,
  niche links only when data exists, and explanations of caching and coverage.

**Next owner-side checks:** Search Console → Pages once processing finishes;
inspect `/youtube` and `/rankings` and use **Test Live URL** when necessary.
A manual indexing request is optional and quota-limited. Do not keep
resubmitting the sitemap or request indexing repeatedly; neither guarantees
placement. Recheck clicks, indexed pages and user queries after Google has had
time to crawl and report them.

**Targeted opportunity:** OpenSEO's 1 December keyword research reported
estimates of ~40 monthly Sri Lankan English searches for "most subscribed
youtube channels in sri lanka" and ~30 for "top 10 youtubers in sri lanka."
These are modeled query volumes, **not** visits to RankLanka. Content should
target the intent without implying a verified national top 10 or top 100.

---

## Search Console steps (requires owner access)

1. Deploy the latest `main` branch and confirm it is healthy.
2. In **Google Search Console**, select the actual canonical site property
   (`https://ranklanka.vercel.app` unless a new domain is configured).
   The repository contains an HTML verification file, but that does
   **not prove** the property has been verified in Search Console.
3. Go to Sitemaps and submit:
   **https://ranklanka.vercel.app/sitemap.xml**
4. Inspect these representative URLs, and request indexing if eligible:
   - `https://ranklanka.vercel.app/`
   - `https://ranklanka.vercel.app/rankings`
   - `https://ranklanka.vercel.app/rankings/universities`
   - `https://ranklanka.vercel.app/rankings/apps`
   - `https://ranklanka.vercel.app/websites`
   - `https://ranklanka.vercel.app/youtube`
   - `https://ranklanka.vercel.app/blog`
5. Check **Page indexing**, **Sitemaps**, **Search performance** and
   **Core Web Vitals** for errors and useful queries. Indexing and
   search positions are not guaranteed.

For **Bing**, use Bing Webmaster Tools and submit the same sitemap. An
IndexNow verification file already exists at the site root, but this
update does **not** silently submit every URL or claim IndexNow has run.
An optional IndexNow integration should notify only truly created or
updated, publicly accessible canonical URLs after successful deployment.

## Domain changes

If a custom domain becomes canonical, set `NEXT_PUBLIC_SITE_URL` to its
HTTPS root in Vercel Production, deploy, update Search Console/Bing site
properties and set a permanent redirect from the obsolete domain.
Avoid publishing two canonical hosts without a redirect.

## Content accuracy and limitations

- The 13 non-YouTube categories are alphabetic source **directories**, not
  statistical rankings. Do not put follower, rating, school performance,
  revenue or booking figures into search snippets without verified sources.
- Automatically discovered YouTube topics/categories are estimates.
  Hidden subscriber counts must remain unranked. Discovery is incomplete.
- The separate website demo and fake site histories must not be indexed.
- Build success does not prove a page is indexed by Google or Bing. Search
  engines make their own decisions based on accessibility, quality,
  usefulness and other factors.
- Sinhala/Tamil translations are partial. Do **not** add multilingual
  hreflang URLs until complete distinct translated URLs actually exist.

Google Search Central reference:
https://developers.google.com/search/docs/fundamentals/seo-starter-guide

Canonical guidelines:
https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls

Structured data guidelines:
https://developers.google.com/search/docs/appearance/structured-data/sd-policies

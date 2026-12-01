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

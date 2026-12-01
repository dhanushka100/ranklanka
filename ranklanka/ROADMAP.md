# RankLanka — practical improvement roadmap

Last reviewed: 2026-12-01. This is an operational plan, not a claim that every capability is already live.

## Guiding rules

- Use publicly attributable data and official sources; do not invent statistics, rankings, traffic or endorsements.
- Protect API credentials, submissions and personal data. Do not publish a public administration endpoint using a privileged key.
- Prefer cost-free improvements within existing GitHub, Vercel Hobby and Supabase Free capacity.
- Use GitHub pull requests and passing QA before production releases.
- Evaluate growth with measured Google Search Console data when a RankLanka property is connected; SEO tags alone don't guarantee traffic.

## 1. Data reliability — priority: critical

- [x] Dedicated Supabase project and protected submission API set up.
- [x] Daily YouTube snapshot table, creator history views and growth charts implemented.
- [x] Cron secret protects `/api/refresh`; job defined for 02:00 UTC daily.
- [x] Public `/status` page added to show the **last actually recorded** snapshot date, or say when no records exist.
- [ ] Verify the first **real** authorized scheduled cron run inserts actual channel rows. On 2026-12-01, there are zero snapshots; untested scheduler success must never be claimed.
- [ ] Review Vercel logs and YouTube quota if no snapshots appear after the scheduled collection. Do not reconstruct missing prior days.
- [ ] Establish monitoring/alerting only with owner-approved recipients and an appropriate schedule.

## 2. Directory accuracy — priority: high

- [x] 62 sourced starter listings in 14 non-YouTube directories, labeled **unranked**.
- [x] Category-specific SEO descriptions and browsing/search.
- [x] Automatic CI validation for curated JSON schema, duplicate names, and HTTPS source links.
- [ ] Verify each external link still points to the expected organisation; keep a periodic manual source review log.
- [ ] Add more independently verified Sri Lankan channel and organisation coverage in small, attributable batches.
- [ ] Do not claim national popularity ranks for services without comparable authoritative measurements.

## 3. Submission and moderation — priority: high

- [x] Privileged, rate-limited submissions; only approved rows can be read publicly.
- [x] Submission form now carries the selected category from a directory and asks YouTube users for channel profile URLs rather than videos.
- [ ] Review pending listings in the authenticated Supabase dashboard; reject misleading submissions and check source ownership. Never autoapprove unverified suggestions.
- [ ] If owner moderation outgrows the dashboard, design a proper signed-in admin service with server-side roles, CSRF protection and audit trail before launch.
- [ ] Assess spam volume, proxy-header reliability and rate limit false positives before expanding.

## 4. SEO and content — priority: high

- [x] Canonicals, sitemap, metadata, unique category guidance, structured data and a clearly noindexed demo.
- [ ] Verify the **RankLanka** property in Google Search Console and connect it to the SEO reporting app; verify sitemap indexing and search queries.
- [ ] Confirm Bing Webmaster Tools ownership and sitemap status.
- [ ] Expand helpful topic pages where original research or authoritative source citations justify it. Avoid mass-generated thin pages.
- [ ] Complete truly separate Sinhala/Tamil language versions before adding hreflang.
- [ ] Re-audit mobile Core Web Vitals and compare improvements using measurements rather than guesses.

## 5. User experience and trust — priority: medium

- [ ] Check every mobile layout, keyboard focus, color contrast and screen-reader announcements.
- [ ] Prepare a truthful privacy notice describing submissions, anti-spam IP-derived HMAC tokens, Vercel analytics, retention policy and official operator contact. Requires owner review before claiming legal compliance.
- [ ] Remove or improve placeholder account/admin UI only when a secure use case exists; leave simulated leaderboard isolated.
- [ ] Monitor channel data freshness, especially hidden subscribers, API quota exhaustion and missing discovery coverage.

## 6. AI and automation — priority: lower until data is solid

- [ ] Verify AI editorial and AI developer GitHub workflow permissions, secrets and execution results.
- [ ] Keep AI output as review-required PRs; do not allow it to silently publish fabricated rankings or legal claims.
- [ ] Consider monetization only after trustworthy content, traffic and policy-compliant pages exist.

## Operator check

Review `/status`, `/youtube`, `/submit`, Vercel production deployments and Supabase Table Editor after meaningful changes. A passing build is not proof that an external API or search index works.

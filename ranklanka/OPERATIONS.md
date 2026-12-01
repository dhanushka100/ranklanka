# RankLanka — activate historical data and moderation safety

## RankLanka deployment status (checked 1 December 2026)

This specific deployment now uses a dedicated Supabase project
(`hrypupkkxgceuvbjilua`) with `public.listings`,
`public.submission_attempts`, and `public.youtube_channel_snapshots`
created and RLS enabled. Vercel Production has the relevant
Supabase and cron environment variables set. An actual moderated
submission was saved successfully and remained unapproved.

The YouTube history table was empty at the time of this check:
no historical snapshots have yet been recorded. The cron job is
configured in `vercel.json` for `02:00 UTC` daily (07:30 Sri Lanka
time). **Do not claim that daily collection is working until one
successful authenticated cron execution saves rows.** It is not
possible to reconstruct earlier daily counts from today's totals.

Every YouTube channel profile now shows interactive recorded-total
charts and consecutive-day difference charts once actual records exist.
The subscriber, total-view, and video series are independently selectable.
A daily difference is displayed only if both measurements are present
on two adjacent UTC calendar dates; the chart does not invent values for
missing days or hidden subscriber totals.

The cron endpoint `GET /api/refresh` is protected by `CRON_SECRET`
from Vercel's scheduler. The route responds with HTTP 503 if it fetched
channels but did not save history, instead of reporting a misleading
200. Keep the secret in the platform's server-side environment; do not
expose it in chat or query strings.

To verify the first real snapshot, visit Supabase Table Editor or run:

```sql
select captured_on, count(*) as channels
from public.youtube_channel_snapshots
group by captured_on
order by captured_on desc
limit 7;
```

Then view a saved channel's `/youtube/<channel-id>` profile. A single
date permits a total point but not a day-to-day growth comparison.

---


The application contains the code for storing YouTube statistics, reading a limited public
history and limiting submissions. **The database upgrade and environment secrets are NOT
automatically installed by merging GitHub changes.** These steps must be completed
by the owner in the existing Vercel and Supabase projects.

## 1. Confirm existing services

Keep `YOUTUBE_API_KEY`, `YOUTUBE_CHANNEL_IDS`, `CRON_SECRET`,
`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` set
correctly in Vercel Production. The public Supabase anon key is intentionally
limited by Row Level Security. The service-role key must never use a
`NEXT_PUBLIC_` prefix or appear in GitHub, Actions logs, frontend code or chats.

## 2. Add the server-only database credential

In Vercel > Project > Settings > Environment Variables, add
`SUPABASE_SERVICE_ROLE_KEY` from your OWN Supabase project's API settings
to **Production only**. The app only reads this key on the server.
Use the current active key available in that project; do not paste it into a conversation.

This enables the authorized `/api/refresh` cron route to save public
YouTube subscriber, total-view and video-count snapshots, provided the SQL
table exists. The daily cron is configured in `vercel.json`
at **02:00 UTC (07:30 Sri Lanka time)**. A snapshot is stored only on a
successful fetch, using the UTC calendar date. Nothing is backfilled or
fabricated. One row per channel per UTC date is updated when a cron runs twice.
The creator page shows up to the 30 most recently recorded dates.

## 3. Apply the Supabase upgrade

In your own Supabase SQL Editor, review and run
[`supabase-upgrade.sql`](./supabase-upgrade.sql).

This script:
- creates `youtube_channel_snapshots` with public read-only RLS for
  factual YouTube statistics;
- creates a private `submission_attempts` counter;
- creates a `service_role`-only `submit_limited_listing` function with an
  atomic maximum of three requests per hashed IP per UTC day;
- revokes direct public `INSERT` privileges on `listings` so visitors
  cannot bypass the application's rate limiting by calling Supabase directly.

**Important:** The last step disables the old anonymous direct-POST form. Complete
step 4 immediately afterwards, and verify the current `listings` table exists.
This upgrade is for the original schema in `supabase.sql`. Do not run it
against an unrelated database.


## Troubleshooting HTTP 401 from Supabase

If a real listing submission returns `Submission service is currently unavailable`
and Vercel logs say `RankLanka limited submission failed: 401`, the backend's
privileged API credential was rejected. The server supports both the legacy
`service_role` JWT and modern `sb_secret_...` API keys; new opaque keys must
go in the `apikey` header only, not `Authorization: Bearer`.

In the **RankLanka Supabase project**, confirm the project ID is
`hrypupkkxgceuvbjilua`. From this project's **Settings → API Keys**,
choose an active **Secret key** or the legacy `service_role` key. Enter it
directly in **RankLanka Vercel → Settings → Environment Variables**, as
`SUPABASE_SERVICE_ROLE_KEY` targeting **Production** only. Do not use
the anon or publishable key for this variable, and do not share the key in
chat, GitHub, screenshots or public client code.

Save the corrected value, redeploy Production (environment variables are
captured by individual deployments), and test the submission form. A
successful public submission returns HTTP 201 and appears as
`approved=false` in `public.listings`. A wrong-project or disabled key
will still return 401 even after the modern-key header fix.

## 4. Enable protected form handling

In Vercel Production environment variables, set
`SUBMISSION_RATE_LIMIT_ENABLED=true` and redeploy the latest `main`.
The server then uses the private SQL function rather than public table inserts.

If the database upgrade or key is missing, protected submission requests
fail closed with a service-unavailable message; they do not silently bypass
the rate limit. The basic honeypot and input validation remain in place.

This is a baseline abuse limit, not a full bot defense. Proxy headers may be
spoofed in some environments, mobile carriers share IPs, and botnets rotate
addresses. Monitor your database and use your hosting provider's abuse controls
when necessary. The application stores only an HMAC-based token, not raw IPs.

## 5. Moderate submitted listings

Open the authenticated Supabase Dashboard > Table Editor > `public.listings`.
Submitted rows remain `approved=false`. Verify the official URL and evidence
before changing a record to `approved=true`. Public directory pages read
only approved rows. Do not expose private submissions or a service-role key
through a public admin UI.

## 6. Verify operation

1. Visit the YouTube leaderboard. If counts are absent, verify the YouTube
   API key and quotas in your own console.
2. After the scheduled authorized refresh, check Supabase Table Editor for
   `youtube_channel_snapshots`. The creator profile will show recorded values
   once they exist and the public read policy is active.
3. Test one public submission, then review the pending row in Supabase.
4. Test repeated submissions cautiously on a staging deployment; the server
   should return HTTP 429 after the three-request daily quota.
5. Inspect Vercel logs for nonsecret errors and GitHub Actions build results.

## What is not represented as complete

- No automatic user login or web-based admin authentication has been enabled.
  Moderation is through Supabase's own authenticated dashboard.
- No historical YouTube data exists before first successful snapshot collection.
- No nationwide YouTube creator census, verified website traffic metrics or
  automated article fact-checking exists.
- No script can configure Vercel secrets or execute SQL in your Supabase project
  just because it has access to the GitHub repository.

## Manually approved YouTube submissions and discovery

An approved public YouTube listing can now be added to the creator index after its source URL is parsed and checked with the official YouTube Data API. Only supported channel URLs are accepted (`youtube.com/channel/UC…`, `youtube.com/@handle`, or `youtube.com/user/name`). Video, Shorts, livestream and unresolvable legacy `/c/name` URLs are not channel IDs. Never approve an unrelated account simply to boost the ranking. Editor approval and a successful public API lookup are required; this is not a national census or an identity guarantee. To protect API quota and server latency, only the first 25 approved YouTube listing URLs are considered by the automatic discovery path, while no more than 250 total channels enter the cached index. The public API lookups are cached for up to 24 hours for handle/username discovery and one hour for statistics.

## Cached YouTube catalog and durable SEO URLs (December 2026)

The file `supabase-youtube-catalog.sql` creates a public-read-only table,
`public.youtube_channel_catalog`, with Row Level Security. Public viewers
may **read** the already verified YouTube channel metadata and counts, but
only the existing privileged server key may write.

Apply this SQL migration to RankLanka's **existing dedicated Supabase
project** before deploying the catalog-aware application version. This does
not create an alternative project or change any secret values.

After deployment:

1. Regular traffic, Googlebot, ranking pages and the sitemap refresh known
   channel IDs using `channels.list` only. They do not execute `search.list`.
2. The existing authenticated daily `/api/refresh` job performs discovery,
   fetches source data and writes **both** a verified channel catalog and daily
   snapshots. A successful job response includes `catalog.state="saved"`
   and `history.state="saved"`; a partial failure returns HTTP 503.
3. A catalog entry records `last_seen_at`, the last genuine YouTube API
   measurement. If the API is unavailable, the site may show that source-based
   count with a **cached and last-verified** label, for at most 30 days.
   A cached count is **never** written as today's snapshot or silently
   described as current.
4. A failed API request cannot immediately erase the discovered creator
   IDs from the sitemap because the recent verified catalog preserves them.
   The catalog starts empty: it cannot recreate past channels from thin air.
   The first successful scheduled discovery must populate it.
5. The catalog table has no public INSERT/UPDATE/DELETE permissions.
   Keep `SUPABASE_SERVICE_ROLE_KEY` server-only, and verify RLS and
   the public read policy before enabling the cron writer.
6. This system does not guarantee that all channel IDs remain valid or
   that all Sri Lankan channels are discoverable. Do not add unverified
   suggestions directly to the catalog or present a source ranking as a
   nationwide census.

The job may still be unable to discover more than a few channels if the
YouTube Data API key has exhausted quota, lost access, or if the results lack
required Sri Lanka provenance. Look for the **HTTP status and error reason**
in recent server logs and examine the Google Cloud YouTube API quota without
publishing an API key. Searches are intentionally isolated to daily cron.

### Verify new catalog

```sql
select count(*) as cached_channels, max(last_seen_at) as latest_live_read
from public.youtube_channel_catalog;

select captured_on, count(*) as actual_daily_readings
from public.youtube_channel_snapshots
group by captured_on
order by captured_on desc
limit 7;

select relrowsecurity from pg_class
where oid='public.youtube_channel_catalog'::regclass;

select has_table_privilege('anon','public.youtube_channel_catalog','SELECT') as public_can_read,
       has_table_privilege('anon','public.youtube_channel_catalog','INSERT') as public_can_insert;
```

The expected public INSERT privilege is false. The catalog contains only
data stored after a successful scheduled API refresh; no backfill is attempted.

---


### Recovery hints from previously accessible RankLanka profiles

The file `content/previously-observed-channel-ids.json` contains **28 channel
IDs** from the OpenSEO audit of RankLanka creator pages that returned HTTP
200 on 1 December 2026. This is an evidence-backed discovery hint list,
**not** an assertion that these channels still exist, are owned by a
particular person, or belong in a national ranking. Each candidate is
queried via official `channels.list`; it joins the public ranking **only**
when current YouTube `snippet.country === 'LK'`, or if separately seeded
or approved by an editor. No subscriber counts or historic dates are
hardcoded. Any invalid or unavailable ID is simply omitted.

The hints are independent of new `search.list` discovery and can help
restore source-verified creator pages to the sitemap while the persistent
catalog is being populated by the next authenticated cron. Add more
historical IDs only if their source is verifiable; never bypass the
country/provenance check to inflate the number of ranked channels.


-- RankLanka: catalog of official YouTube API results that have passed the Sri Lanka
-- discovery / editor-review rules. Never insert unverified public submissions here.
-- The cache is distinct from historical daily snapshots: last_seen_at describes
-- when a real API response was successfully observed, not when the site was visited.

create table if not exists public.youtube_channel_catalog (
  channel_id text primary key check (channel_id ~ '^UC[A-Za-z0-9_-]{22}$'),
  name text not null check (char_length(name) between 1 and 200),
  photo text not null default '',
  category text not null default 'Unclassified',
  description text not null default '',
  subscriber_count bigint check (subscriber_count is null or subscriber_count >= 0),
  view_count bigint check (view_count is null or view_count >= 0),
  video_count bigint check (video_count is null or video_count >= 0),
  last_seen_at timestamptz not null default now()
);

alter table public.youtube_channel_catalog enable row level security;
revoke all on table public.youtube_channel_catalog from public, anon, authenticated;
grant select on table public.youtube_channel_catalog to anon, authenticated;
grant select, insert, update, delete on table public.youtube_channel_catalog to service_role;

drop policy if exists "youtube_channel_catalog_public_read" on public.youtube_channel_catalog;
create policy "youtube_channel_catalog_public_read"
  on public.youtube_channel_catalog for select
  to anon, authenticated
  using (true);

comment on table public.youtube_channel_catalog is
  'Most recent successfully verified public YouTube channel response. Public read-only; service_role writes only.';

-- RankLanka optional production upgrade.
-- Apply in the Supabase SQL Editor for your own project.
-- IMPORTANT: Before running this migration, deploy the latest application code,
-- configure SUPABASE_SERVICE_ROLE_KEY (server-only) in Vercel, and prepare to
-- enable SUBMISSION_RATE_LIMIT_ENABLED=true immediately after this migration.
-- Never store a service-role key in GitHub, client code, or NEXT_PUBLIC_* variables.

begin;

create table if not exists public.youtube_channel_snapshots (
  channel_id text not null check (channel_id ~ '^UC[A-Za-z0-9_-]{22}$'),
  captured_on date not null,
  subscriber_count bigint check(subscriber_count >= 0),
  view_count bigint check(view_count >= 0),
  video_count bigint check(video_count >= 0),
  created_at timestamptz not null default now(),
  primary key(channel_id,captured_on)
);
create index if not exists channel_snapshots_recent
  on public.youtube_channel_snapshots(captured_on desc);
alter table public.youtube_channel_snapshots enable row level security;
revoke all on public.youtube_channel_snapshots from public,anon,authenticated;
grant select on public.youtube_channel_snapshots to anon,authenticated;
grant select,insert,update,delete on public.youtube_channel_snapshots to service_role;
drop policy if exists "Read public YouTube snapshots" on public.youtube_channel_snapshots;
create policy "Read public YouTube snapshots" on public.youtube_channel_snapshots
  for select to anon,authenticated using (true);

create table if not exists public.submission_attempts (
  token_hash text not null check(length(token_hash)=64),
  bucket_day date not null,
  attempts integer not null default 1 check(attempts >= 1),
  primary key(token_hash,bucket_day)
);
alter table public.submission_attempts enable row level security;
revoke all on public.submission_attempts from public,anon,authenticated;
grant select,insert,update,delete on public.submission_attempts to service_role;

create or replace function public.submit_limited_listing(
  p_token_hash text, p_name text, p_category text, p_url text, p_description text
) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_attempts integer;
  v_id uuid;
begin
  if p_token_hash is null or p_token_hash !~ '^[a-f0-9]{64}$'
     or p_name is null or length(trim(p_name)) not between 1 and 120
     or p_description is null or length(trim(p_description)) not between 1 and 1000
     or p_category is null or length(p_category) not between 1 and 80
     or p_url is null or length(p_url) not between 10 and 500
     or p_url !~ '^https://[^[:space:]]+$'
  then
    raise exception 'invalid submission';
  end if;

  -- Atomic per-hash, per-UTC-day count, even with concurrent requests.
  insert into public.submission_attempts(token_hash,bucket_day,attempts)
    values(p_token_hash,(now() at time zone 'UTC')::date,1)
  on conflict(token_hash,bucket_day)
    do update set attempts=public.submission_attempts.attempts+1
    where public.submission_attempts.attempts < 3
  returning attempts into v_attempts;

  if v_attempts is null then
    raise exception 'submission rate limit reached';
  end if;

  insert into public.listings(name,category,url,description,approved)
    values(trim(p_name),p_category,p_url,trim(p_description),false)
  returning id into v_id;
  return v_id;
end;
$$;

-- PostgreSQL functions default to PUBLIC execute unless revoked.
revoke all on function public.submit_limited_listing(text,text,text,text,text)
  from public,anon,authenticated;
grant execute on function public.submit_limited_listing(text,text,text,text,text)
  to service_role;

-- Prevent bypassing the server's rate-limit RPC using the public anon key.
revoke insert on public.listings from anon,authenticated;
drop policy if exists "submit pending" on public.listings;

commit;

-- Optional routine maintenance (run occasionally, not automatically by this migration):
-- delete from public.submission_attempts where bucket_day < current_date - 30;

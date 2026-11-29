create table if not exists public.listings(id uuid primary key default gen_random_uuid(),name text not null check(length(name) between 1 and 120),category text not null,url text not null check(url like 'https://%' and length(url)<=500),description text not null check(length(description)<=1000),approved boolean not null default false,created_at timestamptz default now());
alter table public.listings enable row level security;
revoke all on public.listings from anon, authenticated;
grant select on public.listings to anon, authenticated;
grant insert(name,category,url,description) on public.listings to anon, authenticated;
create policy "public approved listings" on public.listings for select to anon, authenticated using(approved);
create policy "submit pending" on public.listings for insert to anon, authenticated with check(not approved);

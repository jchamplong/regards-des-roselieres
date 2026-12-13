begin;
create table public.private_notebooks (
  owner uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  revision integer not null check (revision > 0),
  snapshot text not null check (octet_length(snapshot) <= 5000000 and jsonb_typeof(snapshot::jsonb) = 'object')
);
alter table public.private_notebooks enable row level security;
revoke all on public.private_notebooks from anon, authenticated;
grant select, insert, update on public.private_notebooks to authenticated;
create policy "Own notebook read" on public.private_notebooks for select to authenticated using (owner = (select auth.uid()));
create policy "Own notebook insert" on public.private_notebooks for insert to authenticated with check (owner = (select auth.uid()));
create policy "Own notebook update" on public.private_notebooks for update to authenticated using (owner = (select auth.uid())) with check (owner = (select auth.uid()));

create table public.pilot_members (
  member uuid primary key references auth.users(id) on delete cascade
);
alter table public.pilot_members enable row level security;
revoke all on public.pilot_members from anon, authenticated;
grant select on public.pilot_members to authenticated;
create policy "Own membership" on public.pilot_members for select to authenticated using (member = (select auth.uid()));

create table public.pilot_observations (
  id uuid primary key,
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  species text not null check (char_length(species) between 1 and 300),
  observed_on date not null,
  sector text not null default '' check (char_length(sector) <= 80),
  created_at timestamptz not null default now()
);
alter table public.pilot_observations enable row level security;
revoke all on public.pilot_observations from anon, authenticated;
grant select, insert, delete on public.pilot_observations to authenticated;
create policy "Pilot feed read" on public.pilot_observations for select to authenticated using (
  owner = (select auth.uid()) or exists (select 1 from public.pilot_members where member = (select auth.uid()))
);
create policy "Pilot member publishes own entry" on public.pilot_observations for insert to authenticated with check (
  owner = (select auth.uid()) and exists (select 1 from public.pilot_members where member = (select auth.uid()))
);
create policy "Own entry withdrawal" on public.pilot_observations for delete to authenticated using (owner = (select auth.uid()));
commit;

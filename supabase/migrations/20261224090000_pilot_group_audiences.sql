begin;

alter table public.pilot_observations add column recipient_ids uuid[];

create function public.pilot_group_directory()
returns table (member_id uuid, joined_at timestamptz, display_name text)
language sql stable security definer set search_path = ''
as $$
  select m.member, m.joined_at, p.display_name
  from public.pilot_members m
  left join public.pilot_author_profiles p on p.owner = m.member
  where exists (
    select 1 from public.pilot_members self where self.member = (select auth.uid())
  )
  order by m.joined_at desc nulls last, m.member
$$;

revoke all on function public.pilot_group_directory() from public, anon;
grant execute on function public.pilot_group_directory() to authenticated;

create policy "Observation audience read"
on public.pilot_observations as restrictive for select to authenticated
using (recipient_ids is null or owner = (select auth.uid()) or (select auth.uid()) = any(recipient_ids));

create policy "Observation recipients must be group members"
on public.pilot_observations as restrictive for insert to authenticated
with check (
  recipient_ids is null or (
    cardinality(recipient_ids) > 0 and not exists (
      select 1 from unnest(recipient_ids) as chosen(id)
      where chosen.id = (select auth.uid()) or not exists (
        select 1 from public.pilot_group_directory() as directory where directory.member_id = chosen.id
      )
    )
  )
);

commit;

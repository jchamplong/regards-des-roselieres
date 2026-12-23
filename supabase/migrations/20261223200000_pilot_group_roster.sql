alter table public.pilot_members add column joined_at timestamptz;
alter table public.pilot_members alter column joined_at set default now();

create function roselieres_private.pilot_group_members()
returns table(display_name text, joined_at timestamptz, is_recent boolean, is_me boolean)
language sql stable security definer set search_path = ''
as $$
  with roster as (
    select p.display_name,
           case when m.joined_at is not null then greatest(m.joined_at,u.email_confirmed_at) end as joined,
           m.member = (select auth.uid()) as me
    from public.pilot_members m
    join auth.users u on u.id=m.member and u.email_confirmed_at is not null
    left join public.pilot_author_profiles p on p.owner=m.member
    where exists (
      select 1 from public.pilot_members own
      join auth.users account on account.id=own.member and account.email_confirmed_at is not null
      where own.member = (select auth.uid())
    )
  )
  select roster.display_name, joined, coalesce(joined >= now()-interval '30 days',false), me
  from roster order by joined desc nulls last, roster.display_name nulls last, me desc;
$$;

revoke all on function roselieres_private.pilot_group_members() from public, anon, authenticated;
grant usage on schema roselieres_private to authenticated;
grant execute on function roselieres_private.pilot_group_members() to authenticated;

create function public.pilot_group_members()
returns table(display_name text, joined_at timestamptz, is_recent boolean, is_me boolean)
language sql stable security invoker set search_path = ''
as $$ select * from roselieres_private.pilot_group_members(); $$;
revoke all on function public.pilot_group_members() from public, anon, authenticated;
grant execute on function public.pilot_group_members() to authenticated;
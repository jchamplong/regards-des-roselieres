begin;
create table public.private_place_photos (
  owner uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  revision integer not null check (revision > 0),
  snapshot text not null check (octet_length(snapshot) <= 6000000 and jsonb_typeof(snapshot::jsonb) = 'object')
);
alter table public.private_place_photos enable row level security;
revoke all on public.private_place_photos from anon, authenticated;
grant select, insert, update on public.private_place_photos to authenticated;
create policy "Read own photos" on public.private_place_photos for select to authenticated using (owner = (select auth.uid()));
create policy "Insert own photos" on public.private_place_photos for insert to authenticated with check (owner = (select auth.uid()));
create policy "Update own photos" on public.private_place_photos for update to authenticated using (owner = (select auth.uid())) with check (owner = (select auth.uid()));

create schema if not exists roselieres_private;
revoke all on schema roselieres_private from public, anon, authenticated;
grant usage on schema roselieres_private to supabase_auth_admin;
create table roselieres_private.signup_invitations (
  email text primary key check (email = lower(btrim(email)))
);
revoke all on roselieres_private.signup_invitations from public, anon, authenticated;
grant select on roselieres_private.signup_invitations to supabase_auth_admin;

create function roselieres_private.before_user_created(event jsonb)
returns jsonb language plpgsql stable security invoker set search_path = ''
as $$
begin
  if exists (
    select 1 from roselieres_private.signup_invitations
    where email = lower(btrim(event->'user'->>'email'))
  ) then
    return '{}'::jsonb;
  end if;
  return jsonb_build_object('error',jsonb_build_object('http_code',403,'message','Inscription sur invitation uniquement.'));
end;
$$;
revoke all on function roselieres_private.before_user_created(jsonb) from public, anon, authenticated;
grant execute on function roselieres_private.before_user_created(jsonb) to supabase_auth_admin;
commit;

create function roselieres_private.initialize_pilot_author_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  chosen_name text := regexp_replace(new.raw_user_meta_data->>'roselieres_display_name', '^[[:space:]]+|[[:space:]]+$', '', 'g');
begin
  if new.email_confirmed_at is not null and chosen_name is not null then
    if char_length(chosen_name) not between 1 and 60 then
      raise exception 'Le nom ou pseudonyme doit contenir entre 1 et 60 caractères';
    end if;
    insert into public.pilot_author_profiles (owner, display_name)
    values (new.id, chosen_name)
    on conflict (owner) do nothing;
  end if;
  return new;
end;
$$;

revoke all on function roselieres_private.initialize_pilot_author_profile()
from public, anon, authenticated;

create trigger initialize_pilot_author_profile
after insert or update of email_confirmed_at, raw_user_meta_data on auth.users
for each row execute function roselieres_private.initialize_pilot_author_profile();

-- Accounts, save slots and run history for Last Cadence.
-- Supabase logs in by email, so a username becomes <username>@players.last-cadence.invalid, an address nobody can own.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null check (username ~ '^[A-Za-z0-9_]{3,16}$'),
  created_at timestamptz not null default now()
);
create unique index profiles_username_key on public.profiles (lower(username));

-- One row per slot. rev changes with every save: a device may only overwrite the version it last saw.
create table public.saves (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  slot smallint not null check (slot between 1 and 3),
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 60000),
  rev uuid not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, slot)
);

-- Every finished run, kept apart from the saves so deleting a slot does not erase history.
-- verified stays false: fights run in the browser, so these numbers are the player's word.
create table public.runs (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  slot smallint check (slot between 1 and 3),
  won boolean not null,
  level smallint not null check (level between 1 and 200),
  hard boolean not null,
  team jsonb not null check (jsonb_typeof(team) = 'object' and octet_length(team::text) < 1000),
  turns integer not null check (turns >= 0),
  parries integer not null check (parries >= 0),
  dodges integer not null check (dodges >= 0),
  perfect integer not null check (perfect >= 0),
  version text not null check (length(version) <= 20),
  finished_at timestamptz not null,
  created_at timestamptz not null default now(),
  verified boolean not null default false
);
create index runs_user_idx on public.runs (user_id, finished_at desc);

alter table public.profiles enable row level security;
alter table public.saves enable row level security;
alter table public.runs enable row level security;

create policy "read own profile" on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "read own saves" on public.saves for select to authenticated using (user_id = (select auth.uid()));
create policy "add own saves" on public.saves for insert to authenticated with check (user_id = (select auth.uid()));
create policy "change own saves" on public.saves for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "delete own saves" on public.saves for delete to authenticated using (user_id = (select auth.uid()));
create policy "read own runs" on public.runs for select to authenticated using (user_id = (select auth.uid()));
create policy "add own runs" on public.runs for insert to authenticated with check (user_id = (select auth.uid()));

revoke all on public.profiles, public.saves, public.runs from anon, authenticated;
grant select on public.profiles to authenticated;
grant select, delete on public.saves to authenticated;
grant insert (slot, data, rev), update (data, rev, updated_at) on public.saves to authenticated;
grant select on public.runs to authenticated;
grant insert (id, slot, won, level, hard, team, turns, parries, dodges, perfect, version, finished_at) on public.runs to authenticated;

-- Saves a slot only if nobody else has since p_rev (null means the slot should be empty).
-- p_next is picked by the game, so a save whose reply got lost can be recognised instead of looking like a clash.
create function public.save_slot(p_slot integer, p_data jsonb, p_rev uuid, p_next uuid) returns jsonb
language plpgsql security invoker set search_path = '' as $$
declare r public.saves;
begin
  if p_rev is null then
    insert into public.saves (slot, data, rev) values (p_slot, p_data, p_next) on conflict (user_id, slot) do nothing returning * into r;
  else
    update public.saves set data = p_data, rev = p_next, updated_at = now()
      where user_id = auth.uid() and slot = p_slot and rev = p_rev returning * into r;
  end if;
  if r.slot is not null then return jsonb_build_object('ok', true, 'rev', r.rev, 'updated_at', r.updated_at); end if;
  select * into r from public.saves where user_id = auth.uid() and slot = p_slot;
  return jsonb_build_object('ok', false, 'save', case when r.slot is null then null
    else jsonb_build_object('slot', r.slot, 'data', r.data, 'rev', r.rev, 'updated_at', r.updated_at) end);
end $$;
revoke all on function public.save_slot(integer, jsonb, uuid, uuid) from public, anon;
grant execute on function public.save_slot(integer, jsonb, uuid, uuid) to authenticated;

-- A signup must be a valid username and its matching address; the profile is made in the same step.
create function public.new_player() returns trigger
language plpgsql security definer set search_path = '' as $$
declare u text := new.raw_user_meta_data ->> 'username';
begin
  if u is null or u !~ '^[A-Za-z0-9_]{3,16}$' or new.email is distinct from lower(u) || '@players.last-cadence.invalid' then
    raise exception 'signup needs a valid username';
  end if;
  insert into public.profiles (id, username) values (new.id, u);
  return new;
end $$;
create trigger new_player after insert on auth.users for each row execute function public.new_player();

-- The address is the username, so changing it would lock the player out or squat on another name.
create function public.keep_address() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.email is distinct from old.email or coalesce(new.email_change, '') <> '' then raise exception 'the login address cannot change'; end if;
  return new;
end $$;
create trigger keep_address before update of email, email_change on auth.users for each row execute function public.keep_address();
revoke all on function public.new_player(), public.keep_address() from public, anon, authenticated;

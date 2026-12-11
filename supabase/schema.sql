-- Shared leaderboard for the Counter Desk trainer.
-- Run once in the Supabase SQL editor (or apply as a migration).

create table if not exists public.scores (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  client_id   text        not null check (char_length(client_id) <= 40),
  name        text        not null check (char_length(btrim(name)) between 1 and 20),
  score       integer     not null check (score between 0 and 100000),
  right_count integer     not null check (right_count between 0 and 200),
  total       integer     not null check (total between 1 and 200),
  mode        text        not null check (char_length(mode) <= 60),
  check (right_count <= total)
);

create index if not exists scores_rank_idx on public.scores (score desc, created_at asc);

alter table public.scores enable row level security;

-- Anyone with the link can read the board and add a score. Nobody can edit or delete from the browser.
drop policy if exists "scores are readable by everyone" on public.scores;
create policy "scores are readable by everyone" on public.scores
  for select to anon, authenticated using (true);

drop policy if exists "anyone can add a score" on public.scores;
create policy "anyone can add a score" on public.scores
  for insert to anon, authenticated with check (true);

-- ---------------------------------------------------------------------------
-- Saved progress by name (no sign-in). Typing the same name again loads the XP,
-- level and badges saved under it. Names are not verified: anyone who types a
-- name can continue that name's progress.
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  name_key     text primary key check (char_length(name_key) between 1 and 80), -- 'name:<name>' or 'id:<sha256 of TDIS number>'
  display_name text not null check (char_length(btrim(display_name)) between 1 and 20),
  xp           integer not null default 0 check (xp between 0 and 100000),
  badges       text[] not null default '{}' check (cardinality(badges) <= 60),
  role         text not null default 'all' check (char_length(role) <= 20),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles are readable by everyone" on public.profiles;
create policy "profiles are readable by everyone" on public.profiles
  for select to anon, authenticated using (true);

drop policy if exists "anyone can create a profile" on public.profiles;
create policy "anyone can create a profile" on public.profiles
  for insert to anon, authenticated with check (true);

drop policy if exists "anyone can update a profile" on public.profiles;
create policy "anyone can update a profile" on public.profiles
  for update to anon, authenticated using (true) with check (true);

-- Progress can only grow: XP never goes down, badges are never removed, and the display name never changes.
create or replace function public.profiles_keep_progress() returns trigger
language plpgsql set search_path = public as $$
begin
  new.xp := greatest(old.xp, new.xp);
  new.badges := coalesce((select array_agg(distinct b order by b) from unnest(old.badges || new.badges) as b), '{}');
  new.display_name := old.display_name;
  new.name_key := old.name_key;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists profiles_keep_progress on public.profiles;
create trigger profiles_keep_progress before update on public.profiles
  for each row execute function public.profiles_keep_progress();


-- Leaderboard: one row per person (best score per name, case and spaces ignored).
-- Blank or default "Agent" names count per device. The app reads this view.
alter table public.scores add column if not exists player_key text
  check (player_key is null or char_length(player_key) between 1 and 80);
create index if not exists scores_player_key_idx on public.scores (player_key);

create or replace view public.leaderboard
with (security_invoker = true) as
select distinct on (pk)
  name, score, right_count, total, mode, created_at, pk as player_key
from (
  select s.*,
    case when lower(btrim(s.name)) in ('agent', '')
         then 'dev:' || coalesce(s.player_key, s.client_id)
         else 'name:' || lower(regexp_replace(btrim(s.name), '\s+', ' ', 'g')) end as pk
  from public.scores s
) t
order by pk, score desc, created_at asc;

grant select on public.leaderboard to anon, authenticated;

-- One row per person per game mode (best score), used by the mode tabs.
create or replace view public.leaderboard_by_mode with (security_invoker = true) as
select distinct on (pk, base_mode) name, score, right_count, total, mode, base_mode, created_at, pk as player_key
from (
  select s.name, s.score, s.right_count, s.total, s.mode, s.created_at,
    split_part(s.mode, ' · ', 1) as base_mode,
    case when lower(btrim(s.name)) = any (array['agent','']) then 'dev:' || coalesce(s.player_key, s.client_id)
         else 'name:' || lower(regexp_replace(btrim(s.name), '\s+', ' ', 'g')) end as pk
  from public.scores s
) t
order by pk, base_mode, score desc, created_at;
grant select on public.leaderboard_by_mode to anon, authenticated;

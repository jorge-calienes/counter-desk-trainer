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

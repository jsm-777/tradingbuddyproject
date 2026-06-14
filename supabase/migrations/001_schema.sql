-- Enable UUID extension
create extension if not exists "pgcrypto";

-- ─── CONCEPTS ────────────────────────────────────────────────────────────────
create table if not exists concepts (
  id          uuid primary key default gen_random_uuid(),
  level_id    integer not null,
  slug        text    not null unique,
  title       text    not null,
  definition  text    not null,
  milestones  jsonb   not null default '[]',
  sort_order  integer not null default 0,
  created_at  timestamptz default now()
);

-- ─── CONCEPT PROGRESS ────────────────────────────────────────────────────────
create table if not exists concept_progress (
  id            uuid primary key default gen_random_uuid(),
  concept_id    uuid references concepts(id) on delete cascade,
  milestone_id  text not null,
  completed     boolean not null default false,
  completed_at  timestamptz,
  points_earned integer not null default 0,
  response_text text,
  image_url     text,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now(),
  unique (concept_id, milestone_id)
);

-- ─── JOURNAL ENTRIES ─────────────────────────────────────────────────────────
create table if not exists journal_entries (
  id                uuid primary key default gen_random_uuid(),
  entry_date        date not null unique,
  what_clicked      text,
  questions         text,
  insights          text,
  concepts_studied  text[] default '{}',
  resources         jsonb default '[]',
  created_at        timestamptz default now(),
  updated_at        timestamptz default now()
);

-- ─── LESSONS LEARNED ─────────────────────────────────────────────────────────
create table if not exists lessons_learned (
  id               uuid primary key default gen_random_uuid(),
  learned_at       date not null default current_date,
  category         text not null check (category in ('market-mechanics','price-action','psychology','technical')),
  realization      text not null,
  trading_impact   text,
  confidence       integer check (confidence between 1 and 5) default 3,
  linked_concepts  text[] default '{}',
  created_at       timestamptz default now()
);

-- ─── USER STATS VIEW ─────────────────────────────────────────────────────────
create or replace view user_stats as
select
  coalesce(sum(cp.points_earned), 0)                                     as total_points,
  coalesce(sum(cp.points_earned) filter (where c.level_id = 1), 0)       as level1_points,
  coalesce(sum(cp.points_earned) filter (where c.level_id = 2), 0)       as level2_points,
  (coalesce(sum(cp.points_earned) filter (where c.level_id = 1), 0) >= 150) as level1_complete,
  (coalesce(sum(cp.points_earned) filter (where c.level_id = 2), 0) >= 150) as level2_complete
from concept_progress cp
join concepts c on c.id = cp.concept_id;

-- ─── UPDATED_AT TRIGGER ──────────────────────────────────────────────────────
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger concept_progress_updated_at
  before update on concept_progress
  for each row execute function update_updated_at();

create trigger journal_entries_updated_at
  before update on journal_entries
  for each row execute function update_updated_at();

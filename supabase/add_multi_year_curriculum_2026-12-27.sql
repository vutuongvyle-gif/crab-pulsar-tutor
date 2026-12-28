-- Multi-year private curriculum & student registration migration (Years 4, 5, 6, 7)
-- Safe to run multiple times (idempotent).
--
-- Keeps curriculum data private in Supabase behind Row-Level Security (RLS):
--   - `anon` key has ZERO direct read/write access to `curriculum_weeks` or `curriculum_lessons`.
--   - Next.js server routes read/publish via `SUPABASE_SERVICE_ROLE_KEY` (server-only env var),
--     verify the student/parent session, scope by `year_level`, and strip teacher answer keys
--     before returning JSON to student browsers.

-- 1. Extend profiles for multi-year registration (Year 4, 5, 6, 7) and username/password login
alter table profiles add column if not exists username text;
alter table profiles add column if not exists year_level smallint not null default 7;
alter table profiles add column if not exists parent_email text;
alter table profiles add column if not exists auth_user_id uuid;

update profiles set username = lower(id) where username is null;
create unique index if not exists profiles_username_lower_idx on profiles (lower(username)) where username is not null;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'profiles_year_level_check'
  ) then
    alter table profiles
      add constraint profiles_year_level_check check (year_level between 4 and 7);
  end if;
end $$;

-- Backfill year_level from existing grade_level text where possible
update profiles set year_level = 4 where grade_level ilike '%4%' and year_level = 7;
update profiles set year_level = 5 where grade_level ilike '%5%' and year_level = 7;
update profiles set year_level = 6 where grade_level ilike '%6%' and year_level = 7;

-- 2. Private curriculum weeks table (one row per year_level + week)
create table if not exists curriculum_weeks (
  year_level smallint not null check (year_level between 4 and 7),
  week smallint not null check (week >= 1),
  title text not null,
  title_vi text,
  theme text not null,
  theme_vi text,
  published boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (year_level, week)
);

-- 3. Private curriculum lessons table (one row per lesson, full Lesson JSON in payload)
create table if not exists curriculum_lessons (
  id text primary key,
  year_level smallint not null check (year_level between 4 and 7),
  week smallint not null check (week >= 1),
  day text not null,
  session smallint not null default 1 check (session in (1, 2)),
  subject text not null check (subject in ('english', 'maths', 'stem')),
  status text not null default 'ready' check (status in ('ready', 'coming-soon')),
  published boolean not null default true,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create unique index if not exists curriculum_lessons_slot_idx
  on curriculum_lessons (year_level, week, day, session);

create index if not exists curriculum_lessons_year_week_idx
  on curriculum_lessons (year_level, week);

-- 4. Track year_level on lesson_history so student progress survives promotion (Year 4 -> 5 -> 6 -> 7)
alter table lesson_history add column if not exists year_level smallint not null default 7;

-- 5. Lock down curriculum tables with Row-Level Security (default deny for anon/public).
-- Server routes using SUPABASE_SERVICE_ROLE_KEY bypass RLS after enforcing student/parent checks.
alter table curriculum_weeks enable row level security;
alter table curriculum_lessons enable row level security;

-- Crab Pulsar Tutor — Supabase schema
--
-- Run this once in the Supabase SQL Editor for your project. The app works fine without
-- Supabase configured at all (it falls back to the browser's localStorage) — this is an
-- optional cloud mirror of the same progress data, mainly so Mom & Dad (or Steve, on another
-- device) can see history beyond the device he studies on.
--
-- This is a single-student, PIN-gated family app, not a multi-tenant product, so these tables
-- use a fixed `student_id` ('steve') rather than Supabase Auth users, and RLS is left disabled
-- below for simplicity. If you ever expose this project's anon key more broadly than "my own
-- family's app", uncomment the RLS block at the bottom to lock writes down.

create extension if not exists pgcrypto;

-- One row per student. Updated (upserted) after every parent sign-off.
-- `role` is schema-complete for a future multi-user setup, but this app's actual access control
-- is the PARENT_PIN env var (see /api/verify-pin) rather than a Supabase-authenticated role.
create table if not exists profiles (
  id text primary key,
  xp integer not null default 0,
  streak integer not null default 0,
  badges text[] not null default '{}',
  role text not null default 'student' check (role in ('student', 'parent')),
  updated_at timestamptz not null default now()
);

alter table profiles add column if not exists role text not null default 'student';

-- One row per completed, parent-signed-off lesson.
create table if not exists lesson_history (
  id uuid primary key default gen_random_uuid(),
  student_id text not null references profiles (id),
  lesson_id text not null,
  lesson_date date not null,
  subject text not null,
  topic text not null,
  quiz_correct integer,
  quiz_total integer,
  flashcards_reviewed integer not null default 0,
  duration_minutes integer not null default 0,
  -- Telemetry for the parent analytics dashboard (see /api/parent/analytics) — all nullable
  -- since older rows (written before these columns existed) won't have them.
  is_on_schedule boolean,
  video_watch_pct integer,
  visual_model_opened boolean,
  parent_signed_off boolean not null default true,
  -- Weekly Archive review data (see /api/lesson-chat-history and LessonReviewModal) — Steve's
  -- submitted free-text practice answers and a PNG snapshot of his Scratchpad, both optional.
  answers jsonb,
  scratchpad_png text,
  signed_off_at timestamptz not null default now()
);

alter table lesson_history add column if not exists is_on_schedule boolean;
alter table lesson_history add column if not exists video_watch_pct integer;
alter table lesson_history add column if not exists visual_model_opened boolean;
alter table lesson_history add column if not exists parent_signed_off boolean not null default true;
alter table lesson_history add column if not exists answers jsonb;
alter table lesson_history add column if not exists scratchpad_png text;

create index if not exists lesson_history_student_id_idx on lesson_history (student_id, signed_off_at desc);

-- AI memory ledger: short natural-language notes + structured weak topics, written after each
-- session, so a server-side Gemini call (or a future feature) can pull the latest row instead of
-- relying solely on whatever is in the client's localStorage.
create table if not exists student_memory (
  id uuid primary key default gen_random_uuid(),
  student_id text not null references profiles (id),
  summary text not null,
  weak_topics text[] not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists student_memory_student_id_idx on student_memory (student_id, created_at desc);

-- One row per chat turn (both Steve's question and the tutor's reply) from the Socratic
-- TutorChat widget. `session_id` groups the turns of one open-panel conversation together;
-- the client generates a fresh one each time the chat panel is opened.
create table if not exists chat_messages (
  id uuid primary key default gen_random_uuid(),
  student_id text not null references profiles (id),
  session_id uuid not null,
  lesson_id text,
  stage text,
  role text not null check (role in ('user', 'model')),
  content text not null,
  created_at timestamptz not null default now()
);

create index if not exists chat_messages_session_id_idx on chat_messages (session_id, created_at);

-- One row per AI-generated Weekly Report Card (see POST /api/weekly-summary and
-- src/components/WeeklyReportCard.tsx) — Pulsar Badge, strengths, and focus area for that week.
create table if not exists weekly_evaluations (
  id uuid primary key default gen_random_uuid(),
  student_id text not null references profiles (id),
  week_number integer not null,
  week_start_date date not null,
  badge text not null,
  strengths text not null,
  focus_area text not null,
  total_xp integer not null default 0,
  completed_count integer not null default 0,
  total_count integer not null default 0,
  created_at timestamptz not null default now()
);

create unique index if not exists weekly_evaluations_student_week_idx on weekly_evaluations (student_id, week_number);

-- One row per student — parent-configured settings from the Parent Dashboard's Admin Controls
-- tab (see src/lib/parentSettings.ts). `ai_custom_guidance` is only ever read server-side (by
-- /api/tutor-chat), never exposed to Steve's own browser via GET /api/parent/settings.
create table if not exists parent_settings (
  student_id text primary key references profiles (id),
  lesson_lock_override boolean not null default false,
  video_watch_threshold integer not null default 80,
  ai_custom_guidance text not null default '',
  updated_at timestamptz not null default now()
);

-- Seed the one student row this app expects (safe to re-run).
insert into profiles (id) values ('steve')
on conflict (id) do nothing;

-- --- Optional: lock the tables down with RLS -------------------------------------------------
-- alter table profiles enable row level security;
-- alter table lesson_history enable row level security;
-- alter table student_memory enable row level security;
-- alter table chat_messages enable row level security;
-- alter table weekly_evaluations enable row level security;
-- alter table parent_settings enable row level security;
--
-- create policy "anon can read/write profiles" on profiles
--   for all using (true) with check (true);
-- create policy "anon can read/write lesson_history" on lesson_history
--   for all using (true) with check (true);
-- create policy "anon can read/write student_memory" on student_memory
--   for all using (true) with check (true);
-- create policy "anon can read/write chat_messages" on chat_messages
--   for all using (true) with check (true);
-- create policy "anon can read/write weekly_evaluations" on weekly_evaluations
--   for all using (true) with check (true);
-- create policy "anon can read/write parent_settings" on parent_settings
--   for all using (true) with check (true);

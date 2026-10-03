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
create table if not exists profiles (
  id text primary key,
  xp integer not null default 0,
  streak integer not null default 0,
  badges text[] not null default '{}',
  updated_at timestamptz not null default now()
);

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
  signed_off_at timestamptz not null default now()
);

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

-- Seed the one student row this app expects (safe to re-run).
insert into profiles (id) values ('steve')
on conflict (id) do nothing;

-- --- Optional: lock the tables down with RLS -------------------------------------------------
-- alter table profiles enable row level security;
-- alter table lesson_history enable row level security;
-- alter table student_memory enable row level security;
-- alter table chat_messages enable row level security;
--
-- create policy "anon can read/write profiles" on profiles
--   for all using (true) with check (true);
-- create policy "anon can read/write lesson_history" on lesson_history
--   for all using (true) with check (true);
-- create policy "anon can read/write student_memory" on student_memory
--   for all using (true) with check (true);
-- create policy "anon can read/write chat_messages" on chat_messages
--   for all using (true) with check (true);

-- One-off patch: the live lesson_history table predates several columns that
-- schema.sql's `create table if not exists` assumes exist, so its own
-- `alter table add column if not exists` lines never added them. This fills
-- the gap. Safe to run multiple times; safe on the current empty table.

alter table lesson_history add column if not exists lesson_id text;
alter table lesson_history add column if not exists quiz_correct integer;
alter table lesson_history add column if not exists quiz_total integer;
alter table lesson_history add column if not exists flashcards_reviewed integer not null default 0;
alter table lesson_history add column if not exists duration_minutes integer not null default 0;
alter table lesson_history add column if not exists signed_off_at timestamptz not null default now();
alter table lesson_history add column if not exists answers jsonb;
alter table lesson_history add column if not exists scratchpad_png text;

create index if not exists lesson_history_student_id_idx on lesson_history (student_id, signed_off_at desc);

-- The live table also has RLS enabled with no policies, silently blocking every insert/update
-- (including the student's own normal "Finish Session" sync, not just the parent override added
-- here) — schema.sql's documented design is RLS left off for this single-family, PIN-gated app
-- (see its header comment and the commented-out "Optional: lock down with RLS" block at the end).
alter table lesson_history disable row level security;

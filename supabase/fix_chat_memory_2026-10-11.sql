-- One-off patch, same root cause as fix_lesson_history_2026-10-11.sql: these two tables also
-- predate schema.sql's current shape and were never migrated, so every chat-log write and
-- pedagogical-memory write has been silently failing (the Parent Dashboard's "Socratic AI Chat
-- Audit" showing nothing is this bug). Safe to run multiple times; safe on these currently-empty
-- tables.

-- chat_messages: schema.sql's `create table if not exists` has no fallback `alter` lines for
-- this table (unlike student_memory below), so these were simply never added.
alter table chat_messages add column if not exists student_id text references profiles (id);
alter table chat_messages add column if not exists lesson_id text;
alter table chat_messages add column if not exists stage text;
alter table chat_messages add column if not exists role text check (role in ('user', 'model'));

-- student_memory: schema.sql already has these as fallback `alter` lines (so they'd self-heal if
-- schema.sql were ever re-run against this database) — the live table just never got them.
alter table student_memory add column if not exists summary text;
alter table student_memory add column if not exists weak_topics text[] not null default '{}';
alter table student_memory add column if not exists concept text;
alter table student_memory add column if not exists status text check (status in ('mastered', 'needs_practice', 'review_pending'));
alter table student_memory add column if not exists notes text;
alter table student_memory add column if not exists created_at timestamptz not null default now();
alter table student_memory add column if not exists last_updated timestamptz default now();

-- upsertStudentMemory (src/lib/studentMemory.ts) relies on this constraint for its
-- onConflict: "student_id,concept" upsert — schema.sql only declares it in the initial
-- `create table`, which this already-existing table skipped.
do $$
begin
  alter table student_memory add constraint student_memory_student_concept_key unique (student_id, concept);
exception
  when duplicate_object then null;
end $$;

create index if not exists chat_messages_session_id_idx on chat_messages (session_id, created_at);
create index if not exists student_memory_student_id_idx on student_memory (student_id, created_at desc);
create index if not exists student_memory_student_concept_idx on student_memory (student_id, last_updated desc);

-- Same RLS gap as lesson_history: enabled with no policies, silently blocking every write.
alter table chat_messages disable row level security;
alter table student_memory disable row level security;

-- Both tables also carry a NOT NULL legacy column schema.sql has never heard of (from whatever
-- shape these tables were originally created with) — nothing in this app's code populates
-- `sender` or `concept_tag`, so every insert/upsert was failing on them. Dropping the NOT NULL
-- requirement (not the column — unknown old data, if any ever existed, is left alone) is the
-- least invasive fix: the columns go unused, exactly as they already were.
alter table chat_messages alter column sender drop not null;
alter table student_memory alter column concept_tag drop not null;

-- Another legacy remnant: `session_id` carries a foreign key to some other table from the old
-- shape. This app's `session_id` is a value the client generates fresh each time the chat panel
-- opens (src/lib/chatSync.ts) — it was never meant to reference a row anywhere, so every real
-- insert was failing this constraint.
alter table chat_messages drop constraint if exists chat_messages_session_id_fkey;

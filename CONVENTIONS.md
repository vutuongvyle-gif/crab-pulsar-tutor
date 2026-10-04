# Crab Pulsar Tutor — Memory & Architecture Spec

## 1. Stack & AI Core
- Next.js (App Router), TypeScript, Tailwind CSS, Supabase (PostgreSQL), Zustand.
- Socratic Dialogue Engine: Gemini (`gemini-flash-latest`, via `@google/genai`) through `/api/tutor-chat`.
  Note: the id `gemini-1.5-flash` has been retired by the Gemini API — `gemini-flash-latest` is the
  maintained alias for "the current flash model" (see `src/lib/gemini.ts`'s `MODEL` constant).
- Weekly Progress Synthesis: same Gemini model, `thinkingConfig: { thinkingBudget: 0 }`, via
  `/api/weekly-summary` → `generateWeeklyReportCard()` in `src/lib/gemini.ts`.
  `thinkingBudget: 0` is required on every short, fixed-format Gemini call — without it the
  model's extended-thinking budget silently eats the whole output token allowance.
- Math Engine: KaTeX (`react-katex`) via `src/components/MathText.tsx`.
- Curriculum: NZ Year 7 (Level 3-4) & Vietnam SGK Grade 6.

## 2. Database Rules (Supabase)
- Profiles use text ID (`steve`), NOT UUID.
- Required columns on `profiles`: `id`, `name`, `student_name`, `passcode`, `avatar`, `archived`
  (boolean), `grade_level`. (Note: the live Supabase project has at times drifted from
  `supabase/schema.sql` — e.g. a `current_streak` vs `streak` rename, RLS enabled by default on
  dashboard-created tables. Verify the live schema directly via the REST API before assuming
  app code is wrong.)
- Soft-delete only (`archived = true`). Do not hard-delete student records — `lesson_history` and
  other tables reference `profiles.id` by foreign key.

## 3. Curriculum Mapping
- Lesson + practice content is seeded directly in `src/data/curriculum.ts` (`LESSONS`, `MODULES`,
  `WEEK_META`) — there is no separate `curriculum_exercises.ts` file.
- Practice is a discriminated union on `practice.kind` (`src/types/curriculum.ts`):
  - `kind: "textbook"` (NZ/"startup maths" textbook-referenced practice) —
    `{ textbookName, pageNumber, exerciseNumber, description, items: TextAnswerItem[] }`.
  - `kind: "worksheet"` (Vietnam SGK-style printable practice) —
    `{ worksheet: { title, topicLabel, instructions, problems: WorksheetProblem[] } }`.
- Printable sheets (`PrintableWorksheet.tsx` / `WorksheetA4.tsx`) use `@media print` (see
  `src/app/globals.css`) with KaTeX for math rendering, and `print:hidden` / `hidden print:block`
  to separate the on-screen interactive preview from the actual print target.

See `CONVENTIONS.md`'s companion file `SPECIFICATION.md` for the full product spec, and ask before
assuming a curriculum mapping (e.g. "module → week") that isn't backed by real seeded data yet —
only Week 1 and one of the six Maths modules have written lessons so far.

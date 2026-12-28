# Private Multi-Year Curriculum Setup (Years 4, 5, 6, 7)

This guide explains how to keep the **Crab Pulsar Tutor** app repository public for your portfolio while keeping your **Years 4–7 curriculum private** in Supabase and a separate private GitHub repository.

## 1. Run the Supabase Migration

Open your Supabase project's **SQL Editor** and run:
- `supabase/add_multi_year_curriculum_2026-12-27.sql`

This creates:
- `curriculum_weeks` and `curriculum_lessons` with **Row-Level Security (RLS) enabled** (default deny for the public `anon` key).
- `year_level`, `parent_email`, and `auth_user_id` columns on `profiles`, plus `year_level` on `lesson_history`.

## 2. Configure Server-Only Environment Variables

In Vercel (or `.env.local` locally — never commit `.env*`):
- `NEXT_PUBLIC_SUPABASE_URL` — your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — your Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY` — **server-only** key used by `/api/curriculum` and `scripts/sync-curriculum-to-supabase.ts` (never prefix with `NEXT_PUBLIC_`)

## 3. Publish Curriculum from a Private Repo

Create a **Private** GitHub repository (e.g. `crab-pulsar-curriculum`) with one folder per year:

```text
crab-pulsar-curriculum/
  content/
    y4/
      weeks.json
      week1.json
    y5/
      weeks.json
      week1.json
    y6/
      weeks.json
      week1.json
    y7/
      weeks.json
      week1.json
```

Validate before publishing (`--dry-run`):
```bash
npm run sync:curriculum -- --source local-y7 --dry-run
```

Publish Year 7 (or a private Year 4 folder) to Supabase:
```bash
npm run sync:curriculum -- --source local-y7
npm run sync:curriculum -- --dir ../crab-pulsar-curriculum/content/y4 --year 4
```

## 4. How Access Control Works

- **Students** register via `POST /api/students/register` (choosing `Year 4`, `Year 5`, `Year 6`, or `Year 7` + a 4-digit passcode) and fetch lessons via `GET /api/curriculum?studentId=...`.
- The server looks up the student's enrolled `year_level` from `profiles`, fetches only published lessons for that year, and strips `teacherNote`, `virtualLab.missions[].expected`, `teacherResources`, and worksheet `answer`/`answerVi` before returning JSON.
- **Parents / Teachers** pass `role=parent` with a valid `x-parent-pin` header to inspect any year level with full answer keys.

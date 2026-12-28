import { LESSONS, WEEK_META } from "@/data/curriculum";
import { getSupabaseAdminClient } from "@/lib/supabaseAdmin";
import { DAY_ORDER } from "@/lib/weeks";
import type { Lesson, WeekMeta } from "@/types/curriculum";

export const SUPPORTED_YEAR_LEVELS = [4, 5, 6, 7] as const;
export type YearLevel = (typeof SUPPORTED_YEAR_LEVELS)[number];

/**
 * Normalises a student's grade label (e.g. "Year 4", "year 6", "Lớp 5", "7") into a supported
 * NZ year level (4 | 5 | 6 | 7). Vietnam grade mapping: Lớp 3 -> Year 4, Lớp 4 -> Year 5,
 * Lớp 5 -> Year 6, Lớp 6 -> Year 7. Defaults to 7 for legacy rows.
 */
export function parseYearLevel(gradeLevel?: string | number | null): YearLevel {
  if (typeof gradeLevel === "number") {
    if (gradeLevel === 4 || gradeLevel === 5 || gradeLevel === 6 || gradeLevel === 7) return gradeLevel;
    return 7;
  }
  const raw = (gradeLevel ?? "").trim().toLowerCase();
  const vnMatch = raw.match(/lớp\s*([3-6])/);
  if (vnMatch) {
    const mapped = Number(vnMatch[1]) + 1;
    if (mapped === 4 || mapped === 5 || mapped === 6 || mapped === 7) return mapped;
  }
  const numMatch = raw.match(/\b([4-7])\b/);
  if (numMatch) {
    const n = Number(numMatch[1]);
    if (n === 4 || n === 5 || n === 6 || n === 7) return n;
  }
  return 7;
}

export function formatGradeLevel(yearLevel: YearLevel): string {
  return `Year ${yearLevel}`;
}

/**
 * Removes teacher-only answer keys and diagnostic notes from a Lesson before returning it to a
 * student browser (enforces CLAUDE.md section 10 at the API boundary).
 */
export function stripTeacherSecrets(lesson: Lesson): Lesson {
  const clone: Lesson = structuredClone(lesson);

  // Strip teacherNote on concept checks
  if (clone.conceptCheck?.multipleChoice) {
    for (const mc of clone.conceptCheck.multipleChoice) {
      delete mc.teacherNote;
    }
  }
  if (clone.conceptCheck?.openChecks) {
    for (const oc of clone.conceptCheck.openChecks) {
      delete oc.teacherNote;
    }
  }

  // Strip teacher-only expected outcomes from virtualLab missions
  if (clone.virtualLab?.missions) {
    clone.virtualLab.missions = clone.virtualLab.missions.map((m) => ({
      id: m.id,
      task: m.task,
      ...(m.taskVi ? { taskVi: m.taskVi } : {}),
      expected: "",
    }));
  }

  // Strip teacher answer keys from printable A4 Vietnam worksheets
  if (clone.practice?.kind === "textbook" && clone.practice.printableWorksheet?.problems) {
    for (const p of clone.practice.printableWorksheet.problems) {
      delete p.answer;
      delete p.answerVi;
    }
  }

  // Strip teacherResources notes/links from student API responses
  delete clone.teacherResources;

  return clone;
}

export interface YearCurriculumResult {
  yearLevel: YearLevel;
  source: "supabase" | "local-fallback" | "empty";
  weeks: WeekMeta[];
  lessons: Lesson[];
}

function sortLessons(lessons: Lesson[]): Lesson[] {
  return [...lessons].sort(
    (a, b) =>
      a.week - b.week ||
      DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day) ||
      (a.session ?? 1) - (b.session ?? 1)
  );
}

/**
 * Loads curriculum for a specific year level (4, 5, 6, or 7).
 *
 * Priority:
 * 1. Private Supabase tables (`curriculum_weeks`, `curriculum_lessons`) via service-role client.
 * 2. Local bundled Year 7 fallback (`WEEK_META` / `LESSONS`) when Supabase is not configured or
 *    Year 7 has not been synced yet — keeps local dev and tests working offline.
 * 3. Honest empty catalog for Years 4–6 if not yet published to Supabase.
 */
export async function getCurriculumForYear(
  yearLevel: YearLevel,
  options: { role?: "student" | "parent"; includeUnpublished?: boolean } = {}
): Promise<YearCurriculumResult> {
  const role = options.role ?? "student";
  const admin = getSupabaseAdminClient();

  if (admin) {
    let weeksQuery = admin
      .from("curriculum_weeks")
      .select("week, title, title_vi, theme, theme_vi")
      .eq("year_level", yearLevel)
      .order("week", { ascending: true });
    let lessonsQuery = admin
      .from("curriculum_lessons")
      .select("payload")
      .eq("year_level", yearLevel);

    if (!options.includeUnpublished) {
      weeksQuery = weeksQuery.eq("published", true);
      lessonsQuery = lessonsQuery.eq("published", true);
    }

    const [weeksRes, lessonsRes] = await Promise.all([weeksQuery, lessonsQuery]);

    if (!weeksRes.error && !lessonsRes.error && (lessonsRes.data?.length ?? 0) > 0) {
      const weeks: WeekMeta[] = (weeksRes.data ?? []).map((row) => ({
        week: row.week,
        title: row.title,
        ...(row.title_vi ? { titleVi: row.title_vi } : {}),
        theme: row.theme,
        ...(row.theme_vi ? { themeVi: row.theme_vi } : {}),
      }));
      const rawLessons = (lessonsRes.data ?? []).map((r) => r.payload as Lesson);
      const sorted = sortLessons(rawLessons);
      const lessons = role === "parent" ? sorted : sorted.map(stripTeacherSecrets);
      return { yearLevel, source: "supabase", weeks, lessons };
    }
  }

  // Offline / local dev fallback for Year 7 only (never serve Year 7 lessons to Year 4/5/6).
  if (yearLevel === 7) {
    const sorted = sortLessons(LESSONS);
    const lessons = role === "parent" ? sorted : sorted.map(stripTeacherSecrets);
    return { yearLevel: 7, source: "local-fallback", weeks: WEEK_META, lessons };
  }

  return { yearLevel, source: "empty", weeks: [], lessons: [] };
}

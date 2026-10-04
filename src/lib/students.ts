import { getSupabaseClient, STUDENT_ID } from "./supabaseClient";
import type { StudentProfile } from "@/types/student";

/**
 * The single-student fallback this app has always had, used whenever Supabase isn't configured
 * (no cloud student directory exists in that mode — see getAllStudents). `xp`/`streak` here are
 * placeholders; the caller (ProfileSwitcher) overwrites them with this device's real local numbers
 * for the id "steve" before rendering.
 */
export const DEFAULT_STUDENT: StudentProfile = {
  id: STUDENT_ID,
  name: "Steve",
  gradeLevel: "Year 7",
  avatar: "🧑‍🚀",
  xp: 0,
  streak: 0,
};

interface ProfileRow {
  id: string;
  name: string | null;
  grade_level: string | null;
  avatar: string | null;
  xp: number;
  streak: number;
}

function toStudentProfile(row: ProfileRow): StudentProfile {
  return {
    id: row.id,
    name: row.name ?? row.id,
    gradeLevel: row.grade_level ?? "Year 7",
    avatar: row.avatar ?? "🧑‍🎓",
    xp: row.xp ?? 0,
    streak: row.streak ?? 0,
  };
}

export interface GetAllStudentsResult {
  supabaseConfigured: boolean;
  students: StudentProfile[];
}

/**
 * All active (non-archived) student profiles (`profiles` where `role = 'student'`) for the
 * Profile Switcher and Parent Dashboard. Best-effort: never throws. Without Supabase configured —
 * or on any query error — there's no cloud directory, so this falls back to the single built-in
 * default student.
 */
export async function getAllStudents(): Promise<GetAllStudentsResult> {
  const supabase = getSupabaseClient();
  if (!supabase) return { supabaseConfigured: false, students: [DEFAULT_STUDENT] };

  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, name, grade_level, avatar, xp, streak")
      .eq("role", "student")
      .eq("archived", false)
      .order("name", { ascending: true });
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) return { supabaseConfigured: true, students: [] };
    return { supabaseConfigured: true, students: (data as ProfileRow[]).map(toStudentProfile) };
  } catch {
    return { supabaseConfigured: false, students: [DEFAULT_STUDENT] };
  }
}

function slugify(name: string): string {
  const base = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || "student";
}

export interface CreateStudentInput {
  name: string;
  gradeLevel: string;
  avatar: string;
}

export interface CreateStudentResult {
  success: boolean;
  error?: string;
  student?: StudentProfile;
}

/** Creates a new student profile with a human-readable, collision-safe slug id (e.g. "mia", "mia-2"). */
export async function createStudent(input: CreateStudentInput): Promise<CreateStudentResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { success: false, error: "Supabase isn't configured — student profiles need a cloud directory to persist." };
  }

  const base = slugify(input.name);
  let id = base;
  try {
    for (let suffix = 2; suffix <= 50; suffix++) {
      const { data, error } = await supabase.from("profiles").select("id").eq("id", id).maybeSingle();
      if (error) throw new Error(error.message);
      if (!data) break;
      id = `${base}-${suffix}`;
    }

    const { error: insertError } = await supabase.from("profiles").insert({
      id,
      name: input.name.trim(),
      grade_level: input.gradeLevel.trim() || "Year 7",
      avatar: input.avatar || "🧑‍🎓",
      role: "student",
      xp: 0,
      streak: 0,
      badges: [],
      // Explicit rather than relying on the column default — this app has repeatedly found live
      // Supabase schemas drifted from supabase/schema.sql, so being explicit here is cheap insurance.
      archived: false,
    });
    if (insertError) throw new Error(insertError.message);

    return { success: true, student: { id, name: input.name.trim(), gradeLevel: input.gradeLevel.trim() || "Year 7", avatar: input.avatar || "🧑‍🎓", xp: 0, streak: 0 } };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : "Unknown error creating student." };
  }
}

export interface ArchiveStudentResult {
  success: boolean;
  error?: string;
  /** True when `error` is a rejected business rule (e.g. "last student"), not a Supabase failure. */
  rejected?: boolean;
}

/**
 * Soft-deletes a student profile (`profiles.archived = true`) rather than hard-deleting the row —
 * lesson_history/chat_messages/weekly_evaluations/parent_settings all reference `profiles.id`, so a
 * real delete would either cascade-destroy that student's whole history or fail on the foreign
 * key. Archived profiles simply stop appearing in getAllStudents(). Refuses to archive the last
 * remaining active student, so the app is never left with zero selectable profiles.
 */
export async function archiveStudent(studentId: string): Promise<ArchiveStudentResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { success: false, error: "Supabase isn't configured — student profiles need a cloud directory." };
  }

  try {
    const { students } = await getAllStudents();
    if (students.length <= 1) {
      return { success: false, rejected: true, error: "Can't remove the last remaining student profile." };
    }

    const { error } = await supabase.from("profiles").update({ archived: true }).eq("id", studentId);
    if (error) throw new Error(error.message);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : "Unknown error removing student." };
  }
}

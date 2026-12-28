import { getSupabaseClient, STUDENT_ID } from "./supabaseClient";
import { getSupabaseAdminClient } from "./supabaseAdmin";
import { verifyPassword } from "./passwordHash";
import type { StudentProfile } from "@/types/student";

/**
 * The single-student fallback this app has always had, used whenever Supabase isn't configured
 * (no cloud student directory exists in that mode — see getAllStudents). `xp`/`streak` here are
 * placeholders; the caller (the landing page's Student Access card) overwrites them with this
 * device's real local numbers for the id "steve" before rendering.
 */
export const DEFAULT_STUDENT: StudentProfile = {
  id: STUDENT_ID,
  name: "Steve",
  gradeLevel: "Year 7",
  avatar: "🧑‍🚀",
  xp: 0,
  streak: 0,
};

/** Every student's passcode until a parent changes it — see supabase/schema.sql's `profiles.passcode`. */
export const DEFAULT_STUDENT_PASSCODE = "1234";

interface ProfileRow {
  id: string;
  name: string | null;
  grade_level: string | null;
  avatar: string | null;
  xp: number;
  streak: number;
  passcode?: string | null;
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
  /** 4-digit login passcode for the Student Access portal. Defaults to DEFAULT_STUDENT_PASSCODE. */
  passcode?: string;
}

/** Exactly 4 digits — enforced both on create and on a parent-initiated reset. */
export function isValidPasscode(passcode: string | undefined | null): passcode is string {
  return typeof passcode === "string" && /^\d{4}$/.test(passcode);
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
      passcode: isValidPasscode(input.passcode) ? input.passcode : DEFAULT_STUDENT_PASSCODE,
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

export interface VerifyStudentPasscodeResult {
  success: boolean;
  error?: string;
  student?: StudentProfile;
}

/**
 * Checks a 4-digit passcode against a student profile for the landing page's Student Access
 * login (see /api/student/verify-pin) — the student-facing counterpart to PARENT_PIN. Without
 * Supabase there's no per-student passcode store, so the single built-in default student accepts
 * DEFAULT_STUDENT_PASSCODE, same as every other offline-mode fallback in this file.
 */
export async function verifyStudentPasscode(studentId: string, passcode: string): Promise<VerifyStudentPasscodeResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    if (studentId === DEFAULT_STUDENT.id && passcode === DEFAULT_STUDENT_PASSCODE) {
      return { success: true, student: DEFAULT_STUDENT };
    }
    return { success: false, error: "Incorrect passcode. Please try again." };
  }

  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, name, grade_level, avatar, xp, streak, passcode")
      .eq("id", studentId)
      .eq("role", "student")
      .eq("archived", false)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) return { success: false, error: "Student profile not found." };

    const row = data as ProfileRow;
    // Schema-drift safety net: an existing row written before the `passcode` column was added
    // reads back null here, not missing — so it still falls back to the documented default.
    const storedPasscode = row.passcode ?? DEFAULT_STUDENT_PASSCODE;
    if (!verifyPassword(passcode, storedPasscode)) {
      return { success: false, error: "Incorrect password. Please try again." };
    }
    return { success: true, student: toStudentProfile(row) };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : "Unknown error verifying passcode." };
  }
}

/**
 * Verifies a student's username (or profile id / display name) + password against `profiles`.
 * Supports both scrypt-hashed passwords (new registrations) and legacy 4-digit passcodes
 * (existing profiles like Steve / 1234).
 */
export async function verifyStudentCredentials(
  identifier: string,
  password: string
): Promise<VerifyStudentPasscodeResult> {
  const cleanId = identifier.trim().toLowerCase();
  if (!cleanId || !password) {
    return { success: false, error: "Please enter both username and password." };
  }

  const supabase = getSupabaseAdminClient() ?? getSupabaseClient();
  if (!supabase) {
    const matchesDefault =
      cleanId === DEFAULT_STUDENT.id.toLowerCase() ||
      cleanId === DEFAULT_STUDENT.name.toLowerCase();
    if (matchesDefault && verifyPassword(password, DEFAULT_STUDENT_PASSCODE)) {
      return { success: true, student: DEFAULT_STUDENT };
    }
    return { success: false, error: "Incorrect username or password." };
  }

  try {
    // Query active students and match case-insensitively on username, id, or name.
    // Try selecting `username` first; fall back cleanly if the column hasn't been migrated yet.
    let rows: (ProfileRow & { username?: string | null })[] = [];
    const primary = await supabase
      .from("profiles")
      .select("id, username, name, grade_level, avatar, xp, streak, passcode")
      .eq("role", "student")
      .eq("archived", false);

    if (primary.error && /username/i.test(primary.error.message)) {
      const fallback = await supabase
        .from("profiles")
        .select("id, name, grade_level, avatar, xp, streak, passcode")
        .eq("role", "student")
        .eq("archived", false);
      if (fallback.error) throw new Error(fallback.error.message);
      rows = (fallback.data ?? []) as ProfileRow[];
    } else if (primary.error) {
      throw new Error(primary.error.message);
    } else {
      rows = (primary.data ?? []) as (ProfileRow & { username?: string | null })[];
    }

    const match = rows.find(
      (r) =>
        r.id.toLowerCase() === cleanId ||
        (r.username && r.username.toLowerCase() === cleanId) ||
        (r.name && r.name.trim().toLowerCase() === cleanId)
    );

    if (!match) {
      return { success: false, error: "Incorrect username or password." };
    }

    const stored = match.passcode ?? DEFAULT_STUDENT_PASSCODE;
    if (!verifyPassword(password, stored)) {
      return { success: false, error: "Incorrect username or password." };
    }

    return { success: true, student: toStudentProfile(match) };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : "Unknown error signing in." };
  }
}

export interface UpdateStudentPasscodeResult {
  success: boolean;
  error?: string;
}

/** Parent-initiated passcode reset (see Parent Dashboard's "Manage Students" tab). */
export async function updateStudentPasscode(studentId: string, passcode: string): Promise<UpdateStudentPasscodeResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { success: false, error: "Supabase isn't configured — student profiles need a cloud directory." };
  }
  if (!isValidPasscode(passcode)) {
    return { success: false, error: "Passcode must be exactly 4 digits." };
  }

  try {
    const { error } = await supabase.from("profiles").update({ passcode }).eq("id", studentId);
    if (error) throw new Error(error.message);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : "Unknown error updating passcode." };
  }
}

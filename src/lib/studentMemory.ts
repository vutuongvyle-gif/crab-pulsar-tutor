import { getSupabaseClient } from "./supabaseClient";

export type MemoryStatus = "mastered" | "needs_practice" | "review_pending";

export interface StudentMemoryRow {
  concept: string;
  status: MemoryStatus;
  notes: string | null;
}

export interface StudentMemoryContext {
  supabaseConfigured: boolean;
  rows: StudentMemoryRow[];
}

const EMPTY: StudentMemoryContext = { supabaseConfigured: false, rows: [] };

/**
 * Best-effort read of this student's persistent pedagogical memory (see supabase/schema.sql's
 * `student_memory` table). Never throws — an unconfigured or unreachable Supabase just means the
 * tutor starts with no prior knowledge-gap context, same as before this feature existed.
 */
export async function fetchStudentMemory(studentId: string): Promise<StudentMemoryContext> {
  const supabase = getSupabaseClient();
  if (!supabase) return EMPTY;

  try {
    const { data, error } = await supabase
      .from("student_memory")
      .select("concept, status, notes")
      .eq("student_id", studentId)
      .order("last_updated", { ascending: false })
      .limit(20);
    if (error) throw new Error(error.message);
    return { supabaseConfigured: true, rows: (data ?? []) as StudentMemoryRow[] };
  } catch {
    return { supabaseConfigured: true, rows: [] };
  }
}

/**
 * Best-effort upsert of one (student, concept) memory row. Uses the table's
 * `unique (student_id, concept)` constraint so repeated observations of the same misconception
 * update in place rather than piling up duplicate rows.
 */
export async function upsertStudentMemory(
  studentId: string,
  concept: string,
  status: MemoryStatus,
  notes?: string
): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) return;

  try {
    await supabase.from("student_memory").upsert(
      {
        student_id: studentId,
        concept,
        status,
        notes: notes ?? null,
        last_updated: new Date().toISOString(),
      },
      { onConflict: "student_id,concept" }
    );
  } catch {
    // Best-effort only — a failed memory write must never break the student's chat reply.
  }
}

/**
 * Cheap heuristic extraction of recurring misconceptions from a single student message, so the
 * tutor can persist them without a second Gemini round-trip. Deliberately narrow (BEDMAS bracket
 * ordering and negative-integer sign errors are the two the spec calls out) — anything broader
 * should be a future Gemini-based classifier, not a growing regex pile.
 */
export function detectMisconceptions(message: string): { concept: string; status: MemoryStatus; notes: string }[] {
  const lower = message.toLowerCase();
  const found: { concept: string; status: MemoryStatus; notes: string }[] = [];

  if (/\b(bedmas|bodmas|order of operations|brackets?|parenthes[ei]s)\b/.test(lower)) {
    found.push({
      concept: "BEDMAS bracket ordering",
      status: "needs_practice",
      notes: "Student asked about bracket/order-of-operations handling.",
    });
  }
  if (/\b(negative|minus|subtract(ing)? a negative|sign error|-\s*\d)\b/.test(lower)) {
    found.push({
      concept: "Negative integer arithmetic",
      status: "needs_practice",
      notes: "Student asked about negative-number sign handling.",
    });
  }
  return found;
}

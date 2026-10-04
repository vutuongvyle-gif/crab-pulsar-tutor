import { getSupabaseClient } from "./supabaseClient";

export interface WeeklyEvaluationPayload {
  studentId: string;
  week: number;
  weekStartISO: string;
  badge: string;
  strengths: string;
  focusArea: string;
  totalXP: number;
  completedCount: number;
  totalCount: number;
}

export interface WeeklySyncResult {
  synced: boolean;
  error?: string;
}

/**
 * Best-effort mirror of one week's AI Report Card into Supabase's `weekly_evaluations` table (see
 * supabase/schema.sql). Upserts on (student_id, week_number) so regenerating a week's card updates
 * the existing row instead of accumulating duplicates. Never throws: the app's source of truth for
 * the report card is still `useProgressStore` (localStorage) — see the Weekly Report Card offline
 * fallback — so a Supabase hiccup, or it simply not being configured, never blocks the feature.
 */
export async function saveWeeklyEvaluation(payload: WeeklyEvaluationPayload): Promise<WeeklySyncResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { synced: false, error: "Supabase is not configured — keeping the report card in local state only." };
  }

  try {
    const { error } = await supabase.from("weekly_evaluations").upsert(
      {
        student_id: payload.studentId,
        week_number: payload.week,
        week_start_date: payload.weekStartISO,
        badge: payload.badge,
        strengths: payload.strengths,
        focus_area: payload.focusArea,
        total_xp: payload.totalXP,
        completed_count: payload.completedCount,
        total_count: payload.totalCount,
      },
      { onConflict: "student_id,week_number" }
    );
    if (error) throw new Error(error.message);
    return { synced: true };
  } catch (err) {
    return { synced: false, error: err instanceof Error ? err.message : "Unknown Supabase weekly-evaluation sync error." };
  }
}

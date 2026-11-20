import { NextRequest, NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabaseClient";
import { isMissingColumnError } from "@/lib/supabaseSync";
import {
  LESSON_HISTORY_COLUMNS,
  LESSON_HISTORY_COLUMNS_LEGACY,
  rowToRehydratedAttempt,
  type LessonHistoryRow,
} from "@/lib/lessonHistoryRows";

/**
 * Called once per login (see src/lib/useActiveStudent.ts) to recover a student's completed-lesson
 * status on a different device/browser than the one they finished it on — localStorage
 * (src/store/progressStore.ts) is still this app's primary, same-device source of truth, so the
 * client only fills in whatever lessons it doesn't already have locally (see
 * progressStore's mergeRemoteAttempts). No PIN required: a student reading back their own
 * completion history is not a parent-only action.
 */
export async function GET(req: NextRequest) {
  const studentId = req.nextUrl.searchParams.get("studentId");
  if (!studentId) {
    return NextResponse.json({ success: false, error: "Missing studentId.", attempts: [] }, { status: 400 });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ success: true, attempts: [] });
  }

  try {
    const query = (columns: string) => supabase.from("lesson_history").select(columns).eq("student_id", studentId);
    let { data, error } = await query(LESSON_HISTORY_COLUMNS);
    if (error && isMissingColumnError(error.message, "simulator_engaged")) {
      ({ data, error } = await query(LESSON_HISTORY_COLUMNS_LEGACY));
    }
    if (error) throw new Error(error.message);

    const attempts = ((data ?? []) as unknown as LessonHistoryRow[]).map(rowToRehydratedAttempt);
    return NextResponse.json({ success: true, attempts });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error rehydrating progress.";
    return NextResponse.json({ success: false, error: message, attempts: [] }, { status: 502 });
  }
}

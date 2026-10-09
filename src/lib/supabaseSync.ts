import { getSupabaseClient } from "./supabaseClient";

export interface ProgressSyncPayload {
  studentId: string;
  lessonId: string;
  dateISO: string;
  subject: string;
  topic: string;
  quiz: { correct: number; total: number } | null;
  flashcardsReviewed: number;
  durationMinutes: number;
  videoWatchPercent?: number;
  visualModelOpened?: boolean;
  onSchedule?: boolean;
  answers?: Record<string, string>;
  scratchpadDataUrl?: string;
  /**
   * Whether a parent has confirmed this attempt via PIN. Defaults to `true` for the existing
   * sign-off flow (see /api/notify). `false` is used by /api/progress/complete, which mirrors a
   * lesson's completion to `lesson_history` the moment the student finishes it — before any
   * parent sign-off — so the Done status can be recovered on a different device/browser even if
   * sign-off never happens. Omitted when `false`: the `profiles` XP/streak/badges upsert and the
   * `student_memory` ledger entry, both of which represent parent-confirmed stats, not a raw
   * "did the student click Finish" signal.
   */
  parentSignedOff?: boolean;
  xp?: number;
  streak?: number;
  badges?: string[];
  performanceNotes?: string[];
  weakTopics?: string[];
}

export interface SyncResult {
  synced: boolean;
  error?: string;
}

/**
 * Best-effort mirror of this session's progress into Supabase (profiles / lesson_history /
 * student_memory — see supabase/schema.sql). Never throws: the app's source of truth is the
 * browser's localStorage (src/store/progressStore.ts), so a Supabase hiccup — or it simply not
 * being configured — should never block the parent sign-off flow.
 */
export async function syncProgressToSupabase(payload: ProgressSyncPayload): Promise<SyncResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { synced: false, error: "Supabase is not configured — skipping cloud sync." };
  }

  const parentSignedOff = payload.parentSignedOff ?? true;

  try {
    const lessonDate = payload.dateISO.slice(0, 10);
    const historyFields = {
      subject: payload.subject,
      topic: payload.topic,
      quiz_correct: payload.quiz?.correct ?? null,
      quiz_total: payload.quiz?.total ?? null,
      flashcards_reviewed: payload.flashcardsReviewed,
      duration_minutes: payload.durationMinutes,
      video_watch_pct: payload.videoWatchPercent ?? null,
      visual_model_opened: payload.visualModelOpened ?? null,
      is_on_schedule: payload.onSchedule ?? null,
      parent_signed_off: parentSignedOff,
      answers: payload.answers ?? null,
      scratchpad_png: payload.scratchpadDataUrl ?? null,
    };

    // Upsert by (student, lesson, day) instead of a blind insert: /api/progress/complete writes
    // the first (unsigned-off) row as soon as the student finishes, and the later /api/notify
    // sign-off updates that same row to parent_signed_off: true rather than creating a duplicate.
    const { data: existingRow, error: selectError } = await supabase
      .from("lesson_history")
      .select("id")
      .eq("student_id", payload.studentId)
      .eq("lesson_id", payload.lessonId)
      .eq("lesson_date", lessonDate)
      .maybeSingle();
    if (selectError) throw new Error(selectError.message);

    if (existingRow) {
      const { error: updateError } = await supabase
        .from("lesson_history")
        .update(historyFields)
        .eq("id", existingRow.id);
      if (updateError) throw new Error(updateError.message);
    } else {
      const { error: insertError } = await supabase.from("lesson_history").insert({
        student_id: payload.studentId,
        lesson_id: payload.lessonId,
        lesson_date: lessonDate,
        ...historyFields,
      });
      if (insertError) throw new Error(insertError.message);
    }

    // XP/streak/badges and the pedagogical memory ledger represent parent-confirmed stats — only
    // write them once sign-off has actually happened.
    if (parentSignedOff) {
      const { error: profileError } = await supabase.from("profiles").upsert({
        id: payload.studentId,
        xp: payload.xp ?? 0,
        streak: payload.streak ?? 0,
        badges: payload.badges ?? [],
        updated_at: new Date().toISOString(),
      });
      if (profileError) throw new Error(profileError.message);

      const performanceNotes = payload.performanceNotes ?? [];
      const weakTopics = payload.weakTopics ?? [];
      if (performanceNotes.length > 0 || weakTopics.length > 0) {
        const { error: memoryError } = await supabase.from("student_memory").insert({
          student_id: payload.studentId,
          summary: performanceNotes.join(" "),
          weak_topics: weakTopics,
        });
        if (memoryError) throw new Error(memoryError.message);
      }
    }

    return { synced: true };
  } catch (err) {
    return { synced: false, error: err instanceof Error ? err.message : "Unknown Supabase sync error." };
  }
}

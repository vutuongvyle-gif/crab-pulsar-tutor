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
  xp: number;
  streak: number;
  badges: string[];
  performanceNotes: string[];
  weakTopics: string[];
  videoWatchPercent?: number;
  visualModelOpened?: boolean;
  onSchedule?: boolean;
  answers?: Record<string, string>;
  scratchpadDataUrl?: string;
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

  try {
    const { error: profileError } = await supabase.from("profiles").upsert({
      id: payload.studentId,
      xp: payload.xp,
      streak: payload.streak,
      badges: payload.badges,
      updated_at: new Date().toISOString(),
    });
    if (profileError) throw new Error(profileError.message);

    const { error: historyError } = await supabase.from("lesson_history").insert({
      student_id: payload.studentId,
      lesson_id: payload.lessonId,
      lesson_date: payload.dateISO.slice(0, 10),
      subject: payload.subject,
      topic: payload.topic,
      quiz_correct: payload.quiz?.correct ?? null,
      quiz_total: payload.quiz?.total ?? null,
      flashcards_reviewed: payload.flashcardsReviewed,
      duration_minutes: payload.durationMinutes,
      video_watch_pct: payload.videoWatchPercent ?? null,
      visual_model_opened: payload.visualModelOpened ?? null,
      is_on_schedule: payload.onSchedule ?? null,
      // This insert only ever runs after a successful parent-PIN sign-off (see /api/notify).
      parent_signed_off: true,
      answers: payload.answers ?? null,
      scratchpad_png: payload.scratchpadDataUrl ?? null,
    });
    if (historyError) throw new Error(historyError.message);

    if (payload.performanceNotes.length > 0 || payload.weakTopics.length > 0) {
      const { error: memoryError } = await supabase.from("student_memory").insert({
        student_id: payload.studentId,
        summary: payload.performanceNotes.join(" "),
        weak_topics: payload.weakTopics,
      });
      if (memoryError) throw new Error(memoryError.message);
    }

    return { synced: true };
  } catch (err) {
    return { synced: false, error: err instanceof Error ? err.message : "Unknown Supabase sync error." };
  }
}

import { getSupabaseClient } from "./supabaseClient";

export interface ParentSettingsRow {
  lessonLockOverride: boolean;
  videoWatchThreshold: number;
  aiCustomGuidance: string;
}

export const DEFAULT_PARENT_SETTINGS: ParentSettingsRow = {
  lessonLockOverride: false,
  videoWatchThreshold: 80,
  aiCustomGuidance: "",
};

export interface GetParentSettingsResult {
  supabaseConfigured: boolean;
  settings: ParentSettingsRow;
}

/**
 * Reads the `parent_settings` row for one student (see supabase/schema.sql). This is the only
 * place `ai_custom_guidance` is ever read server-side for use in a Gemini system prompt — never
 * trust a client-sent value for it when Supabase IS configured, since that would let a student
 * (who controls their own browser) inject arbitrary instructions into their own tutor's system
 * prompt. Best-effort: never throws, falls back to defaults on any error.
 */
export async function getParentSettings(studentId: string): Promise<GetParentSettingsResult> {
  const supabase = getSupabaseClient();
  if (!supabase) return { supabaseConfigured: false, settings: DEFAULT_PARENT_SETTINGS };

  try {
    const { data, error } = await supabase
      .from("parent_settings")
      .select("lesson_lock_override, video_watch_threshold, ai_custom_guidance")
      .eq("student_id", studentId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) return { supabaseConfigured: true, settings: DEFAULT_PARENT_SETTINGS };

    return {
      supabaseConfigured: true,
      settings: {
        lessonLockOverride: data.lesson_lock_override ?? false,
        videoWatchThreshold: data.video_watch_threshold ?? 80,
        aiCustomGuidance: data.ai_custom_guidance ?? "",
      },
    };
  } catch {
    return { supabaseConfigured: true, settings: DEFAULT_PARENT_SETTINGS };
  }
}

export interface SaveParentSettingsResult {
  synced: boolean;
  error?: string;
}

/** Upserts the `parent_settings` row for one student. PIN validation is the caller's job. */
export async function saveParentSettings(studentId: string, settings: ParentSettingsRow): Promise<SaveParentSettingsResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { synced: false, error: "Supabase is not configured — settings are kept in local state only." };
  }

  try {
    const { error } = await supabase.from("parent_settings").upsert(
      {
        student_id: studentId,
        lesson_lock_override: settings.lessonLockOverride,
        video_watch_threshold: settings.videoWatchThreshold,
        ai_custom_guidance: settings.aiCustomGuidance,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "student_id" }
    );
    if (error) throw new Error(error.message);
    return { synced: true };
  } catch (err) {
    return { synced: false, error: err instanceof Error ? err.message : "Unknown Supabase settings sync error." };
  }
}

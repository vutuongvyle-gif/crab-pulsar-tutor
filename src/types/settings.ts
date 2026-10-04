export interface GetParentSettingsResponseBody {
  success: boolean;
  /** False means there's no cloud settings store — callers should fall back to local state. */
  supabaseConfigured: boolean;
  lessonLockOverride: boolean;
  videoWatchThreshold: number;
}

export interface SaveParentSettingsRequestBody {
  pin: string;
  studentId: string;
  lessonLockOverride: boolean;
  videoWatchThreshold: number;
  aiCustomGuidance: string;
}

/** Response for POST /api/parent/settings/full — the only place ai_custom_guidance is readable by a client. */
export interface FullParentSettingsResponseBody {
  success: boolean;
  error?: string;
  supabaseConfigured: boolean;
  lessonLockOverride: boolean;
  videoWatchThreshold: number;
  aiCustomGuidance: string;
}

export interface SaveParentSettingsResponseBody {
  success: boolean;
  error?: string;
  /** Best-effort — false just means Supabase isn't configured or the mirror write failed. */
  cloudSynced?: boolean;
}

export type ResetScope = "today" | "week" | "full";

export interface ResetRequestBody {
  pin: string;
  studentId: string;
  scope: ResetScope;
  /** Required when scope === "week". */
  week?: number;
  weekStartISO?: string;
  weekEndISO?: string;
}

export interface ResetResponseBody {
  success: boolean;
  error?: string;
  /** False means there was no cloud store to clear (Supabase not configured) — not a failure. */
  cloudSynced?: boolean;
}

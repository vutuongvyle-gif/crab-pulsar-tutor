import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * The original, built-in default student id — still used as the offline-fallback student when
 * Supabase isn't configured (see src/lib/students.ts's DEFAULT_STUDENT), and as the localStorage
 * migration bucket for pre-multi-student data (see src/store/progressStore.ts). Everywhere else,
 * "which student" is an explicit `studentId` parameter now, not this constant — this app supports
 * multiple students sharing one device.
 */
export const STUDENT_ID = "steve";

let cached: SupabaseClient | null | undefined;

/** Returns null (never throws) when Supabase isn't configured, so callers can degrade gracefully. */
export function getSupabaseClient(): SupabaseClient | null {
  if (cached !== undefined) return cached;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  cached = url && anonKey ? createClient(url, anonKey) : null;
  return cached;
}

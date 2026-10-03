import { createClient, type SupabaseClient } from "@supabase/supabase-js";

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

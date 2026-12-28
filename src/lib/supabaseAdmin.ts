import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cachedAdmin: SupabaseClient | null | undefined;

/**
 * Server-only Supabase client using SUPABASE_SERVICE_ROLE_KEY.
 *
 * Used strictly inside Next.js Route Handlers and CLI publish scripts to read/write private
 * curriculum tables (`curriculum_weeks`, `curriculum_lessons`) that have RLS enabled with
 * default-deny for `anon`. Never import this file from a `"use client"` component.
 *
 * Returns `null` when SUPABASE_SERVICE_ROLE_KEY is not configured so local dev and tests
 * degrade gracefully to local fallback data.
 */
export function getSupabaseAdminClient(): SupabaseClient | null {
  if (typeof window !== "undefined") {
    throw new Error("getSupabaseAdminClient() must only be called on the server.");
  }
  if (cachedAdmin !== undefined) return cachedAdmin;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  cachedAdmin =
    url && serviceKey
      ? createClient(url, serviceKey, {
          auth: { persistSession: false, autoRefreshToken: false },
        })
      : null;
  return cachedAdmin;
}

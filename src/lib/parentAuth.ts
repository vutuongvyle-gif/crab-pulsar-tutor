/**
 * Shared PIN check for every parent-gated API route (/api/notify, /api/verify-pin,
 * /api/parent/*). Single source of truth: the PARENT_PIN env var — there's no Supabase-stored
 * PIN, so a parent profile row is never a valid auth path (see supabase/schema.sql's note on
 * `profiles.role`).
 */
export function isValidParentPin(pin: string | undefined | null): boolean {
  const expectedPin = process.env.PARENT_PIN;
  return Boolean(expectedPin) && pin === expectedPin;
}

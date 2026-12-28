import crypto from "node:crypto";

const SCRYPT_PREFIX = "scrypt$";
const KEY_LEN = 32;

/**
 * Hashes a student password using Node's built-in scrypt with a random 16-byte salt.
 * Output format: `scrypt$<saltHex>$<derivedKeyHex>`.
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, KEY_LEN).toString("hex");
  return `${SCRYPT_PREFIX}${salt}$${derived}`;
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Verifies a plaintext password against either:
 *  - a hashed value (`scrypt$<salt>$<hash>`), OR
 *  - a legacy plaintext 4-digit passcode (e.g. "1234" from earlier rows in `profiles.passcode`).
 */
export function verifyPassword(password: string, stored: string): boolean {
  if (!password || !stored) return false;

  if (stored.startsWith(SCRYPT_PREFIX)) {
    const parts = stored.split("$");
    if (parts.length !== 3) return false;
    const [, salt, expectedHex] = parts;
    if (!salt || !expectedHex) return false;
    const derivedHex = crypto.scryptSync(password, salt, KEY_LEN).toString("hex");
    return safeEqual(derivedHex, expectedHex);
  }

  return safeEqual(password, stored);
}

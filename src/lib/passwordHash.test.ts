import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "./passwordHash";

describe("passwordHash", () => {
  it("hashes passwords with scrypt and verifies matching passwords", () => {
    const hashed = hashPassword("pulsar2026");
    expect(hashed.startsWith("scrypt$")).toBe(true);
    expect(hashed).not.toContain("pulsar2026");
    expect(verifyPassword("pulsar2026", hashed)).toBe(true);
    expect(verifyPassword("wrongpass", hashed)).toBe(false);
  });

  it("produces different salts for identical passwords", () => {
    const a = hashPassword("samePass1");
    const b = hashPassword("samePass1");
    expect(a).not.toBe(b);
    expect(verifyPassword("samePass1", a)).toBe(true);
    expect(verifyPassword("samePass1", b)).toBe(true);
  });

  it("remains backwards-compatible with legacy 4-digit plaintext passcodes", () => {
    expect(verifyPassword("1234", "1234")).toBe(true);
    expect(verifyPassword("9999", "1234")).toBe(false);
  });
});

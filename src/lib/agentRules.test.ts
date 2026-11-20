import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * CLAUDE.md (Claude Code) is the source of truth for the curriculum rules; AGENTS.md (Codex) holds
 * a copy made by `npm run sync:agents`. This fails if someone edits one and forgets the other.
 */
const root = process.cwd();
const read = (f: string) => readFileSync(join(root, f), "utf8");

describe("agent instruction files", () => {
  it("keeps the curriculum rules in AGENTS.md identical to CLAUDE.md", async () => {
    // @ts-expect-error plain .mjs helper with no type declarations
    const { extractRules, syncedAgents } = await import("../../scripts/sync-agent-rules.mjs");
    const agents = read("AGENTS.md");
    expect(syncedAgents(agents, extractRules(read("CLAUDE.md")))).toBe(agents);
  });

  it("keeps the Next.js agent block in AGENTS.md", () => {
    expect(read("AGENTS.md")).toContain("<!-- BEGIN:nextjs-agent-rules -->");
  });
});

// Keeps AGENTS.md (read by Codex) in step with CLAUDE.md (read by Claude Code).
// CLAUDE.md is the source of truth: everything from the "Curriculum Authoring Rules" heading to the
// end of the file is copied into AGENTS.md between the curriculum-rules markers.
//
//   node scripts/sync-agent-rules.mjs          copy the rules into AGENTS.md
//   node scripts/sync-agent-rules.mjs --check  exit 1 if AGENTS.md is out of date (used by npm test)
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const HEADING = "# Crab Pulsar Tutor — Curriculum Authoring Rules";
const BEGIN = "<!-- BEGIN:curriculum-rules -->";
const END = "<!-- END:curriculum-rules -->";

export function extractRules(claudeMd) {
  const i = claudeMd.indexOf(HEADING);
  if (i === -1) throw new Error(`CLAUDE.md has no "${HEADING}" heading`);
  return claudeMd.slice(i).replace(/\s+$/, "") + "\n";
}

export function syncedAgents(agentsMd, rules) {
  const block = `${BEGIN}\n${rules}${END}`;
  const a = agentsMd.indexOf(BEGIN);
  const b = agentsMd.indexOf(END);
  if (a === -1 || b === -1 || b < a) return agentsMd.replace(/\s+$/, "") + "\n\n" + block + "\n";
  return agentsMd.slice(0, a) + block + agentsMd.slice(b + END.length);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const claudeMd = readFileSync(join(root, "CLAUDE.md"), "utf8");
  const agentsPath = join(root, "AGENTS.md");
  const agentsMd = readFileSync(agentsPath, "utf8");
  const next = syncedAgents(agentsMd, extractRules(claudeMd));
  if (process.argv.includes("--check")) {
    if (next !== agentsMd) {
      console.error("AGENTS.md is out of date. Run: npm run sync:agents");
      process.exit(1);
    }
    console.log("AGENTS.md matches CLAUDE.md");
  } else if (next !== agentsMd) {
    writeFileSync(agentsPath, next);
    console.log("AGENTS.md updated from CLAUDE.md");
  } else {
    console.log("AGENTS.md already up to date");
  }
}

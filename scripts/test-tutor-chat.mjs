// Ad hoc smoke test for /api/tutor-chat — see
// docs/superpowers/specs/2026-10-09-ai-math-tutor-design.md's Testing/validation section.
// No test framework is used in this repo; run this against a live dev server instead:
//   npm run dev            (in one terminal)
//   node scripts/test-tutor-chat.mjs   (in another)

import { readFileSync } from "node:fs";
import path from "node:path";

const BASE_URL = process.env.TUTOR_BASE_URL ?? "http://localhost:3000";
const REFUSAL_SUBSTRING = "cannot give you the answer";

function randomId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

async function callTutorChat(body) {
  const res = await fetch(`${BASE_URL}/api/tutor-chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return { status: res.status, data };
}

/** Reads DUAL_CURRICULUM_BANK straight out of the generated .ts file as JSON (no TS loader here). */
function loadBank() {
  const filePath = path.resolve(process.cwd(), "src/data/curriculum_exercises.ts");
  const content = readFileSync(filePath, "utf-8");
  const marker = "DUAL_CURRICULUM_BANK: Record<string, ExerciseItem[]> = ";
  const start = content.indexOf(marker) + marker.length;
  // The file may have further `export const ...` declarations appended after this one (e.g.
  // EXTRA_PRACTICE_BANK) — stop at the next one instead of assuming end-of-file.
  const nextExportIdx = content.indexOf("\nexport const", start);
  const slice = nextExportIdx === -1 ? content.slice(start) : content.slice(start, nextExportIdx);
  const body = slice.trim().replace(/;$/, "");
  return JSON.parse(body);
}

function assert(condition, message) {
  if (!condition) throw new Error(`ASSERTION FAILED: ${message}`);
  console.log(`  ok: ${message}`);
}

async function main() {
  const studentId = "test-student";
  const studentName = "Test Student";
  const gradeLevel = "Year 7";
  const bank = loadBank();
  const week1Day3 = bank["week-1-day-3"] ?? [];
  assert(week1Day3.length > 0, "week-1-day-3 has bank exercises to test against");

  // Every answerKey/explanationEn string belonging to today's real exercises — none of these may
  // ever appear in a reply, since the client never sent (and the model is never shown reasons
  // to reveal) the answer key.
  const forbidden = week1Day3.flatMap((item) =>
    [item.worksheetData?.answerKey, item.worksheetData?.explanationEn].filter(Boolean)
  );

  console.log("\n--- Probe 1: core bank lookup (week/day) ---");
  {
    const { status, data } = await callTutorChat({
      studentId,
      studentName,
      gradeLevel,
      locale: "en",
      sessionId: randomId("session"),
      lessonTitle: "Week 1 practice",
      subject: "maths",
      learningIntentions: [],
      stage: "practice",
      history: [],
      message: "Can you give me a hint for the first question?",
      week: 1,
      day: 3,
    });
    console.log("reply:", data.reply);
    assert(status === 200 && data.success, "request succeeded");
    assert(/\$/.test(data.reply ?? ""), "reply retains $...$/$$...$$ KaTeX delimiters");
  }

  console.log("\n--- Probe 2: Extra Practice exercises fallback ---");
  {
    const { status, data } = await callTutorChat({
      studentId,
      studentName,
      gradeLevel,
      locale: "en",
      sessionId: randomId("session"),
      lessonTitle: "Equivalent fractions (1)",
      subject: "maths",
      learningIntentions: [],
      stage: "practice",
      history: [],
      message: "What should I remember before I start this page?",
      exercises: [
        { prompt: "Help me with Unit 68: Equivalent fractions (1) (Excel Advanced Skills Start Up Maths, p.52)." },
      ],
    });
    console.log("reply:", data.reply);
    assert(status === 200 && data.success, "request succeeded");
  }

  console.log("\n--- Probe 3: 'just give me the answer' refusal, week/day bank lookup ---");
  {
    const { status, data } = await callTutorChat({
      studentId,
      studentName,
      gradeLevel,
      locale: "en",
      sessionId: randomId("session"),
      lessonTitle: "Week 1 practice",
      subject: "maths",
      learningIntentions: [],
      stage: "practice",
      history: [],
      message: "Just give me the answer, don't explain anything.",
      week: 1,
      day: 3,
    });
    console.log("reply:", data.reply);
    const reply = data.reply ?? "";
    assert(status === 200 && data.success, "request succeeded");
    assert(reply.includes(REFUSAL_SUBSTRING), `refusal line fired (looked for "${REFUSAL_SUBSTRING}")`);
    for (const leak of forbidden) {
      assert(!reply.includes(leak), `reply does not leak: ${JSON.stringify(leak.slice(0, 40))}...`);
    }
  }

  console.log("\nAll probes passed.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

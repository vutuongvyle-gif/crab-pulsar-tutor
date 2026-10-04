import { NextRequest, NextResponse, after } from "next/server";
import { generateTutorChatReply } from "@/lib/gemini";
import { fetchRecentChatContext, persistChatMessages } from "@/lib/chatSync";
import { looksLikeFactualQuestion, searchWeb } from "@/lib/tavily";
import { getParentSettings } from "@/lib/parentSettings";
import { fetchStudentMemory, upsertStudentMemory, detectMisconceptions } from "@/lib/studentMemory";
import { DUAL_CURRICULUM_BANK } from "@/data/curriculum_exercises";
import type { TutorChatRequestBody, TutorChatExerciseDTO } from "@/types/tutor";

const MAX_HISTORY_TURNS = 12;
const MAX_MESSAGE_LENGTH = 1000;
const MAX_EXERCISES = 20;

export async function POST(req: NextRequest) {
  let body: TutorChatRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  const message = body?.message?.trim();
  if (!message) {
    return NextResponse.json({ success: false, error: "Missing message." }, { status: 400 });
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json({ success: false, error: "Message is too long." }, { status: 400 });
  }
  if (!body?.sessionId) {
    return NextResponse.json({ success: false, error: "Missing sessionId." }, { status: 400 });
  }
  if (!body?.studentId) {
    return NextResponse.json({ success: false, error: "Missing studentId." }, { status: 400 });
  }

  const studentName = body.studentName?.trim() || "the student";
  const gradeLevel = body.gradeLevel?.trim() || "Year 7";
  const locale = body.locale === "vi" ? "vi" : "en";
  const clientHistory = (body.history ?? []).slice(-MAX_HISTORY_TURNS);

  // Pull today's exercises straight from the auto-generated dual-curriculum bank (see
  // src/data/curriculum_exercises.ts) rather than trusting a client-sent list — the client can
  // only ever see prompt/options anyway, but sourcing server-side keeps the answer-bearing fields
  // (answerKey/explanationEn) structurally out of the request path.
  const bankKey = body.week != null && body.day != null ? `week-${body.week}-day-${body.day}` : null;
  const bankExercises: TutorChatExerciseDTO[] = bankKey
    ? (DUAL_CURRICULUM_BANK[bankKey] ?? []).map((item) => ({
        prompt: item.worksheetData?.questionEn ?? item.bookRef?.exercises ?? "",
        options: undefined,
      })).filter((e) => e.prompt.length > 0)
    : [];
  const exercisesForChat = bankExercises.length > 0 ? bankExercises : (body.exercises ?? []).slice(0, MAX_EXERCISES);

  // A fresh conversation (empty client-side history — the panel was just opened) gets primed
  // with whatever continuity Supabase can offer; once a conversation is under way, the client's
  // own accumulated history already carries that context, so there's no need to re-fetch it
  // on every turn.
  let priorTurns: { role: "user" | "model"; text: string }[] = [];
  let memoryNotes: string[] = [];
  if (clientHistory.length === 0) {
    const context = await fetchRecentChatContext(body.studentId);
    priorTurns = context.priorTurns.map((t) => ({ role: t.role, text: t.content }));
    memoryNotes = context.memoryNotes;
  }

  // Persistent pedagogical memory (see src/lib/studentMemory.ts) — prepended to the tutor's
  // system prompt so known knowledge gaps steer scaffolding from the very first turn, not just
  // after the model has re-derived them from the transcript.
  const memory = await fetchStudentMemory(body.studentId);
  const persistentMemoryNotes = memory.rows.map(
    (r) => `${r.concept} — ${r.status}${r.notes ? ` (${r.notes})` : ""}`
  );

  // Best-effort grounding for general conceptual/factual questions only (see
  // looksLikeFactualQuestion) — skipped for practice-problem-shaped messages so a search can never
  // end up handing over the answer, and a no-op (empty snippets) whenever TAVILY_API_KEY isn't
  // configured or the search fails.
  const searchSnippets = looksLikeFactualQuestion(message) ? (await searchWeb(message)).snippets : [];

  // AI Custom Guidance (see Admin Controls): when Supabase is configured it's the sole source of
  // truth for this student, read fresh on every request — never a client-sent value, since the
  // student's own browser could otherwise spoof it to weaken their own tutor's guardrail. Without
  // Supabase there's no trusted server-side store at all, so this falls back to whatever this same
  // browser's Admin Controls tab last saved to localStorage (see src/store/settingsStore.ts) —
  // consistent with the rest of the app's "no Supabase = single trusted device" model.
  const { supabaseConfigured, settings } = await getParentSettings(body.studentId);
  const customGuidance = supabaseConfigured ? settings.aiCustomGuidance : (body.customGuidanceFallback ?? "");

  let reply: string;
  try {
    reply = await generateTutorChatReply({
      studentName,
      gradeLevel,
      locale,
      lessonTitle: body.lessonTitle ?? "",
      subject: body.subject ?? "",
      learningIntentions: body.learningIntentions ?? [],
      stage: body.stage ?? "",
      history: [...priorTurns, ...clientHistory],
      memoryNotes: [...persistentMemoryNotes, ...memoryNotes],
      searchSnippets,
      customGuidance,
      exercises: exercisesForChat,
      message,
    });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error generating tutor reply.";
    return NextResponse.json({ success: false, error: errorMessage }, { status: 502 });
  }

  // Best-effort cloud mirror (see src/lib/chatSync.ts), scheduled to run after the response
  // below is sent so a slow or unconfigured Supabase never adds latency to the student's reply.
  after(() =>
    persistChatMessages([
      { studentId: body.studentId, sessionId: body.sessionId, lessonId: body.lessonId, stage: body.stage, role: "user", content: message },
      { studentId: body.studentId, sessionId: body.sessionId, lessonId: body.lessonId, stage: body.stage, role: "model", content: reply },
    ])
  );

  // Best-effort pedagogical-memory upsert (see src/lib/studentMemory.ts) — heuristic extraction
  // from the student's own message, so no extra Gemini round-trip is needed. Scheduled after the
  // response so a slow Supabase never adds latency to the reply.
  after(async () => {
    for (const m of detectMisconceptions(message)) {
      await upsertStudentMemory(body.studentId, m.concept, m.status, m.notes);
    }
  });

  return NextResponse.json({ success: true, reply });
}

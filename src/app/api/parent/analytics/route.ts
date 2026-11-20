import { NextRequest, NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabaseClient";
import { isValidParentPin } from "@/lib/parentAuth";
import { generateRoadblockSummary } from "@/lib/gemini";
import { groupChatRowsBySession } from "@/lib/chatSync";
import { isMissingColumnError } from "@/lib/supabaseSync";
import { percentTrue } from "@/lib/lessonHistoryRows";
import type { AnalyticsKpis, DayActivity, ParentAnalyticsRequestBody } from "@/types/parent";

const LOOKBACK_DAYS = 7;
const MAX_CHAT_ROWS = 150;
const MAX_CHAT_SESSIONS = 5;

/** Matches lesson_history's real columns (see supabase/schema.sql) — there is no created_at,
 *  completed_at, or quiz_accuracy column; signed_off_at is the row's timestamp, and quiz
 *  accuracy is derived from quiz_correct/quiz_total below. */
interface LessonHistoryRow {
  id?: string;
  student_id?: string;
  lesson_date?: string | null;
  signed_off_at?: string | null;
  video_watch_pct?: number | null;
  quiz_correct?: number | null;
  quiz_total?: number | null;
  duration_minutes?: number | null;
  /** Absent until supabase/add_simulator_engaged_2026-11-21.sql has been run. */
  simulator_engaged?: boolean | null;
}

/** Resolve a row's calendar day, tolerating a missing/null `lesson_date`. */
function resolveLessonDate(item: LessonHistoryRow): string {
  return item.lesson_date || item.signed_off_at?.split("T")[0] || new Date().toISOString().split("T")[0];
}

/** 0-100, or null when no quiz was attempted on this row. */
function quizAccuracyPercent(item: Pick<LessonHistoryRow, "quiz_correct" | "quiz_total">): number | null {
  if (item.quiz_total == null || item.quiz_total <= 0 || item.quiz_correct == null) return null;
  return Math.round((item.quiz_correct / item.quiz_total) * 100);
}

/** Safe fallback payload returned whenever telemetry can't be loaded. */
function fallbackPayload() {
  return {
    success: true,
    supabaseConfigured: true,
    kpis: {
      lastActive: null,
      avgVideoWatch: 0,
      visualEngagement: 0,
      simulatorEngagement: 0,
      latestQuizAccuracy: 0,
    },
    activity7Days: [],
    telemetry: [],
    last7Days: [],
    chatSessions: [],
    roadblockSummary: "",
  };
}

interface ChatMessageRow {
  session_id: string;
  lesson_id: string | null;
  role: "user" | "model";
  content: string;
  created_at: string;
}

function startOfDaysAgo(days: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - days);
  return d.toISOString().slice(0, 10);
}

export async function POST(req: NextRequest) {
  let body: ParentAnalyticsRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, supabaseConfigured: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!isValidParentPin(body?.pin)) {
    return NextResponse.json(
      { success: false, supabaseConfigured: false, error: "Incorrect PIN. Please try again." },
      { status: 401 }
    );
  }
  if (!body?.studentId) {
    return NextResponse.json({ success: false, supabaseConfigured: false, error: "Missing studentId." }, { status: 400 });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ success: true, supabaseConfigured: false });
  }

  try {
    const historyColumns = "id, student_id, lesson_date, signed_off_at, video_watch_pct, quiz_correct, quiz_total, duration_minutes";
    const historyQuery = (columns: string) =>
      supabase
        .from("lesson_history")
        .select(columns)
        .eq("student_id", body.studentId)
        .order("signed_off_at", { ascending: false });
    const [firstHistoryRes, chatRes] = await Promise.all([
      historyQuery(`${historyColumns}, simulator_engaged`),
      supabase
        .from("chat_messages")
        .select("session_id, lesson_id, role, content, created_at")
        .eq("student_id", body.studentId)
        .order("created_at", { ascending: false })
        .limit(MAX_CHAT_ROWS),
    ]);

    let historyRes = firstHistoryRes;
    // simulator_engaged migration not run yet: fall back to the older column set.
    if (historyRes.error && isMissingColumnError(historyRes.error.message, "simulator_engaged")) {
      historyRes = await historyQuery(historyColumns);
    }

    // Telemetry tables/columns may be missing or empty — degrade gracefully rather than 502.
    if (historyRes.error) {
      console.error("[parent/analytics] lesson_history query failed:", historyRes.error.message);
      return NextResponse.json(fallbackPayload());
    }
    if (chatRes.error) {
      console.error("[parent/analytics] chat_messages query failed:", chatRes.error.message);
    }

    const history = (historyRes.data ?? []) as unknown as LessonHistoryRow[];
    const chatRowsDesc = (chatRes.error ? [] : (chatRes.data ?? [])) as ChatMessageRow[];

    // --- KPIs ---------------------------------------------------------------------------------
    // `history` may be empty (no telemetry yet) — every access below is null-safe.
    const mostRecent = history[0]; // already ordered desc by signed_off_at
    const lastChatAt = chatRowsDesc[0]?.created_at ?? null;
    const lastHistoryAt = mostRecent?.signed_off_at ?? null;
    const lastActiveISO =
      lastChatAt && lastHistoryAt
        ? new Date(lastChatAt) > new Date(lastHistoryAt)
          ? lastChatAt
          : lastHistoryAt
        : (lastChatAt ?? lastHistoryAt);

    const watchPercents = history.map((h) => h.video_watch_pct).filter((v): v is number => v != null);
    const avgVideoWatchPercent =
      watchPercents.length > 0 ? Math.round(watchPercents.reduce((a, b) => a + b, 0) / watchPercents.length) : null;

    const latestQuizRow = history.find((h) => quizAccuracyPercent(h) != null);
    const latestQuizAccuracyPercent = latestQuizRow ? quizAccuracyPercent(latestQuizRow) : null;

    const kpis: AnalyticsKpis = {
      lastActiveISO,
      onSchedule: null,
      avgVideoWatchPercent,
      visualEngagementPercent: null,
      simulatorEngagementPercent: percentTrue(history.map((h) => h.simulator_engaged)),
      latestQuizAccuracyPercent,
    };

    const telemetry = history.map((row) => ({
      lessonDate: resolveLessonDate(row),
      videoWatchPercent: row.video_watch_pct ?? null,
      simulatorEngaged: row.simulator_engaged ?? null,
      quizAccuracy: quizAccuracyPercent(row),
    }));

    // --- 7-day activity breakdown --------------------------------------------------------------
    const byDate = new Map<string, DayActivity>();
    for (const row of history) {
      const key = resolveLessonDate(row);
      const entry = byDate.get(key) ?? {
        dateISO: key,
        durationMinutes: 0,
        completions: 0,
        quizCorrect: 0,
        quizTotal: 0,
      };
      entry.completions += 1;
      entry.durationMinutes += row.duration_minutes ?? 0;
      entry.quizCorrect += row.quiz_correct ?? 0;
      entry.quizTotal += row.quiz_total ?? 0;
      byDate.set(key, entry);
    }
    const last7Days = Array.from(byDate.values()).sort((a, b) => b.dateISO.localeCompare(a.dateISO));

    // --- Chat audit, grouped by session -------------------------------------------------------
    const chatSessions = groupChatRowsBySession(chatRowsDesc, MAX_CHAT_SESSIONS);

    let roadblockSummary: string;
    try {
      const flattenedTurns = chatRowsDesc
        .slice()
        .reverse()
        .map((r) => ({ role: r.role, text: r.content }));
      roadblockSummary = await generateRoadblockSummary(body.studentName?.trim() || "the student", flattenedTurns);
    } catch (err) {
      roadblockSummary = `Couldn't generate an AI summary right now (${
        err instanceof Error ? err.message : "unknown error"
      }).`;
    }

    return NextResponse.json({
      success: true,
      supabaseConfigured: true,
      kpis,
      last7Days,
      activity7Days: last7Days,
      telemetry,
      chatSessions,
      roadblockSummary,
    });
  } catch (err) {
    // Never surface a 502 to the parent portal — return a safe, empty-but-valid payload.
    console.error("[parent/analytics] unexpected error:", err instanceof Error ? err.message : err);
    return NextResponse.json(fallbackPayload());
  }
}

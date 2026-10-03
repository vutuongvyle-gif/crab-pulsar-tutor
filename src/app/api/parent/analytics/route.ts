import { NextRequest, NextResponse } from "next/server";
import { getSupabaseClient, STUDENT_ID } from "@/lib/supabaseClient";
import { isValidParentPin } from "@/lib/parentAuth";
import { generateRoadblockSummary } from "@/lib/gemini";
import type {
  AnalyticsKpis,
  ChatAuditSession,
  DayActivity,
  ParentAnalyticsRequestBody,
} from "@/types/parent";

const LOOKBACK_DAYS = 7;
const MAX_CHAT_ROWS = 150;
const MAX_CHAT_SESSIONS = 5;

interface LessonHistoryRow {
  lesson_date: string;
  quiz_correct: number | null;
  quiz_total: number | null;
  duration_minutes: number;
  video_watch_pct: number | null;
  visual_model_opened: boolean | null;
  is_on_schedule: boolean | null;
  signed_off_at: string;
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

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ success: true, supabaseConfigured: false });
  }

  try {
    const [historyRes, chatRes] = await Promise.all([
      supabase
        .from("lesson_history")
        .select(
          "lesson_date, quiz_correct, quiz_total, duration_minutes, video_watch_pct, visual_model_opened, is_on_schedule, signed_off_at"
        )
        .eq("student_id", STUDENT_ID)
        .gte("lesson_date", startOfDaysAgo(LOOKBACK_DAYS))
        .order("signed_off_at", { ascending: false }),
      supabase
        .from("chat_messages")
        .select("session_id, lesson_id, role, content, created_at")
        .eq("student_id", STUDENT_ID)
        .order("created_at", { ascending: false })
        .limit(MAX_CHAT_ROWS),
    ]);

    if (historyRes.error) throw new Error(historyRes.error.message);
    if (chatRes.error) throw new Error(chatRes.error.message);

    const history = (historyRes.data ?? []) as LessonHistoryRow[];
    const chatRowsDesc = (chatRes.data ?? []) as ChatMessageRow[];

    // --- KPIs ---------------------------------------------------------------------------------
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

    const visualFlags = history.map((h) => h.visual_model_opened).filter((v): v is boolean => v != null);
    const visualEngagementPercent =
      visualFlags.length > 0 ? Math.round((visualFlags.filter(Boolean).length / visualFlags.length) * 100) : null;

    const latestQuizRow = history.find((h) => h.quiz_total != null && h.quiz_total > 0);
    const latestQuizAccuracyPercent = latestQuizRow
      ? Math.round(((latestQuizRow.quiz_correct ?? 0) / latestQuizRow.quiz_total!) * 100)
      : null;

    const kpis: AnalyticsKpis = {
      lastActiveISO,
      onSchedule: mostRecent?.is_on_schedule ?? null,
      avgVideoWatchPercent,
      visualEngagementPercent,
      latestQuizAccuracyPercent,
    };

    // --- 7-day activity breakdown --------------------------------------------------------------
    const byDate = new Map<string, DayActivity>();
    for (const row of history) {
      const key = row.lesson_date;
      const entry = byDate.get(key) ?? {
        dateISO: key,
        durationMinutes: 0,
        completions: 0,
        quizCorrect: 0,
        quizTotal: 0,
      };
      entry.durationMinutes += row.duration_minutes ?? 0;
      entry.completions += 1;
      entry.quizCorrect += row.quiz_correct ?? 0;
      entry.quizTotal += row.quiz_total ?? 0;
      byDate.set(key, entry);
    }
    const last7Days = Array.from(byDate.values()).sort((a, b) => b.dateISO.localeCompare(a.dateISO));

    // --- Chat audit, grouped by session -------------------------------------------------------
    const sessionOrder: string[] = [];
    const sessionMap = new Map<string, ChatAuditSession>();
    for (const row of chatRowsDesc) {
      if (!sessionMap.has(row.session_id)) {
        sessionOrder.push(row.session_id);
        sessionMap.set(row.session_id, { sessionId: row.session_id, lessonId: row.lesson_id, turns: [] });
      }
      sessionMap.get(row.session_id)!.turns.push({ role: row.role, content: row.content, createdAt: row.created_at });
    }
    const chatSessions = sessionOrder.slice(0, MAX_CHAT_SESSIONS).map((id) => {
      const session = sessionMap.get(id)!;
      // Rows arrived newest-first; turns within a session should read oldest-first.
      session.turns.reverse();
      return session;
    });

    let roadblockSummary: string;
    try {
      const flattenedTurns = chatRowsDesc
        .slice()
        .reverse()
        .map((r) => ({ role: r.role, text: r.content }));
      roadblockSummary = await generateRoadblockSummary(flattenedTurns);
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
      chatSessions,
      roadblockSummary,
    });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error loading analytics.";
    return NextResponse.json({ success: false, supabaseConfigured: true, error: errorMessage }, { status: 502 });
  }
}

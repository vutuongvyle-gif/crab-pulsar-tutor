import { getSupabaseClient } from "./supabaseClient";
import type { ChatAuditSession } from "@/types/parent";

export interface ChatTurnToPersist {
  studentId: string;
  sessionId: string;
  lessonId?: string;
  stage?: string;
  role: "user" | "model";
  content: string;
}

export interface ChatPersistResult {
  persisted: boolean;
  error?: string;
}

export interface RecentChatContext {
  /** Prior turns, oldest first, ready to prepend to a fresh conversation's history. */
  priorTurns: { role: "user" | "model"; content: string }[];
  /** Natural-language notes from recent `student_memory` rows (see supabaseSync.ts). */
  memoryNotes: string[];
}

const EMPTY_CONTEXT: RecentChatContext = { priorTurns: [], memoryNotes: [] };

/**
 * Best-effort read of recent `chat_messages` + `student_memory` rows for this student, so a
 * brand-new chat conversation (e.g. opened on a different device, or the next day) can still
 * pick up where things left off. Never throws: an unconfigured or unreachable Supabase just
 * means the tutor starts with no extra memory, same as before this feature existed.
 */
export async function fetchRecentChatContext(studentId: string, limit = 10): Promise<RecentChatContext> {
  const supabase = getSupabaseClient();
  if (!supabase) return EMPTY_CONTEXT;

  try {
    const [messagesRes, memoryRes] = await Promise.all([
      supabase
        .from("chat_messages")
        .select("role, content, created_at")
        .eq("student_id", studentId)
        .order("created_at", { ascending: false })
        .limit(limit),
      supabase
        .from("student_memory")
        .select("summary, weak_topics, concept, status, notes, created_at")
        .eq("student_id", studentId)
        .order("created_at", { ascending: false })
        .limit(3),
    ]);

    const priorTurns = (messagesRes.data ?? [])
      .slice()
      .reverse()
      .map((row) => ({ role: row.role as "user" | "model", content: row.content as string }));

    // The merged `student_memory` table holds two row shapes (see supabase/schema.sql): session
    // ledger rows (`summary` + `weak_topics`) and per-concept pedagogical rows (`concept` +
    // `status` + `notes`). Render whichever shape this row actually is.
    const memoryNotes = (memoryRes.data ?? [])
      .map((row) => {
        if (row.concept) {
          const statusPart = row.status ? ` — ${row.status}` : "";
          const notesPart = row.notes ? ` (${row.notes})` : "";
          return `${row.concept}${statusPart}${notesPart}`;
        }
        if (!row.summary) return null;
        const weakTopics = row.weak_topics as string[] | null;
        const weakPart = weakTopics && weakTopics.length > 0 ? ` (weak topics: ${weakTopics.join(", ")})` : "";
        return `${row.summary as string}${weakPart}`;
      })
      .filter((note): note is string => note !== null);

    return { priorTurns, memoryNotes };
  } catch {
    return EMPTY_CONTEXT;
  }
}

/**
 * Best-effort mirror of a chat turn (student question + tutor reply) into Supabase's
 * `chat_messages` table (see supabase/schema.sql). Never throws: when Supabase isn't
 * configured, or the write fails for any reason, the caller should keep relying on local
 * component state — this is a cloud mirror, not the source of truth for the live chat UI.
 */
export async function persistChatMessages(turns: ChatTurnToPersist[]): Promise<ChatPersistResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { persisted: false, error: "Supabase is not configured — keeping chat in local state only." };
  }
  if (turns.length === 0) return { persisted: true };

  try {
    const { error } = await supabase.from("chat_messages").insert(
      turns.map((turn) => ({
        student_id: turn.studentId,
        session_id: turn.sessionId,
        lesson_id: turn.lessonId ?? null,
        stage: turn.stage ?? null,
        role: turn.role,
        content: turn.content,
      }))
    );
    if (error) throw new Error(error.message);
    return { persisted: true };
  } catch (err) {
    return { persisted: false, error: err instanceof Error ? err.message : "Unknown Supabase chat sync error." };
  }
}

interface ChatMessageRow {
  session_id: string;
  lesson_id: string | null;
  role: "user" | "model";
  content: string;
  created_at: string;
}

/**
 * Groups newest-first `chat_messages` rows into per-session transcripts, each read oldest-first.
 * Shared by `/api/parent/analytics` (the Parent Dashboard's Chat Audit) and
 * `fetchChatHistoryForLesson` below (a student's own Weekly Archive review).
 */
export function groupChatRowsBySession(rowsNewestFirst: ChatMessageRow[], maxSessions = Infinity): ChatAuditSession[] {
  const sessionOrder: string[] = [];
  const sessionMap = new Map<string, ChatAuditSession>();
  for (const row of rowsNewestFirst) {
    if (!sessionMap.has(row.session_id)) {
      sessionOrder.push(row.session_id);
      sessionMap.set(row.session_id, { sessionId: row.session_id, lessonId: row.lesson_id, turns: [] });
    }
    sessionMap.get(row.session_id)!.turns.push({ role: row.role, content: row.content, createdAt: row.created_at });
  }
  return sessionOrder.slice(0, maxSessions).map((id) => {
    const session = sessionMap.get(id)!;
    // Rows arrived newest-first; turns within a session should read oldest-first.
    session.turns.reverse();
    return session;
  });
}

export interface LessonChatHistoryResult {
  supabaseConfigured: boolean;
  sessions: ChatAuditSession[];
}

const EMPTY_LESSON_CHAT_HISTORY: LessonChatHistoryResult = { supabaseConfigured: false, sessions: [] };

/**
 * A student's own full chat transcript for one past lesson, for the Weekly Archive's "re-read my chat
 * history" review (src/components/LessonReviewModal.tsx). No PIN gate — this is the student's own data,
 * same trust level as the rest of their portal. Best-effort: an unconfigured/unreachable Supabase
 * just means no chat history is available for review (the rest of the archive — their answers and
 * Scratchpad snapshot — still works from local/cloud lesson_history either way).
 */
export async function fetchChatHistoryForLesson(studentId: string, lessonId: string): Promise<LessonChatHistoryResult> {
  const supabase = getSupabaseClient();
  if (!supabase) return EMPTY_LESSON_CHAT_HISTORY;

  try {
    const { data, error } = await supabase
      .from("chat_messages")
      .select("session_id, lesson_id, role, content, created_at")
      .eq("student_id", studentId)
      .eq("lesson_id", lessonId)
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    return { supabaseConfigured: true, sessions: groupChatRowsBySession((data ?? []) as ChatMessageRow[]) };
  } catch {
    return { supabaseConfigured: true, sessions: [] };
  }
}

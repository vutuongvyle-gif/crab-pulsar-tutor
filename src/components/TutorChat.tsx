"use client";

import { useRef, useState } from "react";
import { Loader2, MessageCircleQuestion, Send, Sparkles } from "lucide-react";
import type { TutorChatExerciseDTO, TutorChatResponseBody, TutorChatTurnDTO } from "@/types/tutor";
import { useSettingsStore } from "@/store/settingsStore";
import { useLocale, useT } from "@/lib/i18n";
import MathText from "./MathText";

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

function generateSessionId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `session-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function TutorChat({
  studentId,
  studentName,
  gradeLevel,
  lessonId,
  lessonTitle,
  subject,
  learningIntentions,
  stage,
  exercises,
  week,
  day,
  startOpen,
}: {
  studentId: string;
  studentName: string;
  gradeLevel: string;
  /** Omitted for the /tutor page's exercise/topic-driven call sites — see LessonSession.tsx for the Lesson-driven case. */
  lessonId?: string;
  lessonTitle: string;
  subject: string;
  learningIntentions: string[];
  stage: string;
  /** Today's practice questions, for grounded Socratic hints (see /api/tutor-chat). */
  exercises?: TutorChatExerciseDTO[];
  /** The exercise's week/day — lets /api/tutor-chat resolve the real bank exercise server-side. */
  week?: number;
  day?: number;
  /** Opens the chat panel immediately instead of showing the closed "Ask your tutor" button. */
  startOpen?: boolean;
}) {
  const [open, setOpen] = useState(startOpen ?? false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // One id per time the panel is opened — group this conversation's turns together in
  // Supabase (see src/lib/chatSync.ts) without needing a user-auth concept.
  const sessionIdRef = useRef<string | null>(null);
  if (sessionIdRef.current === null) {
    sessionIdRef.current = generateSessionId();
  }
  const aiCustomGuidance = useSettingsStore((s) => s.getSettings(studentId).aiCustomGuidance);
  const locale = useLocale();
  const t = useT();

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const message = input.trim();
    if (!message || sending) return;

    const history: TutorChatTurnDTO[] = messages.map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, { role: "user", text: message }]);
    setInput("");
    setSending(true);
    setError(null);

    try {
      const res = await fetch("/api/tutor-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId,
          studentName,
          gradeLevel,
          locale,
          sessionId: sessionIdRef.current,
          lessonId,
          lessonTitle,
          subject,
          learningIntentions,
          stage,
          history,
          message,
          customGuidanceFallback: aiCustomGuidance,
          exercises,
          week,
          day,
        }),
      });
      const data: TutorChatResponseBody = await res.json();
      if (!res.ok || !data.success || !data.reply) {
        setError(data.error ?? t("tutorNoReply"));
        return;
      }
      setMessages((prev) => [...prev, { role: "model", text: data.reply! }]);
    } catch {
      setError(t("tutorUnreachable"));
    } finally {
      setSending(false);
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="print:hidden flex items-center gap-2 rounded-xl border border-sky-200 bg-white/90 px-4 py-2.5 text-sm font-semibold text-sky-700 shadow-sm backdrop-blur-md hover:bg-sky-50 dark:border-sky-500/30 dark:bg-slate-900/80 dark:text-sky-300 dark:hover:bg-slate-800"
      >
        <MessageCircleQuestion className="h-4 w-4" /> {t("tutorAskQuestion")}
      </button>
    );
  }

  return (
    <div className="surface-card print:hidden overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-sky-100 bg-sky-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/90">
        <p className="flex items-center gap-2 text-sm font-semibold text-sky-900 dark:text-sky-300">
          <Sparkles className="h-4 w-4" /> {t("tutorAskYourTutor")}
        </p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-xs font-medium text-sky-600 hover:text-sky-800 dark:text-slate-400 dark:hover:text-slate-200"
        >
          {t("tutorClose")}
        </button>
      </div>

      <div className="max-h-72 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400">{t("tutorEmptyPrompt")}</p>}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`rounded-xl px-3 py-2 text-sm leading-relaxed ${
              m.role === "user"
                ? "ml-auto max-w-[85%] bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950"
                : "mr-auto max-w-[85%] bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
            }`}
          >
            <MathText text={m.text} />
          </div>
        ))}
        {sending && (
          <div className="mr-auto flex max-w-[85%] items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-sm text-slate-500 dark:bg-slate-800 dark:text-slate-300">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> {t("tutorThinking")}
          </div>
        )}
        {error && <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{error}</p>}
      </div>

      <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-slate-200/80 p-3 dark:border-slate-800">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("tutorInputPlaceholder")}
          className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
        <button
          type="submit"
          disabled={sending || !input.trim()}
          className="flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}

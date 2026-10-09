"use client";

import { useState } from "react";
import { Lightbulb, Loader2, MessageCircleQuestion, Send, Sparkles } from "lucide-react";
import MathText from "@/components/MathText";
import type { TutorExerciseChatResponseBody } from "@/types/tutorExerciseChat";
import { useT } from "@/lib/i18n";

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

export interface ExerciseChatBoxProps {
  exerciseId: string;
  questionEn: string;
  hints?: string[];
  /** Used only to steer the tutor's guidance server-side — never rendered in this UI. */
  answerKey?: string;
}

/**
 * Per-exercise Socratic chat widget (see POST /api/tutor/chat) — a lighter-weight sibling of
 * TutorChat.tsx, scoped to one exercise's question/hints/answerKey instead of a whole lesson
 * session. Math in both the question and every reply is rendered with MathText (see that
 * component), the same $...$ / $$...$$ KaTeX convention every other surface in this app already
 * uses and that /api/tutor/chat's system prompt instructs the model to reply in — kept deliberately
 * consistent rather than introducing a second, markdown-pipeline-based renderer
 * (rehype-katex/remark-math) alongside it.
 *
 * Mount one instance per exercise with `key={exerciseId}` (see LessonSession.tsx) — a fresh key
 * is what gives each exercise its own independent, from-scratch conversation.
 */
export default function ExerciseChatBox({ exerciseId, questionEn, hints, answerKey }: ExerciseChatBoxProps) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hintRequestsSent, setHintRequestsSent] = useState(0);

  async function send(studentInput: string) {
    const trimmed = studentInput.trim();
    if (!trimmed || sending) return;

    const chatHistory = messages.map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setSending(true);
    setError(null);

    try {
      const res = await fetch("/api/tutor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exerciseId,
          questionEn,
          hints,
          answerKey,
          chatHistory,
          studentInput: trimmed,
        }),
      });
      const data: TutorExerciseChatResponseBody & { error?: string } = await res.json();
      if (!res.ok || !data.reply) {
        setError(data.error ?? t("tutorNoReply"));
        return;
      }
      setMessages((prev) => [...prev, { role: "model", text: data.reply }]);
    } catch {
      setError(t("tutorUnreachable"));
    } finally {
      setSending(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = input.trim();
    if (!message) return;
    setInput("");
    void send(message);
  }

  // Each click asks for the "next" hint by number — the model already has the full pre-written
  // hints list in its system prompt (see buildExerciseSocraticSystemInstruction), so naming the
  // number steers it to the next one in sequence rather than repeating the first.
  function handleAskForHint() {
    const nextHintNumber = hintRequestsSent + 1;
    setHintRequestsSent(nextHintNumber);
    void send(
      hints && nextHintNumber <= hints.length
        ? `Can you give me hint ${nextHintNumber}?`
        : "Can you give me another hint?"
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="print:hidden flex items-center gap-2 rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-semibold text-sky-700 shadow-sm hover:bg-sky-50"
      >
        <MessageCircleQuestion className="h-3.5 w-3.5" /> {t("exerciseChatOpen")}
      </button>
    );
  }

  return (
    <div className="print:hidden rounded-2xl border border-sky-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-sky-100 bg-sky-50 px-4 py-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-sky-900">
          <Sparkles className="h-4 w-4" /> {t("exerciseChatTitle")}
        </p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-xs font-medium text-sky-600 hover:text-sky-800"
        >
          {t("tutorClose")}
        </button>
      </div>

      <div className="max-h-72 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && <p className="text-sm text-slate-500">{t("exerciseChatEmptyPrompt")}</p>}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`rounded-xl px-3 py-2 text-sm leading-relaxed ${
              m.role === "user"
                ? "ml-auto max-w-[85%] bg-sky-600 text-white"
                : "mr-auto max-w-[85%] bg-slate-100 text-slate-800"
            }`}
          >
            <MathText text={m.text} />
          </div>
        ))}
        {sending && (
          <div className="mr-auto flex max-w-[85%] items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-sm text-slate-500">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> {t("tutorThinking")}
          </div>
        )}
        {error && <p className="text-xs font-medium text-red-600">{error}</p>}
      </div>

      <div className="border-t border-slate-100 px-3 pt-3">
        <button
          type="button"
          onClick={handleAskForHint}
          disabled={sending}
          className="flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100 disabled:opacity-50"
        >
          <Lightbulb className="h-3.5 w-3.5" /> {t("exerciseChatAskForHint")}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 p-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("tutorInputPlaceholder")}
          className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
        />
        <button
          type="submit"
          disabled={sending || !input.trim()}
          className="flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}

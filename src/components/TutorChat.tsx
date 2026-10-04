"use client";

import { useRef, useState } from "react";
import { Loader2, MessageCircleQuestion, Send, Sparkles } from "lucide-react";
import type { TutorChatResponseBody, TutorChatTurnDTO } from "@/types/tutor";
import { useSettingsStore } from "@/store/settingsStore";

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
}: {
  studentId: string;
  studentName: string;
  gradeLevel: string;
  lessonId: string;
  lessonTitle: string;
  subject: string;
  learningIntentions: string[];
  stage: string;
}) {
  const [open, setOpen] = useState(false);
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
          sessionId: sessionIdRef.current,
          lessonId,
          lessonTitle,
          subject,
          learningIntentions,
          stage,
          history,
          message,
          customGuidanceFallback: aiCustomGuidance,
        }),
      });
      const data: TutorChatResponseBody = await res.json();
      if (!res.ok || !data.success || !data.reply) {
        setError(data.error ?? "The tutor couldn't reply right now. Please try again.");
        return;
      }
      setMessages((prev) => [...prev, { role: "model", text: data.reply! }]);
    } catch {
      setError("Couldn't reach the tutor. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="print:hidden flex items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-sm font-semibold text-sky-700 shadow-sm hover:bg-sky-50"
      >
        <MessageCircleQuestion className="h-4 w-4" /> Ask your tutor a question
      </button>
    );
  }

  return (
    <div className="print:hidden rounded-2xl border border-sky-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-sky-100 bg-sky-50 px-4 py-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-sky-900">
          <Sparkles className="h-4 w-4" /> Ask your tutor
        </p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-xs font-medium text-sky-600 hover:text-sky-800"
        >
          Close
        </button>
      </div>

      <div className="max-h-72 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && (
          <p className="text-sm text-slate-500">
            Ask me anything about today&apos;s lesson, in English or Vietnamese — I&apos;ll help you think it
            through, but I won&apos;t do the practice questions for you!
          </p>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`rounded-xl px-3 py-2 text-sm leading-relaxed ${
              m.role === "user"
                ? "ml-auto max-w-[85%] bg-sky-600 text-white"
                : "mr-auto max-w-[85%] bg-slate-100 text-slate-800"
            }`}
          >
            {m.text}
          </div>
        ))}
        {sending && (
          <div className="mr-auto flex max-w-[85%] items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-sm text-slate-500">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Thinking of a helpful hint...
          </div>
        )}
        {error && <p className="text-xs font-medium text-red-600">{error}</p>}
      </div>

      <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-slate-100 p-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question (English or Vietnamese)..."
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

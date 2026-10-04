"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, MessageSquareText, NotebookPen, PenLine, X } from "lucide-react";
import { getLessonById } from "@/data/curriculum";
import MathText from "@/components/MathText";
import type { LessonAttempt } from "@/types/progress";
import type { LessonChatHistoryResponseBody } from "@/types/weekly";

export default function LessonReviewModal({
  studentId,
  lessonId,
  attempt,
  onClose,
}: {
  studentId: string;
  lessonId: string;
  attempt: LessonAttempt | undefined;
  onClose: () => void;
}) {
  const lesson = getLessonById(lessonId);
  const [chat, setChat] = useState<LessonChatHistoryResponseBody | null>(null);
  const [loadingChat, setLoadingChat] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoadingChat(true);
      try {
        const res = await fetch(
          `/api/lesson-chat-history?lessonId=${encodeURIComponent(lessonId)}&studentId=${encodeURIComponent(studentId)}`
        );
        const data: LessonChatHistoryResponseBody = await res.json();
        if (!cancelled) setChat(data);
      } catch {
        if (!cancelled) setChat({ success: false, supabaseConfigured: false, sessions: [] });
      } finally {
        if (!cancelled) setLoadingChat(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [studentId, lessonId]);

  if (!lesson) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-600">
              <CheckCircle2 className="h-3.5 w-3.5" /> Completed — {lesson.day}
            </p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">{lesson.title}</h2>
            {attempt && (
              <p className="text-xs text-slate-400">
                {new Date(attempt.dateISO).toLocaleDateString("en-NZ", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
                {attempt.quiz && attempt.quiz.total > 0 && ` · Score: ${attempt.quiz.correct}/${attempt.quiz.total}`}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <section className="mb-5">
          <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-800">
            <NotebookPen className="h-4 w-4 text-sky-600" /> Your Submitted Answers
          </p>
          {lesson.practice.kind === "textbook" ? (
            lesson.practice.items.length === 0 ? (
              <p className="text-sm text-slate-500">No practice items were recorded for this lesson.</p>
            ) : (
              <div className="space-y-2">
                {lesson.practice.items.map((item, i) => (
                  <div key={item.id} className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-sm">
                    <p className="font-medium text-slate-700">
                      {i + 1}. <MathText text={item.prompt} />
                    </p>
                    <p className="mt-1 text-slate-600">
                      {attempt?.answers?.[item.id]?.trim() ? attempt.answers[item.id] : <em className="text-slate-400">No answer saved.</em>}
                    </p>
                  </div>
                ))}
              </div>
            )
          ) : (
            <p className="text-sm text-slate-500">
              This lesson used a printable A4 worksheet — your answers were written by hand and signed off by a
              parent.
            </p>
          )}
        </section>

        <section className="mb-5">
          <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-800">
            <PenLine className="h-4 w-4 text-sky-600" /> Scratchpad Snapshot
          </p>
          {attempt?.scratchpadDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- a locally-captured canvas snapshot, not a remote/optimizable image
            <img
              src={attempt.scratchpadDataUrl}
              alt="Scratchpad working"
              className="w-full rounded-xl border border-slate-200 bg-slate-50"
            />
          ) : (
            <p className="text-sm text-slate-500">No scratchpad drawing was saved for this session.</p>
          )}
        </section>

        <section>
          <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-800">
            <MessageSquareText className="h-4 w-4 text-violet-600" /> Chat History with Your Tutor
          </p>
          {loadingChat ? (
            <p className="flex items-center gap-2 text-sm text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading...
            </p>
          ) : !chat?.supabaseConfigured ? (
            <p className="text-sm text-slate-500">Chat history isn&apos;t available offline (cloud sync isn&apos;t connected).</p>
          ) : chat.sessions.length === 0 ? (
            <p className="text-sm text-slate-500">No tutor chat questions were asked during this lesson.</p>
          ) : (
            <div className="space-y-2">
              {chat.sessions.map((session) => (
                <div key={session.sessionId} className="space-y-2 rounded-xl border border-slate-100 p-3">
                  {session.turns.map((turn, i) => (
                    <div
                      key={i}
                      className={`rounded-lg px-3 py-2 text-sm ${
                        turn.role === "user" ? "bg-sky-50 text-sky-900" : "bg-slate-50 text-slate-700"
                      }`}
                    >
                      <span className="mr-1.5 font-semibold">{turn.role === "user" ? "You:" : "Tutor:"}</span>
                      {turn.content}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

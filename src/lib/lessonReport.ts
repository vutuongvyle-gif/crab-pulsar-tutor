/** Parent-facing lesson report: built on the client at "Finish Session" (see LessonSession), then
 *  formatted into the Telegram message by /api/progress/complete. Pure functions — no I/O. */

export type ItemStatus = "correct" | "incorrect" | "answered" | "skipped";

export interface ReportItem {
  n: number;
  prompt: string;
  status: ItemStatus;
  /** Free-text answer, truncated — only for answered text items. */
  answer?: string;
}

export interface LessonReport {
  weekLabel: string;
  day: string;
  durationMinutes: number;
  /** 0-100, or null when the lesson has no embedded (trackable) video. */
  videoPercent: number | null;
  flashcards: { reviewed: number; total: number };
  quiz: { correct: number; answered: number; total: number; items: ReportItem[] } | null;
  /** "Go further" resources ticked off, or null when the lesson doesn't require them. */
  resources: { done: number; total: number } | null;
  practice: { done: number; correct: number; gradable: number; total: number; items: ReportItem[] } | null;
}

export interface ReportSummary {
  overallPercent: number;
  missing: string[];
}

const clip = (text: string, max: number) => {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat;
};
export const clipPrompt = (text: string) => clip(text, 70);
export const clipAnswer = (text: string) => clip(text, 90);

/** Each applicable step counts equally; overall = average completion across them. */
export function summariseReport(r: LessonReport): ReportSummary {
  const parts: { name: string; frac: number; detail: string }[] = [];
  if (r.videoPercent !== null) {
    parts.push({ name: "video", frac: Math.min(100, r.videoPercent) / 100, detail: `video watched ${Math.round(r.videoPercent)}%` });
  }
  if (r.flashcards.total > 0) {
    parts.push({
      name: "flashcards",
      frac: r.flashcards.reviewed / r.flashcards.total,
      detail: `flashcards ${r.flashcards.reviewed}/${r.flashcards.total}`,
    });
  }
  if (r.quiz && r.quiz.total > 0) {
    parts.push({ name: "quiz", frac: r.quiz.answered / r.quiz.total, detail: `quiz answered ${r.quiz.answered}/${r.quiz.total}` });
  }
  if (r.resources && r.resources.total > 0) {
    parts.push({ name: "resources", frac: r.resources.done / r.resources.total, detail: `resources ticked ${r.resources.done}/${r.resources.total}` });
  }
  if (r.practice && r.practice.total > 0) {
    parts.push({ name: "practice", frac: r.practice.done / r.practice.total, detail: `practice answered ${r.practice.done}/${r.practice.total}` });
  }
  if (parts.length === 0) return { overallPercent: 100, missing: [] };
  const overallPercent = Math.round((parts.reduce((s, p) => s + p.frac, 0) / parts.length) * 100);
  return { overallPercent, missing: parts.filter((p) => p.frac < 1).map((p) => p.detail) };
}

export function overallVerdict(name: string, s: ReportSummary): string {
  const todo = s.missing.length > 0 ? ` Still to do: ${s.missing.join("; ")}.` : "";
  if (s.overallPercent >= 100) return `${name} completed 100% of the process. Well done!`;
  if (s.overallPercent >= 75) return `${name} has not completed 100% — ${s.overallPercent}% done, nearly there.${todo}`;
  if (s.overallPercent >= 50) return `${name} completed only ${s.overallPercent}% of the process and needs to go back and finish it.${todo}`;
  return `${name} is still being lax, having completed only ${s.overallPercent}% of the process.${todo}`;
}

const ICON: Record<ItemStatus, string> = { correct: "✅", incorrect: "❌", answered: "✍️", skipped: "⬜" };

/** Plain-text (unescaped) message body; the caller escapes Telegram Markdown per line as needed. */
export function formatParentReport(studentName: string, topic: string, r: LessonReport): string[] {
  const s = summariseReport(r);
  const video = r.videoPercent === null ? "n/a" : `${Math.round(r.videoPercent)}%`;
  const flash =
    r.flashcards.total === 0 ? "n/a" : `${r.flashcards.reviewed > 0 ? "Yes" : "No"} (${r.flashcards.reviewed}/${r.flashcards.total})`;
  const quiz = r.quiz ? `${r.quiz.correct}/${r.quiz.total}` : "n/a";
  const practice = r.practice ? `${r.practice.done}/${r.practice.total}` : "n/a";
  const summaryLine = [
    `Finished in ${r.durationMinutes} min`,
    `Video: ${video}`,
    `Flashcards: ${flash}`,
    `Quiz: ${quiz}`,
    ...(r.resources ? [`Resources: ${r.resources.done}/${r.resources.total}`] : []),
    `Practice: ${practice}`,
  ].join(" | ");

  const lines: string[] = [
    `🎓 ${studentName} — ${r.weekLabel} · ${r.day}`,
    `📝 ${topic}`,
    "",
    summaryLine,
    `📊 Completion: ${s.overallPercent}%`,
  ];

  if (r.quiz && r.quiz.items.length > 0) {
    lines.push("", `Concept check (${r.quiz.correct}/${r.quiz.total} correct):`);
    for (const it of r.quiz.items) lines.push(`${ICON[it.status]} Q${it.n}. ${it.prompt}`);
  }
  if (r.practice && r.practice.items.length > 0) {
    const graded = r.practice.gradable > 0 ? ` — ${r.practice.correct}/${r.practice.gradable} auto-checked correct` : "";
    lines.push("", `Practice (${r.practice.done}/${r.practice.total} answered${graded}):`);
    for (const it of r.practice.items) {
      lines.push(`${ICON[it.status]} ${it.n}. ${it.prompt}`);
      if (it.answer) lines.push(`   → ${it.answer}`);
    }
  }
  lines.push("", `Overall: ${overallVerdict(studentName, s)}`);
  return lines;
}

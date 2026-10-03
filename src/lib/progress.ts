import type { Badge, LessonAttempt, WeakTopic } from "@/types/progress";

const WEAK_ACCURACY_THRESHOLD = 0.7;

export function completedLessonIds(attempts: LessonAttempt[]): Set<string> {
  return new Set(attempts.map((a) => a.lessonId));
}

/** Consecutive days (including today) with at least one completed lesson. */
export function computeStreak(attempts: LessonAttempt[]): number {
  if (attempts.length === 0) return 0;

  const days = new Set(attempts.map((a) => a.dateISO.slice(0, 10)));
  const cursor = new Date();
  const todayKey = cursor.toISOString().slice(0, 10);
  if (!days.has(todayKey)) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  let streak = 0;
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

/** Latest quiz result per topic, filtered to below-threshold accuracy. */
export function computeWeakTopics(attempts: LessonAttempt[], limit = 5): WeakTopic[] {
  const latestByTopic = new Map<string, LessonAttempt>();
  for (const a of [...attempts].sort((x, y) => x.dateISO.localeCompare(y.dateISO))) {
    latestByTopic.set(a.topic, a);
  }

  return Array.from(latestByTopic.values())
    .filter((a) => a.quiz && a.quiz.total > 0 && a.quiz.correct / a.quiz.total < WEAK_ACCURACY_THRESHOLD)
    .map((a) => ({
      topic: a.topic,
      subject: a.subject,
      accuracyPercent: Math.round((a.quiz!.correct / a.quiz!.total) * 100),
      dateISO: a.dateISO,
    }))
    .sort((x, y) => x.accuracyPercent - y.accuracyPercent)
    .slice(0, limit);
}

/** Human-readable notes for the most recent sessions, newest first — fed into the tutor prompt. */
export function buildPerformanceNotes(attempts: LessonAttempt[], limit = 3): string[] {
  return [...attempts]
    .sort((a, b) => b.dateISO.localeCompare(a.dateISO))
    .slice(0, limit)
    .map((a) => {
      const date = new Date(a.dateISO);
      const dateLabel = Number.isNaN(date.getTime())
        ? a.dateISO
        : date.toLocaleDateString("en-NZ", { weekday: "long", month: "short", day: "numeric" });
      const quizPart =
        a.quiz && a.quiz.total > 0
          ? ` — scored ${a.quiz.correct}/${a.quiz.total} (${Math.round((a.quiz.correct / a.quiz.total) * 100)}%) on the quiz`
          : "";
      return `${dateLabel}: ${a.topic} (${a.subject})${quizPart}.`;
    });
}

interface BadgeDef extends Badge {
  check: (attempts: LessonAttempt[]) => boolean;
}

const BADGE_DEFS: BadgeDef[] = [
  {
    id: "first-steps",
    label: "First Steps",
    description: "Completed your first lesson.",
    check: (a) => a.length >= 1,
  },
  {
    id: "rising-star",
    label: "Rising Star",
    description: "Completed 5 lessons.",
    check: (a) => completedLessonIds(a).size >= 5,
  },
  {
    id: "dedicated-learner",
    label: "Dedicated Learner",
    description: "Completed 10 lessons.",
    check: (a) => completedLessonIds(a).size >= 10,
  },
  {
    id: "quiz-whiz",
    label: "Quiz Whiz",
    description: "Scored 100% on a quiz.",
    check: (a) => a.some((x) => !!x.quiz && x.quiz.total > 0 && x.quiz.correct === x.quiz.total),
  },
  {
    id: "streak-3",
    label: "3-Day Streak",
    description: "Learned 3 days in a row.",
    check: (a) => computeStreak(a) >= 3,
  },
  {
    id: "streak-7",
    label: "7-Day Streak",
    description: "Learned 7 days in a row.",
    check: (a) => computeStreak(a) >= 7,
  },
];

/** 10 XP per completed session, +2 per correct quiz answer, +1 per flashcard reviewed. */
export function computeXP(attempts: LessonAttempt[]): number {
  return attempts.reduce(
    (total, a) => total + 10 + (a.quiz?.correct ?? 0) * 2 + a.flashcardsReviewed,
    0
  );
}

export function computeBadges(attempts: LessonAttempt[]): Badge[] {
  return BADGE_DEFS.filter((b) => b.check(attempts)).map(({ id, label, description }) => ({
    id,
    label,
    description,
  }));
}

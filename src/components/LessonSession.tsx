"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Coffee,
  Languages,
  Lightbulb,
  ListChecks,
  Lock,
  NotebookPen,
  Sparkles,
} from "lucide-react";
import VideoEmbed from "./VideoEmbed";
import MultipleChoiceCard from "./MultipleChoiceCard";
import FlashcardDeck from "./FlashcardDeck";
import CountdownTimer from "./CountdownTimer";
import TextAnswerField from "./TextAnswerField";
import WorksheetA4 from "./WorksheetA4";
import PrintableWorksheet from "./PrintableWorksheet";
import VietnamPaper from "./VietnamPaper";
import PrintableBankExercises from "./PrintableBankExercises";
import PrintWorksheetButton from "./PrintWorksheetButton";
import GradedExerciseField from "./GradedExerciseField";
import MathText from "./MathText";
import TutorChat from "./TutorChat";
import ExerciseChatBox from "./tutor/ExerciseChatBox";
import Scratchpad, { type ScratchpadHandle } from "./Scratchpad";
import NaturalNumberLine from "./visuals/NaturalNumberLine";
import SentenceDiagram from "./visuals/SentenceDiagram";
import OperationsStaircase from "./visuals/OperationsStaircase";
import PeelBuilder from "./visuals/PeelBuilder";
import SetsPlaceValueBuilder from "./visuals/SetsPlaceValueBuilder";
import BedmasSimulator from "./visuals/BedmasSimulator";
import RobotCodeExplorer from "./visuals/RobotCodeExplorer";
import CompoundSentenceModel from "./visuals/CompoundSentenceModel";
import ConditionalsSimulator from "./visuals/ConditionalsSimulator";
import ApostropheSimulator from "./visuals/ApostropheSimulator";
import FunctionSimulator from "./visuals/FunctionSimulator";
import VoiceSimulator from "./visuals/VoiceSimulator";
import LoopTracerSimulator from "./visuals/LoopTracerSimulator";
import SimulatorCard from "./lesson/SimulatorCard";
import MediaLinks from "./lesson/MediaLinks";
import PracticeOnlineCard from "./lesson/PracticeOnlineCard";
import LessonFigure from "./lesson/LessonFigure";
import PracticeScore from "./lesson/PracticeScore";
import PrintableResources from "./lesson/PrintableResources";
import VirtualLabSection from "./lesson/VirtualLabSection";
import OpenCheckCard from "./lesson/OpenCheckCard";
import { extractYouTubeId } from "@/lib/youtube";
import { clipAnswer, clipPrompt, type LessonReport, type ReportItem } from "@/lib/lessonReport";
import { clearLessonDraft, loadLessonDraft, saveLessonDraft, type LessonDraft } from "@/lib/lessonDraft";
import { getBankExercisesForLesson, splitBankExercises } from "@/lib/bankExercises";
import { canStartConceptCheck, missingRequirements } from "@/lib/unlockGate";
import type { Lesson } from "@/types/curriculum";
import type { LessonAttempt } from "@/types/progress";
import type { TutorIntroResponseBody } from "@/types/tutor";
import { useProgressStore } from "@/store/progressStore";
import { buildPerformanceNotes, computeBadges, computeStreak, computeWeakTopics, computeXP } from "@/lib/progress";
import { useEffectiveParentSettings } from "@/lib/useParentSettings";
import { useRequireActiveStudent } from "@/lib/useActiveStudent";
import { localizeLesson } from "@/lib/localizeLesson";
import { useLocale, useT, type DictionaryKey } from "@/lib/i18n";

const STAGES = ["intro", "concept-check", "break", "practice", "signoff"] as const;
type Stage = (typeof STAGES)[number];

const STAGE_LABEL_KEY: Record<Stage, DictionaryKey> = {
  intro: "stageIntro",
  "concept-check": "stageConceptCheck",
  break: "stageBreak",
  practice: "stagePractice",
  signoff: "stageSignoff",
};

/** Raw English stage labels — sent to the AI/Supabase as context metadata, not shown in the UI. */
const STAGE_LABEL_EN: Record<Stage, string> = {
  intro: "Introduction",
  "concept-check": "Concept Check",
  break: "Break",
  practice: "Practice",
  signoff: "Sign-off",
};

/** Loads this student's saved in-progress work for the lesson (after the persisted active student
 *  hydrates on the client) before mounting the session, so every stage's local state can start
 *  from the saved values — a disconnect / refresh resumes instead of restarting. */
export default function LessonSession({ lesson }: { lesson: Lesson }) {
  const student = useRequireActiveStudent();
  const key = student ? `${student.id}:${lesson.id}` : null;
  const [loaded, setLoaded] = useState<{ key: string; draft: LessonDraft | null } | null>(null);

  useEffect(() => {
    if (!student || !key) return;
    setLoaded({ key, draft: loadLessonDraft(student.id, lesson.id) }); // eslint-disable-line react-hooks/set-state-in-effect -- client-only localStorage read, can't happen during SSR
  }, [student, key, lesson.id]);

  if (!key || loaded?.key !== key) return null;
  return <LessonSessionInner key={key} lesson={lesson} draft={loaded.draft} />;
}

function LessonSessionInner({ lesson, draft }: { lesson: Lesson; draft: LessonDraft | null }) {
  const locale = useLocale();
  const t = useT();
  const displayLesson = useMemo(() => localizeLesson(lesson, locale), [lesson, locale]);
  // Absent for lessons without a Visual Model card — the card and glossary are then skipped.
  const visualModel = displayLesson.visualModel;
  const hasMediaCards = Boolean(lesson.media?.some((m) => m.verification !== undefined));
  // Today's practice questions, for the Socratic AI chat's context — prompts/options only, never
  // the data that would hand over an answer (correctIndex, explanation, sampleAnswer).
  const exercisesForChat = useMemo(() => {
    const practice = displayLesson.practice;
    return practice.kind === "textbook"
      ? practice.items.map((item) => ({ prompt: item.prompt }))
      : practice.worksheet.problems.map((p) => ({ prompt: p.prompt }));
  }, [displayLesson]);
  // Digitized exercises for this lesson's own week/day (see src/data/curriculum_exercises.ts) —
  // these carry real hints/answerKey, unlike lesson.practice's hand-authored items. Enough of the
  // auto-gradable ones are pulled into the interactive practice stage below to reach
  // MIN_PRACTICE_QUESTIONS total (see splitBankExercises); the rest stay print-only.
  const bankExercises = useMemo(
    () => getBankExercisesForLesson(lesson.week, lesson.day, lesson.session),
    [lesson.week, lesson.day, lesson.session]
  );
  const existingPracticeCount =
    displayLesson.practice.kind === "worksheet"
      ? displayLesson.practice.worksheet.problems.length
      : displayLesson.practice.items.length;
  const { practiceBankExercises, printBankExercises } = useMemo(
    () => splitBankExercises(bankExercises, existingPracticeCount),
    [bankExercises, existingPracticeCount]
  );
  const [stage, setStage] = useState<Stage>(draft?.stage ?? "intro");
  const [finished, setFinished] = useState(false);
  /** null until the finish request returns; false means the Telegram message to the parents failed. */
  const [parentNotified, setParentNotified] = useState<boolean | null>(null);
  const [mcCorrect, setMcCorrect] = useState<Record<string, boolean>>(draft?.mcCorrect ?? {});
  const [mcSelected, setMcSelected] = useState<Record<string, number>>(draft?.mcSelected ?? {});
  const [reviewedCards, setReviewedCards] = useState<Set<string>>(new Set(draft?.reviewedCards ?? []));
  const [flashcardIndex, setFlashcardIndex] = useState(draft?.flashcardIndex ?? 0);
  const [graded, setGraded] = useState<NonNullable<LessonDraft["graded"]>>(draft?.graded ?? {});
  const [answers, setAnswers] = useState<Record<string, string>>(draft?.answers ?? {});
  const [resourcesDone, setResourcesDone] = useState<Set<string>>(new Set(draft?.resourcesDone ?? []));
  const [simulatorEngaged, setSimulatorEngaged] = useState(Boolean(draft?.simulatorEngaged));
  const [videoInitial] = useState(() => ({
    maxReached: draft?.videoMax ?? { en: 0, vi: 0 },
    watched: draft?.videoWatchedByLang ?? { en: false, vi: false },
  }));
  const videoStateRef = useRef(videoInitial);
  const [tutorGreeting, setTutorGreeting] = useState<string | null>(null);
  const [tutorLoading, setTutorLoading] = useState(false);
  const startedAt = useRef<number | null>(null);
  const greetingFetchedForLesson = useRef<string | null>(null);
  const activeStudent = useRequireActiveStudent();
  const recordCompletion = useProgressStore((s) => s.recordCompletion);
  const attemptsByStudent = useProgressStore((s) => s.attemptsByStudent);
  const attempts = activeStudent ? (attemptsByStudent[activeStudent.id] ?? []) : [];
  const videoWatchPercentRef = useRef(draft?.videoPercent ?? 0);
  const visualModelOpenedRef = useRef(!lesson.visualModel?.interactive);
  const scratchpadRef = useRef<ScratchpadHandle>(null);
  const { videoWatchThreshold } = useEffectiveParentSettings(activeStudent?.id ?? null);

  // Lessons with no real video (coming-soon placeholders) never gate progress on watch time.
  const hasVideo = Boolean(extractYouTubeId(lesson.video.videoUrlEn) || extractYouTubeId(lesson.video.videoUrlVi));
  const [videoWatched, setVideoWatched] = useState(!hasVideo || Boolean(draft?.videoWatched));

  // The most recent past attempt at THIS lesson, if any — lets a returning student see their
  // completed progress (and freely revisit every stage) instead of the session resetting to a
  // locked, from-scratch state every time they reopen an already-finished lesson.
  const priorAttempt = useMemo(() => {
    const matches = attempts.filter((a) => a.lessonId === lesson.id);
    if (matches.length === 0) return null;
    return matches.reduce((latest, a) => (a.dateISO > latest.dateISO ? a : latest));
  }, [attempts, lesson.id]);

  // `attempts` hydrates from localStorage asynchronously (see the tutor-greeting effect below for
  // the same caveat), so this can't be a lazy useState initializer — it has to react once the
  // prior attempt actually shows up, applied only once per lesson visit.
  const appliedPriorAttemptForLesson = useRef<string | null>(null);
  useEffect(() => {
    if (!priorAttempt || appliedPriorAttemptForLesson.current === lesson.id) return;
    appliedPriorAttemptForLesson.current = lesson.id;
    setVideoWatched(true);
    if (priorAttempt.answers) setAnswers(priorAttempt.answers);
  }, [priorAttempt, lesson.id]);

  useEffect(() => {
    // The intro stage (where the visual model renders) is always shown first, so reaching it at
    // all counts as "opened" for this telemetry — this is a presence signal, not a dwell-time one.
    if (lesson.visualModel?.interactive) visualModelOpenedRef.current = true;
  }, [lesson.visualModel?.interactive]);

  useEffect(() => {
    startedAt.current = Date.now() - (draft?.elapsedMs ?? 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // Zustand's persist middleware hydrates from localStorage asynchronously, so `attempts`
    // starts empty on mount and updates a tick later — wait for that before deciding there's
    // nothing to reference, and only fetch once per lesson once we do.
    if (greetingFetchedForLesson.current === lesson.id) return;

    const performanceNotes = buildPerformanceNotes(attempts);
    const weakTopics = computeWeakTopics(attempts).map((w) => w.topic);
    if (performanceNotes.length === 0 && weakTopics.length === 0) return;

    greetingFetchedForLesson.current = lesson.id;
    let cancelled = false;

    async function fetchGreeting() {
      setTutorLoading(true);
      try {
        const res = await fetch("/api/tutor-intro", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentName: activeStudent?.name,
            gradeLevel: activeStudent?.gradeLevel,
            locale,
            lessonTitle: lesson.title,
            subject: lesson.subject,
            learningIntentions: lesson.learningIntentions,
            performanceNotes,
            weakTopics,
          }),
        });
        const data = (await res.json()) as TutorIntroResponseBody;
        if (!cancelled && data.success && data.message) {
          setTutorGreeting(data.message);
        }
      } catch {
        // Silently fall back to the static greeting below.
      } finally {
        if (!cancelled) setTutorLoading(false);
      }
    }

    fetchGreeting();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id, attempts]);

  // Autosave everything the student has done so far. Skipped once the lesson is finished (the
  // completed attempt takes over) or when revisiting an already-completed lesson.
  const finishedRef = useRef(false);
  const latestRef = useRef<() => void>(() => {});
  const persist = () => {
    if (!activeStudent || finishedRef.current || finished || priorAttempt) return;
    saveLessonDraft(activeStudent.id, lesson.id, {
      stage: stage === "signoff" ? "practice" : stage,
      mcSelected,
      mcCorrect,
      reviewedCards: [...reviewedCards],
      flashcardIndex,
      answers,
      graded,
      resourcesDone: [...resourcesDone],
      videoWatched,
      simulatorEngaged,
      videoPercent: videoWatchPercentRef.current,
      videoMax: videoStateRef.current.maxReached,
      videoWatchedByLang: videoStateRef.current.watched,
      elapsedMs: Date.now() - (startedAt.current ?? Date.now()),
      savedAt: Date.now(),
    });
  };
  useEffect(() => {
    latestRef.current = persist; // always the closure over the latest state
  });
  useEffect(() => {
    latestRef.current();
  }, [stage, mcSelected, mcCorrect, reviewedCards, flashcardIndex, answers, graded, videoWatched, simulatorEngaged, resourcesDone, finished, priorAttempt]);
  useEffect(() => {
    // Also flush when the tab is hidden / closed, so the last few seconds of work aren't lost.
    const flush = () => latestRef.current();
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", flush);
    };
  }, []);

  const stageIndex = STAGES.indexOf(stage);

  // Lessons flagged requireResources keep the Concept Check locked until every "Go further" item
  // is ticked; a lesson already completed once is never re-locked.
  const resources = lesson.externalResources ?? [];
  const gateResources = Boolean(lesson.requireResources) && resources.length > 0;
  const resourcesComplete =
    !gateResources || Boolean(priorAttempt) || resources.every((r) => resourcesDone.has(r.url));
  // A simulator only gates the Concept Check on lessons flagged `requireSimulator` that actually
  // have one the student can use (a built-in lab, or an external simulator with a real URL).
  const simulatorRequired =
    Boolean(lesson.requireSimulator) &&
    Boolean(lesson.virtualLab || (lesson.simulator?.kind === "external" && lesson.simulator.url));
  const gateInputs = {
    hasVideo,
    videoWatched,
    simulatorRequired,
    simulatorEngaged,
    resourcesComplete: resourcesComplete || !gateResources,
    completedBefore: Boolean(priorAttempt),
  };
  const conceptCheckUnlocked = canStartConceptCheck(gateInputs);
  const gateMissing = missingRequirements(gateInputs);
  function toggleResource(url: string) {
    setResourcesDone((prev) => {
      const next = new Set(prev);
      if (next.has(url)) next.delete(url);
      else next.add(url);
      return next;
    });
  }

  function goTo(next: Stage) {
    setStage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const quiz = useMemo(() => {
    const total = lesson.conceptCheck.multipleChoice.length;
    if (total === 0) return null;
    const correct = Object.values(mcCorrect).filter(Boolean).length;
    return { correct, total };
  }, [mcCorrect, lesson.conceptCheck.multipleChoice.length]);

  // Step-by-step breakdown for the parent's Telegram message (see src/lib/lessonReport.ts).
  // Built from the English lesson data so the message reads the same whatever the UI language.
  function buildReport(durationMinutes: number): LessonReport {
    const mcItems: ReportItem[] = lesson.conceptCheck.multipleChoice.map((q, i) => ({
      n: i + 1,
      prompt: clipPrompt(q.prompt),
      status: q.id in mcCorrect ? (mcCorrect[q.id] ? "correct" : "incorrect") : "skipped",
    }));
    const practiceItems: ReportItem[] = [];
    let gradable = 0;
    let practiceCorrect = 0;
    if (lesson.practice.kind === "textbook") {
      for (const item of lesson.practice.items) {
        const n = practiceItems.length + 1;
        if (item.options && item.correctIndex != null) {
          gradable++;
          const answered = item.id in mcSelected;
          const ok = answers[item.id] === "✔ Correct";
          if (ok) practiceCorrect++;
          practiceItems.push({ n, prompt: clipPrompt(item.prompt), status: !answered ? "skipped" : ok ? "correct" : "incorrect" });
        } else {
          const text = (answers[item.id] ?? "").trim();
          practiceItems.push({
            n,
            prompt: clipPrompt(item.prompt),
            status: text ? "answered" : "skipped",
            answer: text ? clipAnswer(text) : undefined,
          });
        }
      }
    }
    for (const item of practiceBankExercises) {
      const g = graded[item.id];
      gradable++;
      if (g?.result === "correct") practiceCorrect++;
      practiceItems.push({
        n: practiceItems.length + 1,
        prompt: clipPrompt(item.worksheetData?.questionEn ?? ""),
        status:
          g?.result === "correct" ? "correct" : g?.result === "incorrect" ? "incorrect" : g?.value?.trim() ? "answered" : "skipped",
        answer: g?.value?.trim() ? clipAnswer(g.value) : undefined,
      });
    }
    return {
      weekLabel: lesson.weekLabel,
      day: lesson.day,
      durationMinutes,
      videoPercent: hasVideo ? Math.round(videoWatchPercentRef.current) : null,
      flashcards: { reviewed: reviewedCards.size, total: lesson.conceptCheck.flashcards.length },
      quiz: mcItems.length
        ? {
            correct: mcItems.filter((i) => i.status === "correct").length,
            answered: mcItems.filter((i) => i.status !== "skipped").length,
            total: mcItems.length,
            items: mcItems,
          }
        : null,
      resources: gateResources ? { done: resources.filter((r) => resourcesDone.has(r.url)).length, total: resources.length } : null,
      practice: practiceItems.length
        ? {
            done: practiceItems.filter((i) => i.status !== "skipped").length,
            correct: practiceCorrect,
            gradable,
            total: practiceItems.length,
            items: practiceItems,
          }
        : null,
    };
  }

  function handleFinishSession() {
    if (!activeStudent) return;
    finishedRef.current = true;
    clearLessonDraft(activeStudent.id, lesson.id);
    const elapsedMs = Date.now() - (startedAt.current ?? Date.now());
    const now = new Date();
    const onSchedule = now.toLocaleDateString("en-NZ", { weekday: "long" }) === lesson.day;
    const scratchpadDataUrl = scratchpadRef.current?.getSnapshot() ?? undefined;
    const report = buildReport(Math.max(1, Math.round(elapsedMs / 60000)));
    const newAttempt: LessonAttempt = {
      lessonId: lesson.id,
      dateISO: now.toISOString(),
      subject: lesson.subject,
      topic: lesson.title,
      moduleId: lesson.moduleId,
      quiz,
      flashcardsReviewed: reviewedCards.size,
      durationMinutes: Math.max(1, Math.round(elapsedMs / 60000)),
      // undefined (not 0) when there is no trackable video, so dashboards skip it in watch averages.
      videoWatchPercent: hasVideo ? videoWatchPercentRef.current : undefined,
      visualModelOpened: visualModelOpenedRef.current,
      simulatorEngaged: simulatorRequired ? simulatorEngaged : undefined,
      onSchedule,
      // No parent PIN sign-off any more — finishing is the confirmation.
      signedOff: true,
      answers,
      scratchpadDataUrl,
    };
    recordCompletion(activeStudent.id, newAttempt);
    setFinished(true);
    setStage("signoff");
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Tell the parents on Telegram and mirror the completion to the cloud, so Done status
    // survives a different device/browser logging in (see /api/progress/complete).
    const allAttempts = [...attempts.filter((a) => a.lessonId !== lesson.id || a.dateISO.slice(0, 10) !== newAttempt.dateISO.slice(0, 10)), newAttempt];
    fetch("/api/progress/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId: activeStudent.id,
        studentName: activeStudent.name,
        lessonId: newAttempt.lessonId,
        dateISO: newAttempt.dateISO,
        subject: newAttempt.subject,
        topic: newAttempt.topic,
        quiz: newAttempt.quiz,
        flashcardsReviewed: newAttempt.flashcardsReviewed,
        durationMinutes: newAttempt.durationMinutes,
        videoWatchPercent: newAttempt.videoWatchPercent,
        visualModelOpened: newAttempt.visualModelOpened,
        simulatorEngaged: newAttempt.simulatorEngaged,
        onSchedule: newAttempt.onSchedule,
        answers: newAttempt.answers,
        scratchpadDataUrl: newAttempt.scratchpadDataUrl,
        report,
        progress: {
          xp: computeXP(allAttempts),
          streak: computeStreak(allAttempts),
          badges: computeBadges(allAttempts).map((b) => b.id),
          weakTopics: computeWeakTopics(allAttempts).map((w) => w.topic),
          performanceNotes: buildPerformanceNotes(allAttempts),
        },
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setParentNotified(Boolean(data?.parentNotified)))
      .catch(() => setParentNotified(false));
  }

  if (!activeStudent) return null;

  return (
    <div className="mx-auto max-w-3xl" lang={locale}>
      <div className="print:hidden mb-6">
        <Link
          href="/student"
          className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-4 w-4" /> {t("lessonBackToTimetable")}
        </Link>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 dark:text-slate-500">
          {STAGES.map((s, i) => (
            <span key={s} className="flex items-center gap-2">
              {/* A lesson already completed before unlocks free navigation to every real stage
                  (not just backward from wherever this fresh page load happens to land) — "signoff"
                  has no content section of its own, so it's never directly clickable. */}
              {s !== "signoff" && (priorAttempt ? i !== stageIndex : i < stageIndex) ? (
                <button
                  type="button"
                  onClick={() => goTo(s)}
                  aria-label={`${t("lessonReviewStage")}: ${t(STAGE_LABEL_KEY[s])}`}
                  className="cursor-pointer rounded-full bg-sky-100 px-2.5 py-1 text-sky-700 transition hover:bg-sky-200 dark:bg-sky-500/20 dark:text-sky-300 dark:hover:bg-sky-500/30"
                >
                  {t(STAGE_LABEL_KEY[s])}
                </button>
              ) : (
                <span
                  className={`rounded-full px-2.5 py-1 ${
                    i === stageIndex
                      ? "bg-sky-600 font-semibold text-white dark:bg-sky-500 dark:text-slate-950"
                      : "bg-slate-100 text-slate-500 dark:bg-slate-900/80 dark:text-slate-400 dark:ring-1 dark:ring-inset dark:ring-slate-800"
                  }`}
                >
                  {t(STAGE_LABEL_KEY[s])}
                </span>
              )}
              {i < STAGES.length - 1 && <span className="text-slate-300 dark:text-slate-600">→</span>}
            </span>
          ))}
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">{displayLesson.title}</h1>
        <p className="mt-1 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {lesson.day} · {lesson.weekLabel} · {lesson.subject}
        </p>

        {priorAttempt && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50/90 p-3 text-sm text-emerald-800 backdrop-blur-md dark:border-emerald-500/30 dark:bg-emerald-950/60 dark:text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <p>
              {t("lessonAlreadyCompletedPrefix")}{" "}
              {new Date(priorAttempt.dateISO).toLocaleDateString(locale === "vi" ? "vi-VN" : "en-NZ", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
              {priorAttempt.quiz && priorAttempt.quiz.total > 0 && (
                <>
                  {" "}
                  · {t("lessonAlreadyCompletedScore")}: {priorAttempt.quiz.correct}/{priorAttempt.quiz.total}
                </>
              )}
              <br />
              <span className="text-emerald-700/80 dark:text-emerald-300/80">{t("lessonAlreadyCompletedHint")}</span>
            </p>
          </div>
        )}
      </div>

      {stage === "intro" && (
        <section className="space-y-6">
          <div className="rounded-2xl border border-sky-200/80 bg-sky-50/90 p-5 text-sky-950 backdrop-blur-md dark:border-sky-500/25 dark:bg-slate-900/80 dark:text-slate-100">
            <p className="flex items-center gap-2 font-semibold text-sky-900 dark:text-sky-300">
              <Sparkles className="h-4 w-4 text-sky-600 dark:text-sky-400" /> {t("lessonTutorSays")}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-sky-950/90 dark:text-slate-200">
              {locale === "vi" ? (
                <>
                  Con đã sẵn sàng học chưa, {activeStudent.name}? Hôm nay chúng ta học về{" "}
                  <strong className="text-sky-950 dark:text-white">{displayLesson.title}</strong>.
                  {displayLesson.learningIntentions.length > 0 && " Chúng ta sẽ cùng tìm hiểu:"}
                </>
              ) : (
                <>
                  Are you ready to start learning today, {activeStudent.name}? Today is about{" "}
                  <strong className="text-sky-950 dark:text-white">{displayLesson.title}</strong>.
                  {displayLesson.learningIntentions.length > 0 && " We are going to walk through:"}
                </>
              )}
            </p>
            {displayLesson.learningIntentions.length > 0 && (
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-relaxed text-sky-950/90 dark:text-slate-300">
                {displayLesson.learningIntentions.map((li) => (
                  <li key={li}>
                    <MathText text={li} />
                  </li>
                ))}
              </ul>
            )}
            {lesson.video.durationMinutes > 0 && (
              <p className="mt-2 text-sm leading-relaxed text-sky-900/90 dark:text-slate-300">
                {t("lessonVideoIntroPrefix")} {lesson.video.durationMinutes} {t("lessonVideoIntroSuffix")}{" "}
                {t("lessonVideoHint")}
              </p>
            )}

            {tutorLoading && (
              <p className="mt-3 text-xs italic text-sky-700/70 dark:text-sky-300/70">{t("lessonTutorThinking")}</p>
            )}
            {tutorGreeting && (
              <p className="mt-3 rounded-lg bg-white/70 p-3 text-sm italic leading-relaxed text-sky-950 dark:bg-slate-800/80 dark:text-sky-200">
                &ldquo;{tutorGreeting}&rdquo;
              </p>
            )}
          </div>

          {/* Video tabs (lessons whose media carry verification notes) sit right after the tutor's
              greeting; other lessons keep their "More videos" list further down. */}
          {hasMediaCards && displayLesson.media && <MediaLinks media={displayLesson.media} locale={locale} />}

          {displayLesson.conceptBrief && (
            <div className="surface-card rounded-2xl p-5">
              <p className="mb-2 flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
                <Lightbulb className="h-4 w-4 text-amber-500 dark:text-amber-400" aria-hidden /> {t("lessonConceptBrief")}
              </p>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <MathText text={displayLesson.conceptBrief} />
              </p>
            </div>
          )}

          {/* A lesson with no embedded video but curated video cards (see MediaLinks) skips the
              "Video coming soon" placeholder — its videos are listed further down. */}
          {(hasVideo || lesson.video.externalUrl || !hasMediaCards) && (
          <VideoEmbed
            video={lesson.video}
            onWatchedChange={setVideoWatched}
            onProgressPercent={(percent) => {
              videoWatchPercentRef.current = Math.max(videoWatchPercentRef.current, percent);
            }}
            initialState={videoInitial}
            onStateChange={(state) => {
              videoStateRef.current = state;
              latestRef.current();
            }}
            watchThresholdPercent={videoWatchThreshold}
            preferredLang={locale}
          />
          )}

          {visualModel && (
          <div className="surface-card rounded-2xl p-5">
            <p className="mb-2 flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
              <BookMarked className="h-4 w-4 text-sky-600 dark:text-sky-400" /> {t("lessonVisualModel")}
            </p>
            <div className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {/* Line by line: MathText renders $...$ as KaTeX but collapses newlines. */}
              {visualModel.description.split("\n").map((line, i) => (
                <span key={i} className="block min-h-[1em]">
                  <MathText text={line} />
                </span>
              ))}
            </div>
            {visualModel.images && visualModel.images.length > 0 && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {visualModel.images.map((image) => (
                  <LessonFigure key={image.src} image={image} />
                ))}
              </div>
            )}
            {visualModel.interactive?.kind === "number-line" && (
              <div className="mt-4">
                <NaturalNumberLine
                  max={visualModel.interactive.max}
                  highlighted={visualModel.interactive.highlighted}
                  caption={visualModel.interactive.caption}
                />
              </div>
            )}
            {visualModel.interactive?.kind === "sentence-diagram" && (
              <div className="mt-4">
                <SentenceDiagram visual={visualModel.interactive} glossary={visualModel.glossary} />
              </div>
            )}
            {visualModel.interactive?.kind === "bedmas-staircase" && (
              <div className="mt-4">
                <OperationsStaircase visual={visualModel.interactive} />
              </div>
            )}
            {visualModel.interactive?.kind === "peel-builder" && (
              <div className="mt-4">
                <PeelBuilder />
              </div>
            )}
            {visualModel.interactive?.kind === "sets-place-value-builder" && (
              <div className="mt-4">
                <SetsPlaceValueBuilder />
              </div>
            )}
            {visualModel.interactive?.kind === "bedmas-simulator" && (
              <div className="mt-4">
                <BedmasSimulator />
              </div>
            )}
            {visualModel.interactive?.kind === "robot-code-explorer" && (
              <div className="mt-4">
                <RobotCodeExplorer />
              </div>
            )}
            {visualModel.interactive?.kind === "compound-sentence-model" && (
              <div className="mt-4">
                <CompoundSentenceModel />
              </div>
            )}
            {visualModel.interactive?.kind === "conditionals-simulator" && (
              <div className="mt-4">
                <ConditionalsSimulator />
              </div>
            )}
            {visualModel.interactive?.kind === "apostrophe-simulator" && (
              <div className="mt-4">
                <ApostropheSimulator />
              </div>
            )}
            {visualModel.interactive?.kind === "function-simulator" && (
              <div className="mt-4">
                <FunctionSimulator />
              </div>
            )}
            {visualModel.interactive?.kind === "voice-simulator" && (
              <div className="mt-4">
                <VoiceSimulator />
              </div>
            )}
            {visualModel.interactive?.kind === "loop-tracer" && (
              <div className="mt-4">
                <LoopTracerSimulator />
              </div>
            )}
          </div>
          )}

          {displayLesson.virtualLab && (
            <VirtualLabSection lab={displayLesson.virtualLab} locale={locale} onEngaged={() => setSimulatorEngaged(true)} />
          )}

          {!hasMediaCards && displayLesson.media && <MediaLinks media={displayLesson.media} locale={locale} />}

          {lesson.simulator && (
            <SimulatorCard
              simulator={lesson.simulator}
              locale={locale}
              onEngaged={lesson.requireSimulator ? () => setSimulatorEngaged(true) : undefined}
            />
          )}

          {lesson.links?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener"
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
            >
              {locale === "vi" && link.labelVi ? link.labelVi : link.label}
            </a>
          ))}

          {lesson.externalResources && lesson.externalResources.length > 0 && (
            <div className="surface-card rounded-2xl p-5">
              <p className="mb-1 font-semibold text-slate-900 dark:text-slate-100">Go further (free resources)</p>
              {gateResources && (
                <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">
                  Open each one, then tick it when you&apos;re done ({resources.filter((r) => resourcesDone.has(r.url)).length}/
                  {resources.length}). The Concept Check unlocks when all are ticked.
                </p>
              )}
              <ul className="space-y-2">
                {lesson.externalResources.map((res) => (
                  <li key={res.url} className="flex items-start gap-3">
                    {gateResources && (
                      <input
                        type="checkbox"
                        checked={resourcesDone.has(res.url)}
                        onChange={() => toggleResource(res.url)}
                        aria-label={`Done: ${res.label}`}
                        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-sky-600"
                      />
                    )}
                    <div>
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-sky-700 hover:underline dark:text-sky-400"
                      >
                        {res.label}
                      </a>
                      {res.description && <p className="text-sm text-slate-500 dark:text-slate-400">{res.description}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {visualModel && visualModel.glossary.length > 0 && (
            <div className="surface-card rounded-2xl p-5">
              <p className="mb-3 flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
                <Languages className="h-4 w-4 text-sky-600 dark:text-sky-400" /> {t("lessonGlossary")}
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {visualModel.glossary.map((term) => (
                  <div key={term.en} className="rounded-lg bg-slate-50 p-3 text-sm dark:bg-slate-800/70">
                    <p className="font-semibold text-slate-800 dark:text-slate-100">
                      {term.en}
                      {term.vi && <span className="font-normal text-slate-400 dark:text-slate-400"> / {term.vi}</span>}
                    </p>
                    {term.note && <p className="mt-0.5 text-slate-500 dark:text-slate-300">{term.note}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          <TutorChat
            studentId={activeStudent.id}
            studentName={activeStudent.name}
            gradeLevel={activeStudent.gradeLevel}
            lessonId={lesson.id}
            lessonTitle={lesson.title}
            subject={lesson.subject}
            learningIntentions={lesson.learningIntentions}
            stage={STAGE_LABEL_EN.intro}
          />

          {!conceptCheckUnlocked && (
            <div
              className="rounded-xl border border-slate-200 bg-slate-50/90 p-3 text-sm text-slate-700 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300"
              role="status"
            >
              <p className="mb-1 font-semibold text-slate-900 dark:text-slate-100">{t("lessonGateTitle")}</p>
              <ul className="space-y-1">
                {(
                  [
                    ["video", t("lessonGateVideo").replace("{pct}", String(videoWatchThreshold))],
                    ["simulator", t("lessonGateSimulator")],
                    ["resources", t("lessonGateResources")],
                  ] as const
                )
                  .filter(([key]) => gateMissing.includes(key))
                  .map(([key, label]) => (
                    <li key={key} className="flex items-center gap-2">
                      <Lock className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" aria-hidden /> {label}
                    </li>
                  ))}
              </ul>
            </div>
          )}

          <button
            type="button"
            onClick={() => goTo("concept-check")}
            disabled={!conceptCheckUnlocked}
            title={conceptCheckUnlocked ? undefined : t("lessonGateLocked")}
            className="flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:hover:bg-slate-300 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
          >
            {conceptCheckUnlocked ? (
              <>
                {t("lessonReadyForQuiz")} <ArrowRight className="h-4 w-4" />
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" /> {t("lessonGateLocked")}
              </>
            )}
          </button>
        </section>
      )}

      {stage === "concept-check" && (
        <section className="space-y-6">
          {displayLesson.conceptCheck.multipleChoice.length > 0 && (
            <div className="space-y-4">
              <p className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
                <ListChecks className="h-4 w-4 text-sky-600 dark:text-sky-400" /> {t("lessonQuickQuiz")}
              </p>
              {displayLesson.conceptCheck.multipleChoice.map((item, i) => (
                <MultipleChoiceCard
                  key={item.id}
                  item={item}
                  index={i}
                  total={displayLesson.conceptCheck.multipleChoice.length}
                  initialSelected={mcSelected[item.id]}
                  onAnswered={(correct, optionIndex) => {
                    setMcCorrect((prev) => ({ ...prev, [item.id]: correct }));
                    setMcSelected((prev) => ({ ...prev, [item.id]: optionIndex }));
                  }}
                />
              ))}
            </div>
          )}

          {displayLesson.conceptCheck.flashcards.length > 0 && (
            <div>
              <p className="mb-3 font-semibold text-slate-900 dark:text-slate-100">{t("lessonFlashcards")}</p>
              <FlashcardDeck
                cards={displayLesson.conceptCheck.flashcards}
                onReviewed={(id) => setReviewedCards((prev) => new Set(prev).add(id))}
                initialIndex={flashcardIndex}
                onIndexChange={setFlashcardIndex}
              />
            </div>
          )}

          {(displayLesson.conceptCheck.openChecks?.length ?? 0) > 0 && (
            <div className="space-y-3">
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                {locale === "vi" ? "Tự kiểm tra" : "Think it through"}
              </p>
              {displayLesson.conceptCheck.openChecks!.map((item) => (
                <OpenCheckCard key={item.id} item={item} locale={locale} />
              ))}
            </div>
          )}

          {displayLesson.conceptCheck.multipleChoice.length === 0 &&
            displayLesson.conceptCheck.flashcards.length === 0 &&
            (displayLesson.conceptCheck.openChecks?.length ?? 0) === 0 && (
            <p className="text-sm text-slate-500 dark:text-slate-400">{t("lessonConceptCheckMissing")}</p>
          )}

          <button
            type="button"
            onClick={() => goTo("break")}
            className="flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            {t("lessonTakeBreak")} <Coffee className="h-4 w-4" />
          </button>
        </section>
      )}

      {stage === "break" && (
        <section className="space-y-6">
          <CountdownTimer minutes={lesson.breakMinutes} />
          <button
            type="button"
            onClick={() => goTo("practice")}
            className="flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            {t("lessonContinuePractice")} <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      )}

      {stage === "practice" && (
        <section className="space-y-6">
          {displayLesson.practice.kind === "worksheet" ? (
            <>
              {/* On-screen preview only — print:hidden so it never shows up alongside PrintableWorksheet below. */}
              <div className="print:hidden space-y-4">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
                    <NotebookPen className="h-4 w-4 text-sky-600 dark:text-sky-400" /> {t("lessonPrintableWorksheet")}
                  </p>
                  <PrintWorksheetButton />
                </div>
                <WorksheetA4 worksheet={displayLesson.practice.worksheet} studentName={activeStudent.name} />
              </div>
              {/* The actual print target — invisible on screen, only rendered by the browser's print engine. */}
              <PrintableWorksheet worksheet={displayLesson.practice.worksheet} studentName={activeStudent.name} />
            </>
          ) : (
            <div className="print:hidden space-y-4">
              {(displayLesson.practice.textbookName || displayLesson.practice.description) && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-4 text-amber-900 backdrop-blur-md dark:border-amber-500/30 dark:bg-amber-950/50 dark:text-amber-100">
                {displayLesson.practice.textbookName && (
                  <p className="font-semibold leading-relaxed">
                    {t("workbookBannerOpen")} <strong>{displayLesson.practice.textbookName}</strong>{" "}
                    {t("workbookBannerToPage")} <strong>{displayLesson.practice.pageNumber}</strong>{" "}
                    {t("workbookBannerComplete")} <strong>{displayLesson.practice.exerciseNumber}</strong>.
                  </p>
                )}
                {displayLesson.practice.description && (
                  <p
                    className={
                      displayLesson.practice.textbookName
                        ? "mt-2 text-sm text-amber-800 dark:text-amber-200/90"
                        : "text-sm text-amber-800 dark:text-amber-200/90"
                    }
                  >
                    <MathText text={displayLesson.practice.description} />
                  </p>
                )}
              </div>
              )}
              {displayLesson.practice.printables && displayLesson.practice.printables.length > 0 && (
                <PrintableResources resources={displayLesson.practice.printables} locale={locale} />
              )}
              {displayLesson.practice.onlineLinks && displayLesson.practice.onlineLinks.length > 0 && (
                <PracticeOnlineCard links={displayLesson.practice.onlineLinks} locale={locale} />
              )}
              {displayLesson.practice.showScore && displayLesson.practice.items.length > 0 && (
                <div className="sticky top-2 z-10">
                  <PracticeScore items={displayLesson.practice.items} selected={mcSelected} />
                </div>
              )}
              {displayLesson.practice.items.length === 0 ? (
                !displayLesson.practice.onlineLinks?.length &&
                !displayLesson.practice.printables?.length && (
                  <p className="text-sm text-slate-500 dark:text-slate-400">{t("lessonPracticeMissing")}</p>
                )
              ) : (
                <div className="space-y-3">
                  {displayLesson.practice.items.map((item, i) => (
                    <div key={item.id} className="space-y-2">
                      {item.options && item.correctIndex != null ? (
                        <MultipleChoiceCard
                          item={{
                            id: item.id,
                            prompt: item.prompt,
                            options: item.options,
                            correctIndex: item.correctIndex,
                            explanation: item.explanation ?? "",
                            hint: item.hint,
                            image: item.image,
                          }}
                          solution={item.solution}
                          wrongAnswerNote={item.wrongAnswerNote}
                          index={i}
                          total={displayLesson.practice.kind === "textbook" ? displayLesson.practice.items.length : 0}
                          initialSelected={mcSelected[item.id]}
                          onAnswered={(correct, optionIndex) => {
                            setMcSelected((prev) => ({ ...prev, [item.id]: optionIndex }));
                            setAnswers((prev) => ({ ...prev, [item.id]: correct ? "✔ Correct" : "✘ Incorrect" }));
                          }}
                        />
                      ) : (
                        <TextAnswerField
                          item={item}
                          index={i}
                          value={answers[item.id] ?? ""}
                          onChange={(value) => setAnswers((prev) => ({ ...prev, [item.id]: value }))}
                        />
                      )}
                      {/* The surrounding div's `key={item.id}` is what gives each exercise its
                          own from-scratch chat on remount — see ExerciseChatBox's doc comment. */}
                      <ExerciseChatBox
                        exerciseId={item.id}
                        questionEn={item.prompt}
                        answerKey={item.options && item.correctIndex != null ? item.options[item.correctIndex] : item.sampleAnswer}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* One-page A4 Vietnam-curriculum question paper (maths lessons). Printed alone via target="paper". */}
          {displayLesson.practice.kind === "textbook" && displayLesson.practice.printableWorksheet && (
            <>
              <div className="print:hidden space-y-3">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
                    <NotebookPen className="h-4 w-4 text-sky-600 dark:text-sky-400" /> {t("printableTestTitle")}
                  </p>
                  <PrintWorksheetButton target="paper" />
                </div>
                <VietnamPaper
                  mode="screen"
                  worksheet={displayLesson.practice.printableWorksheet}
                  studentName={activeStudent.name}
                />
              </div>
              <VietnamPaper
                mode="print"
                worksheet={displayLesson.practice.printableWorksheet}
                studentName={activeStudent.name}
              />
            </>
          )}

          {practiceBankExercises.length > 0 && (
            <div className="print:hidden space-y-3">
              <p className="font-semibold text-slate-900 dark:text-slate-100">{t("lessonExtraPracticeTitle")}</p>
              <div className="space-y-3">
                {practiceBankExercises.map((item, i) => (
                  <GradedExerciseField
                    key={item.id}
                    item={item}
                    index={existingPracticeCount + i}
                    initial={graded[item.id]}
                    onChange={(state) => setGraded((prev) => ({ ...prev, [item.id]: state }))}
                  />
                ))}
              </div>
            </div>
          )}

          {printBankExercises.length > 0 && (
            <>
              <div className="surface-card print:hidden space-y-3 rounded-2xl p-4">
                <p className="font-semibold text-slate-900 dark:text-slate-100">{t("lessonBankExercisesTitle")}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  <strong>{printBankExercises.length}</strong> {t("lessonBankExercisesPrintIntro")}
                </p>
                <PrintWorksheetButton label={t("printMorePractice")} target="bank" />
              </div>
              <PrintableBankExercises exercises={printBankExercises} studentName={activeStudent.name} />
            </>
          )}

          <Scratchpad ref={scratchpadRef} />

          <TutorChat
            studentId={activeStudent.id}
            studentName={activeStudent.name}
            gradeLevel={activeStudent.gradeLevel}
            lessonId={lesson.id}
            lessonTitle={lesson.title}
            subject={lesson.subject}
            learningIntentions={lesson.learningIntentions}
            stage={STAGE_LABEL_EN.practice}
            exercises={exercisesForChat}
          />

          <button
            type="button"
            onClick={handleFinishSession}
            className="print:hidden flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
          >
            <CheckCircle2 className="h-4 w-4" /> {t("lessonFinishSession")}
          </button>
        </section>
      )}

      {finished && (
        <section className="print:hidden rounded-2xl border border-emerald-200 bg-emerald-50/90 p-6 text-center backdrop-blur-md dark:border-emerald-500/30 dark:bg-emerald-950/60">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
          <p className="mt-2 text-lg font-bold text-emerald-900 dark:text-emerald-100">
            {t("lessonGreatWork")} {activeStudent.name}!
          </p>
          <p className="text-sm text-emerald-700 dark:text-emerald-300">
            {parentNotified === false ? t("lessonFinishedNotifyFailed") : t("lessonFinishedNotified")}
          </p>
          <Link
            href="/student"
            className="mt-4 inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
          >
            {t("lessonBackToTimetable")}
          </Link>
        </section>
      )}
    </div>
  );
}

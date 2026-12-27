"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Circle, FileText, Languages, ListChecks, Printer, Video } from "lucide-react";
import { getLessonsForWeek, WEEK_META } from "@/data/curriculum";
import { useLocaleStore } from "@/store/localeStore";
import { DUAL_CURRICULUM_BANK, type ExerciseItem } from "@/data/curriculum_exercises";
import { getBankExercisesForLesson, splitBankExercises } from "@/lib/bankExercises";
import { formatBookRefLabel } from "@/lib/formatBookRef";
import { getWeekDateRange, lessonDayKey, resolveCurrentWeek } from "@/lib/weeks";
import { useWeekStore } from "@/store/weekStore";
import { useParentViewStore } from "@/store/parentViewStore";
import { useProgressStore } from "@/store/progressStore";
import WeekSelector from "@/components/WeekSelector";
import { extractYouTubeId } from "@/lib/youtube";
import MathText from "@/components/MathText";
import WorksheetA4 from "@/components/WorksheetA4";
import NaturalNumberLine from "@/components/visuals/NaturalNumberLine";
import SentenceDiagram from "@/components/visuals/SentenceDiagram";
import OperationsStaircase from "@/components/visuals/OperationsStaircase";
import PeelBuilder from "@/components/visuals/PeelBuilder";
import SetsPlaceValueBuilder from "@/components/visuals/SetsPlaceValueBuilder";
import BedmasSimulator from "@/components/visuals/BedmasSimulator";
import RobotCodeExplorer from "@/components/visuals/RobotCodeExplorer";
import CompoundSentenceModel from "@/components/visuals/CompoundSentenceModel";
import ConditionalsSimulator from "@/components/visuals/ConditionalsSimulator";
import ApostropheSimulator from "@/components/visuals/ApostropheSimulator";
import FunctionSimulator from "@/components/visuals/FunctionSimulator";
import VoiceSimulator from "@/components/visuals/VoiceSimulator";
import LoopTracerSimulator from "@/components/visuals/LoopTracerSimulator";
import PracticeOnlineCard from "@/components/lesson/PracticeOnlineCard";
import LessonFigure from "@/components/lesson/LessonFigure";
import PrintableResources from "@/components/lesson/PrintableResources";
import { virtualLabUrl } from "@/lib/virtualLab";
import { localizeLesson } from "@/lib/localizeLesson";
import type { Lesson } from "@/types/curriculum";

/** The 5 weekday slots the DUAL_CURRICULUM_BANK is keyed by (week-N-day-M). */
const BANK_DAYS = [1, 2, 3, 4, 5] as const;
const DAY_LABELS: Record<number, string> = {
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
};
const DAY_LABELS_VI: Record<number, string> = {
  1: "Thứ Hai",
  2: "Thứ Ba",
  3: "Thứ Tư",
  4: "Thứ Năm",
  5: "Thứ Sáu",
};

/**
 * Parent-facing unified week view. Renders a full-width detail pane for the selected week.
 * Works for every week: weeks with hand-written Lesson objects show the full lesson view,
 * while weeks that only have DUAL_CURRICULUM_BANK entries show the seeded NZ Start Up Maths
 * references and SGK Vietnam exercises for that day.
 */
function WeekBankPanel({ week }: { week: number }) {
  const locale = useLocaleStore((s) => s.locale);
  const isVi = locale === "vi";
  const weekMeta = WEEK_META.find((w) => w.week === week);
  const videos = weekMeta?.videos;
  const [videoLang, setVideoLang] = useState<"en" | "vi">("en");
  const [videoError, setVideoError] = useState(false);
  // Best-effort oEmbed availability probe (see /api/curate-video). `null` = still checking.
  const [videoAvailable, setVideoAvailable] = useState<boolean | null>(null);
  const activeVideoId = videos ? (videoLang === "en" ? videos.en : videos.vi) : null;
  const showConceptFallback = !activeVideoId || videoError || videoAvailable === false;

  // Probe the active week video's embeddability whenever the language (and thus the id) changes.
  useEffect(() => {
    if (!activeVideoId) {
      setVideoAvailable(null);
      return;
    }
    let cancelled = false;
    setVideoAvailable(null);
    fetch(`/api/curate-video?videoId=${encodeURIComponent(activeVideoId)}`)
      .then((res) => (res.ok ? (res.json() as Promise<{ available?: boolean }>) : null))
      .then((data) => {
        if (!cancelled) setVideoAvailable(data?.available ?? true);
      })
      .catch(() => {
        if (!cancelled) setVideoAvailable(true);
      });
    return () => {
      cancelled = true;
    };
  }, [activeVideoId]);

  // Auto-translated Vietnamese text, keyed by exercise id (or the English question text when an
  // exercise has no id). Populated lazily from /api/translate-exercise for exercises that have no
  // hand-authored `questionVi`, and cached in localStorage so we only pay for each translation once.
  const [autoTranslations, setAutoTranslations] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isVi) return;

    const missing = BANK_DAYS.flatMap((day) => DUAL_CURRICULUM_BANK[`week-${week}-day-${day}`] ?? []).filter(
      (item) => item.worksheetData && !item.worksheetData.questionVi
    );
    if (missing.length === 0) return;

    let cancelled = false;

    (async () => {
      for (const item of missing) {
        const questionEn = item.worksheetData?.questionEn;
        if (!questionEn) continue;
        const key = item.id || questionEn;

        // Already translated in this session, or cached from a previous visit.
        if (autoTranslations[key]) continue;
        const cached = typeof window !== "undefined" ? window.localStorage.getItem(`trans_${key}`) : null;
        if (cached) {
          if (!cancelled) setAutoTranslations((prev) => (prev[key] ? prev : { ...prev, [key]: cached }));
          continue;
        }

        try {
          const res = await fetch("/api/translate-exercise", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: questionEn }),
          });
          if (!res.ok) continue;
          const data: { translated?: string } = await res.json();
          const translated = data.translated?.trim();
          if (!translated || cancelled) continue;
          setAutoTranslations((prev) => ({ ...prev, [key]: translated }));
          window.localStorage.setItem(`trans_${key}`, translated);
        } catch {
          // Best-effort: on failure we simply fall back to the English text at render time.
        }
      }
    })();

    return () => {
      cancelled = true;
    };
    // `autoTranslations` is intentionally omitted: it's read as a "already done?" guard, and
    // including it would re-run the effect after every single translation lands.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVi, week]);

  return (
    <div className="flex flex-col w-full gap-8">
      {/* 1) Breadcrumb & Title */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          {isVi ? `Tuần ${week}` : `Week ${week}`}
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-900">
          {weekMeta ? (isVi ? weekMeta.titleVi : weekMeta.title) : isVi ? `Tuần ${week}` : `Week ${week}`}
        </h2>
        {weekMeta && (
          <p className="mt-1 text-sm text-slate-500">{isVi ? weekMeta.themeVi : weekMeta.theme}</p>
        )}
      </div>

      {/* 2) Key Objectives */}
      {weekMeta && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="mb-2 font-semibold text-slate-800">
            {isVi ? "Mục Tiêu Chính" : "Key Objectives"}
          </p>
          <p className="text-sm text-slate-600">{isVi ? weekMeta.themeVi : weekMeta.theme}</p>
        </section>
      )}

      {/* 3) Video Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <p className="mb-1 flex items-center gap-1.5 font-semibold text-slate-800">
          <Video className="h-4 w-4 text-indigo-600" />
          {isVi ? "Video Bài Giảng" : "Lesson Video"}
        </p>
        {videos ? (
          <>
            <div className="mb-2 flex gap-2">
              <button
                type="button"
                onClick={() => setVideoLang("en")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  videoLang === "en" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                🇬🇧 English Video
              </button>
              <button
                type="button"
                onClick={() => setVideoLang("vi")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  videoLang === "vi" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                🇻🇳 Video Tiếng Việt
              </button>
            </div>
            {activeVideoId && videoAvailable !== false && !videoError && (
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200">
                <iframe
                  key={activeVideoId}
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${activeVideoId}?rel=0`}
                  title="Weekly concept video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  onError={() => setVideoError(true)}
                />
              </div>
            )}
            {activeVideoId && (videoAvailable === false || videoError) && (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4">
                <p className="mb-2 text-sm font-semibold text-slate-700">
                  {isVi ? "Tóm Tắt Kiến Thức Cốt Lõi" : "Core Concept Summary"}
                </p>
                <p className="mb-2 text-sm text-slate-600">
                  {isVi
                    ? "Video đang được cập nhật. Bạn có thể mở xem trực tiếp tại YouTube hoặc tham khảo tóm tắt kiến thức bên dưới."
                    : "The video is being updated. You can open it directly on YouTube or review the concept summary below."}
                </p>
                {weekMeta && (
                  <p className="mb-3 text-sm font-medium text-slate-700">
                    {isVi ? weekMeta.titleVi : weekMeta.title} — {isVi ? weekMeta.themeVi : weekMeta.theme}
                  </p>
                )}
                <a
                  href={`https://www.youtube.com/watch?v=${activeVideoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  {isVi ? "Xem bài giảng trên YouTube ↗" : "Watch the lesson on YouTube ↗"}
                </a>
              </div>
            )}
            {activeVideoId && videoAvailable !== false && !videoError && (
              <a
                href={`https://www.youtube.com/watch?v=${activeVideoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs font-semibold text-indigo-600 hover:underline"
              >
                {isVi ? "Xem trực tiếp trên YouTube ↗" : "Watch directly on YouTube ↗"}
              </a>
            )}
          </>
        ) : (
          <p className="text-sm text-slate-500">
            {isVi ? "Chưa có video cho tuần này." : "No video configured for this week yet."}
          </p>
        )}
      </section>

      {/* 4) Concept fallback (shown when video is missing or errored) */}
      {showConceptFallback && weekMeta && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="mb-1 font-semibold text-amber-900">
            {isVi ? "Tóm Tắt Kiến Thức Cốt Lõi" : "Core Concept Summary"}
          </p>
          <p className="mb-2 text-sm text-amber-800">
            {isVi
              ? "Video bài giảng đang được đồng bộ. Xem tóm tắt kiến thức cốt lõi dưới đây hoặc mở hướng dẫn trong Sách Bài Tập."
              : "The lesson video is being synced. Review the core concept summary below, or open the guidance in the Workbook."}
          </p>
          <p className="text-sm font-medium text-amber-900">
            {isVi ? weekMeta.titleVi : weekMeta.title} — {isVi ? weekMeta.themeVi : weekMeta.theme}
          </p>
        </section>
      )}

      {/* 5) Daily Practice Sections */}
      <div className="space-y-6">
        {BANK_DAYS.map((day) => {
          const dayItems = DUAL_CURRICULUM_BANK[`week-${week}-day-${day}`] ?? [];
          return (
            <section key={day} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="flex items-center gap-1.5 font-semibold text-slate-800">
                  <FileText className="h-4 w-4 text-indigo-600" />
                  {isVi ? DAY_LABELS_VI[day] : DAY_LABELS[day]}
                </p>
              </div>
              {dayItems.length === 0 ? (
                <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
                  {isVi ? "Tự học & ôn tập củng cố" : "Independent Review & Practice Checkpoint"}
                </p>
              ) : (
                <ol className="space-y-3">
                  {dayItems.map((item, i) => (
                    <li key={item.id} className="rounded-xl border border-slate-100 p-3 text-sm">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                        {item.sourceType === "startup_maths" ? "NZ · Start Up Maths" : "SGK Vietnam"}
                      </p>
                      {item.bookRef && (
                        <p className="mt-1 font-medium text-slate-700">
                          {formatBookRefLabel(item.bookRef)}
                        </p>
                      )}
                      {item.worksheetData && (
                        <div className="mt-1 space-y-1">
                          {/* Use <div> not <p>: MathText renders a block <div> for $$...$$ math,
                              which is invalid inside a <p> and causes a hydration error. */}
                          <div className="space-y-2 leading-relaxed text-slate-800">
                            <span className="font-semibold">{i + 1}.</span>{" "}
                            <MathText
                              text={
                                isVi
                                  ? item.worksheetData.questionVi ||
                                    autoTranslations[item.id || item.worksheetData.questionEn] ||
                                    item.worksheetData.questionEn
                                  : item.worksheetData.questionEn
                              }
                            />
                          </div>
                          <div className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs text-emerald-800">
                            <span className="font-semibold">{isVi ? "Đáp án:" : "Answer:"}</span>{" "}
                            {item.worksheetData.answerKey}
                          </div>
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

function VideoPreview({ lesson }: { lesson: Lesson }) {
  const locale = useLocaleStore((s) => s.locale);
  const isVi = locale === "vi";
  const [lang, setLang] = useState<"en" | "vi">("en");
  const [videoError, setVideoError] = useState(false);
  // Best-effort oEmbed availability probe (see /api/curate-video). `null` = still checking.
  const [available, setAvailable] = useState<boolean | null>(null);
  const idEn = extractYouTubeId(lesson.video.videoUrlEn);
  const idVi = extractYouTubeId(lesson.video.videoUrlVi);
  const activeId = lang === "en" ? idEn : idVi;

  // Probe the active video's embeddability whenever the language (and thus the id) changes.
  useEffect(() => {
    if (!activeId) {
      setAvailable(null);
      return;
    }
    let cancelled = false;
    setAvailable(null);
    fetch(`/api/curate-video?videoId=${encodeURIComponent(activeId)}`)
      .then((res) => (res.ok ? (res.json() as Promise<{ available?: boolean }>) : null))
      .then((data) => {
        if (!cancelled) setAvailable(data?.available ?? true);
      })
      .catch(() => {
        if (!cancelled) setAvailable(true);
      });
    return () => {
      cancelled = true;
    };
  }, [activeId]);

  if (!idEn && !idVi && lesson.video.externalUrl) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
        <p className="font-semibold text-slate-800">{lesson.video.title}</p>
        <a
          href={lesson.video.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          {isVi ? "Xem trên Khan Academy ↗" : "Watch on Khan Academy ↗"}
        </a>
        <p className="mt-2 text-xs text-slate-400">
          {isVi
            ? "Video ngoài (không nhúng được) — không theo dõi thời gian xem."
            : "External video (can't be embedded) — watch time isn't tracked for it."}
        </p>
      </div>
    );
  }

  if (!idEn && !idVi) {
    return (
      <p className="text-sm text-slate-500">
        {isVi ? "Chưa có video cho bài học này." : "No video configured for this lesson yet."}
      </p>
    );
  }

  return (
    <div>
      <div className="mb-2 flex gap-2">
        {idEn && (
          <button
            type="button"
            onClick={() => {
              setLang("en");
              setVideoError(false);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              lang === "en" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            🇬🇧 English Video
          </button>
        )}
        {idVi && (
          <button
            type="button"
            onClick={() => {
              setLang("vi");
              setVideoError(false);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              lang === "vi" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            🇻🇳 Video Tiếng Việt
          </button>
        )}
      </div>
      {activeId && available !== false && !videoError && (
        <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200">
          <iframe
            key={activeId}
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${activeId}`}
            title="Lesson video preview"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            onError={() => setVideoError(true)}
          />
        </div>
      )}
      {activeId && (available === false || videoError) && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4">
          <p className="mb-2 text-sm font-semibold text-slate-700">
            {isVi ? "Tóm Tắt Kiến Thức Cốt Lõi" : "Core Concept Summary"}
          </p>
          <p className="mb-2 text-sm text-slate-600">
            {isVi
              ? "Video đang được cập nhật. Bạn có thể mở xem trực tiếp tại YouTube hoặc tham khảo tóm tắt kiến thức bên dưới."
              : "The video is being updated. You can open it directly on YouTube or review the concept summary below."}
          </p>
          <ul className="mb-3 list-inside list-disc space-y-1 text-sm text-slate-600">
            {(isVi ? lesson.learningIntentionsVi ?? lesson.learningIntentions : lesson.learningIntentions).map((li) => (
              <li key={li}>
                  <MathText text={li} />
                </li>
            ))}
          </ul>
          {lesson.visualModel && (
            <div className="mb-3 rounded-lg bg-white p-2.5 text-sm text-slate-700">
              <MathText
                text={
                  isVi
                    ? lesson.visualModel.descriptionVi ?? lesson.visualModel.description
                    : lesson.visualModel.description
                }
              />
            </div>
          )}
          <a
            href={`https://www.youtube.com/watch?v=${activeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {isVi ? "Xem bài giảng trên YouTube ↗" : "Watch the lesson on YouTube ↗"}
          </a>
        </div>
      )}
      <p className="mt-1 text-xs text-slate-400">
        {isVi
          ? "Chỉ xem trước — không áp dụng giới hạn thời gian xem (phần đó chỉ có trong phiên học của học sinh)."
          : "Preview only — no watch-time gating here (that applies in a student's own session view)."}
      </p>
    </div>
  );
}

/** Shared item markup for both the graded-into-Practice and print-only bank exercise lists below
 *  — `startIndex` continues the numbering on from however many items already precede this list. */
function BankExerciseList({ items, isVi, startIndex }: { items: ExerciseItem[]; isVi: boolean; startIndex: number }) {
  return (
    <ol className="space-y-3">
      {items.map((item, i) => (
        <li key={item.id} className="rounded-xl border border-slate-100 p-3 text-sm">
          {item.bookRef && (
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              {formatBookRefLabel(item.bookRef)}
            </p>
          )}
          {/* Use <div> not <p>: MathText renders a block <div> for $$...$$ math, which is invalid
              inside a <p> and causes a hydration error. */}
          <div className="leading-relaxed text-slate-800">
            <span className="font-semibold">{startIndex + i + 1}.</span>{" "}
            <MathText
              text={isVi ? item.worksheetData!.questionVi ?? item.worksheetData!.questionEn : item.worksheetData!.questionEn}
            />
          </div>
          <div className="mt-2 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs text-emerald-800">
            <span className="font-semibold">{isVi ? "Đáp án:" : "Answer:"}</span> {item.worksheetData!.answerKey}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** A teacher-only diagnostic note (from a lesson's `diagnostic_insight`). */
function TeacherNote({ text, isVi }: { text: string; isVi: boolean }) {
  return (
    <p className="mt-2 rounded-lg bg-violet-50 p-2.5 text-xs text-violet-900">
      <span className="font-semibold">{isVi ? "Chẩn đoán (giáo viên):" : "Diagnostic (teacher):"}</span> {text}
    </p>
  );
}

function LessonDetail({ lesson }: { lesson: Lesson }) {
  const locale = useLocaleStore((s) => s.locale);
  const isVi = locale === "vi";

  const title = isVi ? lesson.titleVi ?? lesson.title : lesson.title;
  const learningIntentions = isVi
    ? lesson.learningIntentionsVi ?? lesson.learningIntentions
    : lesson.learningIntentions;
  // Absent for lessons without a Visual Model card — the section is then skipped.
  const visualModel = lesson.visualModel;
  const visualDescription = visualModel ? (isVi ? visualModel.descriptionVi ?? visualModel.description : visualModel.description) : "";
  const localized = localizeLesson(lesson, locale);
  const teacherOpenChecks = (localized.conceptCheck.openChecks ?? []).filter((c) => c.teacherNote);
  const verifiedMedia = (localized.media ?? []).filter((m) => m.verification !== undefined);
  const bankExercises = getBankExercisesForLesson(lesson.week, lesson.day, lesson.session);
  const existingPracticeCount =
    lesson.practice.kind === "worksheet" ? lesson.practice.worksheet.problems.length : lesson.practice.items.length;
  const { practiceBankExercises, printBankExercises } = splitBankExercises(bankExercises, existingPracticeCount);

  // The student's saved practice answers (synced from the cloud by the Sidebar in parent mode) —
  // only when a real student is picked in the portal's dropdown, not the "Admin" option.
  const selectedStudentId = useParentViewStore((s) => s.selectedStudentId);
  const studentAnswers = useProgressStore((s) => {
    if (!selectedStudentId || selectedStudentId === "admin") return undefined;
    const attempts = s.attemptsByStudent[selectedStudentId] ?? [];
    return [...attempts].reverse().find((a) => a.lessonId === lesson.id);
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          {lesson.day} · {lesson.weekLabel} · {lesson.subject.toUpperCase()}
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-900">{title}</h2>
        <ul className="mt-2 list-inside list-disc text-sm text-slate-600">
          {learningIntentions.map((li) => (
            <li key={li}>
                  <MathText text={li} />
                </li>
          ))}
        </ul>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <p className="mb-2 font-semibold text-slate-800">{isVi ? "Video" : "Video"}</p>
        <VideoPreview lesson={lesson} />
      </section>

      {lesson.externalResources && lesson.externalResources.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="mb-1 font-semibold text-slate-800">Go further (free resources)</p>
          {lesson.requireResources && (
            <p className="mb-2 text-xs text-slate-500">
              {isVi
                ? "Học sinh phải tick từng mục trước khi mở phần Kiểm Tra Khái Niệm."
                : "The student must tick every item before the Concept Check unlocks."}
            </p>
          )}
          <ul className="space-y-1.5">
            {lesson.externalResources.map((res) => (
              <li key={res.url} className="text-sm">
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-indigo-700 hover:underline"
                >
                  {res.label} ↗
                </a>
                {res.description && <span className="text-slate-500"> — {res.description}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {visualModel && (
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <p className="mb-2 font-semibold text-slate-800">{isVi ? "Mô Hình Trực Quan" : "Visual Model"}</p>
        <p className="text-sm text-slate-600">
          <MathText text={visualDescription} />
        </p>
        {localized.visualModel?.images && localized.visualModel?.images.length > 0 && (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {localized.visualModel?.images.map((image) => (
              <LessonFigure key={image.src} image={image} />
            ))}
          </div>
        )}
        {visualModel.interactive?.kind === "number-line" && (
          <div className="mt-3">
            <NaturalNumberLine
              max={visualModel.interactive.max}
              highlighted={visualModel.interactive.highlighted}
              caption={visualModel.interactive.caption}
            />
          </div>
        )}
        {visualModel.interactive?.kind === "sentence-diagram" && (
          <div className="mt-3">
            <SentenceDiagram visual={visualModel.interactive} glossary={visualModel.glossary} />
          </div>
        )}
        {visualModel.interactive?.kind === "bedmas-staircase" && (
          <div className="mt-3">
            <OperationsStaircase visual={visualModel.interactive} />
          </div>
        )}
        {visualModel.interactive?.kind === "peel-builder" && (
          <div className="mt-3">
            <PeelBuilder />
          </div>
        )}
        {visualModel.interactive?.kind === "sets-place-value-builder" && (
          <div className="mt-3">
            <SetsPlaceValueBuilder />
          </div>
        )}
        {visualModel.interactive?.kind === "bedmas-simulator" && (
          <div className="mt-3">
            <BedmasSimulator />
          </div>
        )}
        {visualModel.interactive?.kind === "robot-code-explorer" && (
          <div className="mt-3">
            <RobotCodeExplorer />
          </div>
        )}
        {visualModel.interactive?.kind === "compound-sentence-model" && (
          <div className="mt-3">
            <CompoundSentenceModel />
          </div>
        )}
        {visualModel.interactive?.kind === "conditionals-simulator" && (
          <div className="mt-3">
            <ConditionalsSimulator />
          </div>
        )}
        {visualModel.interactive?.kind === "apostrophe-simulator" && (
          <div className="mt-3">
            <ApostropheSimulator />
          </div>
        )}
        {visualModel.interactive?.kind === "function-simulator" && (
          <div className="mt-3">
            <FunctionSimulator />
          </div>
        )}
        {visualModel.interactive?.kind === "voice-simulator" && (
          <div className="mt-3">
            <VoiceSimulator />
          </div>
        )}
        {visualModel.interactive?.kind === "loop-tracer" && (
          <div className="mt-3">
            <LoopTracerSimulator />
          </div>
        )}
        {visualModel.glossary.length > 0 && (
          <div className="mt-4 border-t border-slate-100 pt-3">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <Languages className="h-3.5 w-3.5" /> {isVi ? "Thuật Ngữ Song Ngữ" : "Bilingual Glossary"}
            </p>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {visualModel.glossary.map((term) => (
                <p key={term.en} className="text-xs text-slate-600">
                  <span className="font-semibold">{term.en}</span>
                  {term.vi && <> / {term.vi}</>}
                  {term.note && <span className="text-slate-400"> — {isVi ? term.noteVi ?? term.note : term.note}</span>}
                </p>
              ))}
            </div>
          </div>
        )}
      </section>
      )}

      {lesson.conceptCheck.flashcards.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="mb-3 font-semibold text-slate-800">
            {isVi ? "Thẻ Ghi Nhớ" : "Flashcards"} ({lesson.conceptCheck.flashcards.length})
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {lesson.conceptCheck.flashcards.map((card) => (
              <div key={card.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm">
                <div className="font-semibold text-slate-800">
                  <MathText text={isVi ? card.frontVi ?? card.front : card.front} />
                </div>
                <div className="mt-1 text-slate-600">
                  → <MathText text={isVi ? card.backVi ?? card.back : card.back} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {lesson.conceptCheck.multipleChoice.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="mb-3 flex items-center gap-1.5 font-semibold text-slate-800">
            <ListChecks className="h-4 w-4 text-indigo-600" /> {isVi ? "Trắc Nghiệm — Đáp Án" : "Quiz — Answer Key"}
          </p>
          <div className="space-y-4">
            {lesson.conceptCheck.multipleChoice.map((item, i) => (
              <div key={item.id} className="rounded-xl border border-slate-100 p-3">
                <p className="text-sm font-medium text-slate-800">
                  {i + 1}. <MathText text={isVi ? item.promptVi ?? item.prompt : item.prompt} />
                </p>
                <div className="mt-2 space-y-1">
                  {item.options.map((opt, oi) => (
                    <p
                      key={oi}
                      className={`flex items-center gap-1.5 text-sm ${
                        oi === item.correctIndex ? "font-semibold text-emerald-700" : "text-slate-500"
                      }`}
                    >
                      {oi === item.correctIndex ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 shrink-0 text-slate-300" />
                      )}
                      <MathText text={opt} />
                    </p>
                  ))}
                </div>
                {item.explanation && (
                  <div className="mt-2 flex items-start gap-1.5 rounded-lg bg-emerald-50 p-2.5 text-sm text-emerald-800">
                    <span className="shrink-0 font-semibold text-emerald-900">
                      {isVi ? "Giải thích:" : "Explanation:"}
                    </span>
                    <MathText text={isVi ? item.explanationVi ?? item.explanation : item.explanation} />
                  </div>
                )}
                {item.teacherNote && <TeacherNote text={isVi ? item.teacherNoteVi ?? item.teacherNote : item.teacherNote} isVi={isVi} />}
              </div>
            ))}
          </div>
        </section>
      )}

      {(teacherOpenChecks.length > 0 || verifiedMedia.length > 0 || localized.virtualLab || localized.teacherResources) && (
        <section className="rounded-2xl border border-violet-200 bg-violet-50/50 p-4">
          <p className="mb-3 font-semibold text-violet-900">
            {isVi ? "Ghi chú cho giáo viên (học sinh không thấy)" : "Teacher notes (hidden from students)"}
          </p>
          {teacherOpenChecks.length > 0 && (
            <div className="space-y-3">
              {teacherOpenChecks.map((item) => (
                <div key={item.id} className="rounded-xl border border-violet-100 bg-white p-3 text-sm">
                  <p className="font-medium text-slate-800">{item.question}</p>
                  <p className="mt-1 text-emerald-800">
                    <span className="font-semibold">{isVi ? "Đáp án mẫu:" : "Model answer:"}</span> {item.answer}
                  </p>
                  <TeacherNote text={isVi ? item.teacherNoteVi ?? item.teacherNote! : item.teacherNote!} isVi={isVi} />
                </div>
              ))}
            </div>
          )}
          {localized.virtualLab && (
            <div className="mt-3 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">
                {isVi ? "Phòng thí nghiệm ảo — đáp án nhiệm vụ" : "Virtual lab — mission answers"}
              </p>
              <a
                href={virtualLabUrl(localized.virtualLab, locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-indigo-700 hover:underline"
              >
                {isVi ? "Mở phòng thí nghiệm ↗" : "Open the lab ↗"}
              </a>
              <ol className="space-y-1.5">
                {localized.virtualLab.missions.map((m) => (
                  <li key={m.id} className="rounded-xl border border-violet-100 bg-white p-3 text-sm">
                    <p className="text-slate-800">
                      <span className="font-semibold">{m.id}.</span> {m.task}
                    </p>
                    <p className="mt-1 text-emerald-800">
                      <span className="font-semibold">{isVi ? "Kết quả mong đợi:" : "Expected:"}</span> {m.expected}
                    </p>
                  </li>
                ))}
              </ol>
              {localized.virtualLab.assumptions && <p className="text-xs text-slate-600">{localized.virtualLab.assumptions}</p>}
            </div>
          )}
          {localized.teacherResources && localized.teacherResources.length > 0 && (
            <div className="mt-3 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">
                {isVi ? "Tài liệu cho giáo viên" : "Teacher resources"}
              </p>
              {localized.teacherResources.map((r) => (
                <div key={r.url} className="rounded-xl border border-violet-100 bg-white p-3 text-sm">
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline">
                    {r.platform}: {r.title} ↗
                  </a>
                  <p className="mt-1 text-xs text-slate-600">{r.note}</p>
                </div>
              ))}
            </div>
          )}
          {verifiedMedia.length > 0 && (
            <div className="mt-3 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">
                {isVi ? "Kiểm chứng video" : "Video verification"}
              </p>
              {verifiedMedia.map((m) => (
                <div key={m.searchQuery} className="rounded-xl border border-violet-100 bg-white p-3 text-sm">
                  <p className="font-semibold text-slate-800">
                    {m.platform}: {m.title}
                  </p>
                  {m.url ? (
                    <a href={m.url} target="_blank" rel="noopener noreferrer" className="break-all text-indigo-700 hover:underline">
                      {m.url}
                    </a>
                  ) : (
                    <p className="text-slate-500">{isVi ? "Chưa có URL — tìm:" : "No URL yet — search:"} {m.searchQuery}</p>
                  )}
                  {m.timestampRange && <p className="text-slate-600">⏱ {m.timestampRange}</p>}
                  <p className="mt-1 text-xs text-slate-600">{m.verification}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <p className="mb-3 flex items-center gap-1.5 font-semibold text-slate-800">
          <FileText className="h-4 w-4 text-indigo-600" /> {isVi ? "Luyện Tập" : "Practice"}
        </p>
        {lesson.practice.kind === "worksheet" ? (
          <div>
            <div className="mb-2 flex justify-end">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <Printer className="h-3.5 w-3.5" /> {isVi ? "In Phiếu A4" : "Print A4 Worksheet"}
              </button>
            </div>
            <WorksheetA4 worksheet={lesson.practice.worksheet} />
          </div>
        ) : (
          <div>
            {lesson.practice.textbookName && (
              <p className="text-sm text-slate-600">
                {lesson.practice.textbookName} — {isVi ? "Trang" : "Page"} {lesson.practice.pageNumber} ·{" "}
                {lesson.practice.exerciseNumber}
              </p>
            )}
            <p className="mt-1 text-sm text-slate-500">
              <MathText
                text={
                  isVi
                    ? lesson.practice.descriptionVi ?? lesson.practice.description
                    : lesson.practice.description
                }
              />
            </p>
            {lesson.practice.printables && lesson.practice.printables.length > 0 && (
              <div className="mt-3">
                <PrintableResources resources={lesson.practice.printables} locale={isVi ? "vi" : "en"} showTeacher />
              </div>
            )}
            {lesson.practice.onlineLinks && lesson.practice.onlineLinks.length > 0 && (
              <div className="mt-3">
                <PracticeOnlineCard links={lesson.practice.onlineLinks} locale={isVi ? "vi" : "en"} />
              </div>
            )}
            <ol className="mt-3 space-y-2">
              {lesson.practice.items.map((item, i) => (
                <li key={item.id} className="text-sm text-slate-700">
                  <span className="font-semibold">{i + 1}.</span>{" "}
                  <MathText text={isVi ? item.promptVi ?? item.prompt : item.prompt} />
                  {studentAnswers && (
                    <div className="mt-1 rounded-lg border border-sky-100 bg-sky-50 px-2.5 py-1.5 text-xs text-sky-900">
                      <span className="font-semibold">{isVi ? "Bài làm của học sinh:" : "Student's answer:"}</span>{" "}
                      {studentAnswers.answers?.[item.id]?.trim() ? (
                        <span className="whitespace-pre-wrap">{studentAnswers.answers[item.id]}</span>
                      ) : (
                        <em className="text-slate-400">{isVi ? "Chưa lưu bài làm." : "No answer saved."}</em>
                      )}
                    </div>
                  )}
                  {item.sampleAnswer && (
                    <span className="ml-2 rounded bg-emerald-50 px-1.5 py-0.5 text-xs text-emerald-700">
                      {isVi ? "Mẫu:" : "Sample:"} {item.sampleAnswer}
                    </span>
                  )}
                  {item.options && (
                    <div className="mt-1.5 space-y-1">
                      {(isVi ? item.optionsVi ?? item.options : item.options).map((opt, oi) => (
                        <div
                          key={oi}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs ${
                            oi === item.correctIndex
                              ? "border-emerald-300 bg-emerald-50 font-semibold text-emerald-800"
                              : "border-slate-100 text-slate-600"
                          }`}
                        >
                          <MathText text={opt} />
                        </div>
                      ))}
                      {item.explanation && (
                        <div className="rounded-lg bg-sky-50 px-2.5 py-1.5 text-xs text-sky-900">
                          <span className="font-semibold">{isVi ? "Giải thích:" : "Explanation:"}</span>{" "}
                          <MathText text={isVi ? item.explanationVi ?? item.explanation : item.explanation} />
                        </div>
                      )}
                      {item.solution && (
                        <div className="rounded-lg bg-sky-50 px-2.5 py-1.5 text-xs text-sky-900">
                          <span className="font-semibold">{isVi ? "Lời giải:" : "Solution:"}</span>{" "}
                          <MathText text={isVi ? item.solutionVi ?? item.solution : item.solution} />
                        </div>
                      )}
                      {item.wrongAnswerNote && (
                        <div className="rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs text-amber-900">
                          <span className="font-semibold">{isVi ? "Phân tích phương án nhiễu:" : "Distractor analysis:"}</span>{" "}
                          <MathText text={isVi ? item.wrongAnswerNoteVi ?? item.wrongAnswerNote : item.wrongAnswerNote} />
                        </div>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>

      {/* Mirrors LessonSession's split exactly: enough auto-gradable bank exercises are pulled
          into the interactive Practice stage to reach 10 questions total (numbered continuing on
          from the lesson's own items above); the rest print onto a separate A4 sheet. Both shown
          here — with answers, since this is the parent-only review panel — so a parent reviewing
          one lesson sees everything the student actually does for it, not just the lesson's own
          hand-authored practice. */}
      {practiceBankExercises.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="mb-3 flex items-center gap-1.5 font-semibold text-slate-800">
            <FileText className="h-4 w-4 text-indigo-600" />
            {isVi ? "Thêm Câu Hỏi Luyện Tập" : "More Practice Questions"} ({practiceBankExercises.length})
          </p>
          <BankExerciseList items={practiceBankExercises} isVi={isVi} startIndex={existingPracticeCount} />
        </section>
      )}

      {printBankExercises.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="mb-3 flex items-center gap-1.5 font-semibold text-slate-800">
            <FileText className="h-4 w-4 text-indigo-600" />
            {isVi ? "Luyện Tập Thêm Để In" : "More Practice (print-only)"} ({printBankExercises.length})
          </p>
          <BankExerciseList items={printBankExercises} isVi={isVi} startIndex={0} />
        </section>
      )}
    </div>
  );
}

export default function CurriculumExplorer({ adminView = false }: { adminView?: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const weekRanges = useMemo(
    () => WEEK_META.map((w) => ({ week: w.week, range: getWeekDateRange(getLessonsForWeek(w.week)) })),
    []
  );
  const currentWeek = useMemo(() => resolveCurrentWeek(weekRanges), [weekRanges]);
  const minWeek = WEEK_META[0]?.week ?? 1;
  // Parents/teachers can inspect every seeded week, not just the student's current week.
  const maxWeek = Math.max(...WEEK_META.map((w) => w.week));

  // Shared with the left Sidebar so both panes stay in lockstep.
  const selectedWeek = useWeekStore((s) => s.selectedWeek);
  const setSelectedWeek = useWeekStore((s) => s.setSelectedWeek);
  const setMaxWeek = useWeekStore((s) => s.setMaxWeek);
  const selectedDay = useWeekStore((s) => s.selectedDay);
  const setSelectedDay = useWeekStore((s) => s.setSelectedDay);

  // Seed the store from `?week=N&day=...` on first mount, then keep the URL in sync as the user navigates.
  useEffect(() => {
    const raw = searchParams.get("week");
    const parsed = raw ? Number.parseInt(raw, 10) : NaN;
    if (Number.isFinite(parsed)) {
      setSelectedWeek(Math.min(maxWeek, Math.max(minWeek, parsed)));
    } else {
      setSelectedWeek(currentWeek);
    }
    const rawDay = searchParams.get("day");
    setSelectedDay(rawDay ? rawDay.toLowerCase() : null);
    setMaxWeek(maxWeek);
    // Only run on mount / when the URL's week/day params change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const weekMatches = params.get("week") === String(selectedWeek);
    const dayMatches = (params.get("day") ?? null) === (selectedDay ?? null);
    if (weekMatches && dayMatches) return;
    params.set("week", String(selectedWeek));
    if (selectedDay) {
      params.set("day", selectedDay);
    } else {
      params.delete("day");
    }
    router.replace(`?${params.toString()}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedWeek, selectedDay]);

  const weekLessons = useMemo(() => getLessonsForWeek(selectedWeek), [selectedWeek]);

  const [selectedId, setSelectedId] = useState(weekLessons[0]?.id ?? "");
  const selected = weekLessons.find((l) => l.id === selectedId) ?? weekLessons[0];

  // Keep the highlighted lesson in sync when the week changes from the sidebar.
  useEffect(() => {
    setSelectedId(getLessonsForWeek(selectedWeek)[0]?.id ?? "");
  }, [selectedWeek]);

  function changeWeek(week: number) {
    const next = Math.min(maxWeek, Math.max(minWeek, week));
    setSelectedWeek(next);
  }

  // Parent-mode day selection: render the full lesson preview in-place (never route to /lesson/[id]).
  const dayLesson = selectedDay
    ? weekLessons.find((l) => lessonDayKey(l) === selectedDay)
    : undefined;

  const locale = useLocaleStore((s) => s.locale);
  const selectedStudentId = useParentViewStore((s) => s.selectedStudentId);
  const studentAttempts = useProgressStore((s) =>
    selectedStudentId && selectedStudentId !== "admin" ? s.attemptsByStudent[selectedStudentId] : undefined
  );
  const weekCompletedCount = useMemo(() => {
    if (!studentAttempts) return undefined;
    const done = new Set(studentAttempts.map((a) => a.lessonId));
    return weekLessons.filter((l) => done.has(l.id)).length;
  }, [studentAttempts, weekLessons]);

  return (
    <div className="space-y-4">
      <WeekSelector
        weeks={WEEK_META}
        selectedWeek={selectedWeek}
        currentWeek={currentWeek}
        onChange={changeWeek}
        maxWeek={maxWeek}
        previewMode={adminView}
        completedCount={weekCompletedCount}
        totalLessons={weekCompletedCount !== undefined ? weekLessons.length : undefined}
      />
      {dayLesson ? (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setSelectedDay(null)}
            className="text-xs font-semibold text-indigo-600 hover:underline"
          >
            ← {locale === "vi" ? "Quay lại tổng quan tuần" : "Back to week overview"}
          </button>
          <LessonDetail lesson={dayLesson} />
        </div>
      ) : (
        <WeekBankPanel week={selectedWeek} />
      )}
    </div>
  );
}

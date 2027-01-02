"use client";

import { useMemo, useState } from "react";
import { BookOpen, Calculator, Sparkles } from "lucide-react";
import { DUAL_CURRICULUM_BANK, EXTRA_PRACTICE_BANK, type ExerciseItem } from "@/data/curriculum_exercises";
import { WEEK_META, getLessonsForWeek } from "@/data/curriculum";
import { useRequireActiveStudent } from "@/lib/useActiveStudent";
import { useT, type DictionaryKey } from "@/lib/i18n";
import WeekSelector from "@/components/WeekSelector";
import TutorChat from "@/components/TutorChat";
import ExerciseCard from "@/components/tutor/ExerciseCard";

const DAY_OPTIONS: { day: 3 | 4; dayName: "Wednesday" | "Thursday"; labelKey: DictionaryKey }[] = [
  { day: 3, dayName: "Wednesday", labelKey: "tutorPageDayWednesday" },
  { day: 4, dayName: "Thursday", labelKey: "tutorPageDayThursday" },
];

type Tab = "core" | "extra-practice";

export default function TutorPage() {
  const activeStudent = useRequireActiveStudent();
  const t = useT();
  const [tab, setTab] = useState<Tab>("core");
  const [selectedWeek, setSelectedWeek] = useState(WEEK_META[0]?.week ?? 1);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null);
  const [selectedTopicKey, setSelectedTopicKey] = useState<string | null>(null);
  const [extraPracticePrompt, setExtraPracticePrompt] = useState<{ item: ExerciseItem; prompt: string } | null>(
    null
  );

  const selectedDay = DAY_OPTIONS[selectedDayIndex];
  const bankKey = `week-${selectedWeek}-day-${selectedDay.day}`;
  // Exclude items with no worksheetData: they have only a bookRef (no digitized question), so
  // ExerciseCard's core variant renders nothing for them — listing them as selectable here would
  // show a blank panel on click instead of a question to work through.
  const coreExercises = (DUAL_CURRICULUM_BANK[bankKey] ?? []).filter((e) => e.worksheetData);
  const selectedExercise = coreExercises.find((e) => e.id === selectedExerciseId) ?? coreExercises[0] ?? null;

  const matchedLesson = useMemo(
    () => getLessonsForWeek(selectedWeek).find((l) => l.subject === "maths" && l.day === selectedDay.dayName),
    [selectedWeek, selectedDay.dayName]
  );

  const topicKeys = useMemo(() => Object.keys(EXTRA_PRACTICE_BANK).sort(), []);
  const selectedTopic = selectedTopicKey ?? topicKeys[0] ?? null;
  const topicItems = selectedTopic ? (EXTRA_PRACTICE_BANK[selectedTopic] ?? []) : [];

  if (!activeStudent) return null;

  return (
    <div className="mx-auto max-w-6xl">
      <section className="mb-6">
        <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sky-600 dark:text-sky-400">
          <Sparkles className="h-4 w-4" /> {t("tutorPageTitle")}
        </p>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t("tutorPageSubtitle")}</p>
      </section>

      <section className="mb-6 flex gap-2">
        <button
          type="button"
          onClick={() => setTab("core")}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            tab === "core"
              ? "bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950"
              : "border border-slate-200 bg-white/85 text-slate-600 hover:bg-white dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-300 dark:hover:bg-slate-800"
          }`}
        >
          <Calculator className="mr-1.5 inline h-4 w-4" /> {t("tutorPageCoreTab")}
        </button>
        <button
          type="button"
          onClick={() => setTab("extra-practice")}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            tab === "extra-practice"
              ? "bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950"
              : "border border-slate-200 bg-white/85 text-slate-600 hover:bg-white dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-300 dark:hover:bg-slate-800"
          }`}
        >
          <BookOpen className="mr-1.5 inline h-4 w-4" /> {t("tutorPageExtraPracticeTab")}
        </button>
      </section>

      {tab === "core" ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,320px)_1fr]">
          <div className="space-y-4">
            <WeekSelector
              weeks={WEEK_META}
              selectedWeek={selectedWeek}
              currentWeek={selectedWeek}
              maxWeek={Math.max(...WEEK_META.map((w) => w.week))}
              previewMode
              onChange={(w) => {
                setSelectedWeek(w);
                setSelectedExerciseId(null);
              }}
            />
            <div className="flex gap-2">
              {DAY_OPTIONS.map((opt, i) => (
                <button
                  key={opt.day}
                  type="button"
                  onClick={() => {
                    setSelectedDayIndex(i);
                    setSelectedExerciseId(null);
                  }}
                  className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    selectedDayIndex === i
                      ? "bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300 dark:ring-1 dark:ring-inset dark:ring-sky-400/30"
                      : "border border-slate-200 bg-white/85 text-slate-500 hover:bg-white dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-400 dark:hover:bg-slate-800"
                  }`}
                >
                  {t(opt.labelKey)}
                </button>
              ))}
            </div>

            {coreExercises.length === 0 ? (
              <p className="surface-card rounded-xl border-dashed p-4 text-sm text-slate-500 dark:text-slate-400">
                {t("tutorPageNoExercises")}
              </p>
            ) : (
              <div className="surface-card max-h-[60vh] space-y-1 overflow-y-auto rounded-xl p-2">
                {coreExercises.map((ex, i) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setSelectedExerciseId(ex.id)}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                      selectedExercise?.id === ex.id
                        ? "bg-slate-900 font-semibold text-white dark:bg-slate-800 dark:text-white dark:ring-1 dark:ring-inset dark:ring-sky-400/35"
                        : "text-slate-600 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    {i + 1}. {ex.bookRef?.unitTitle ?? ex.worksheetData?.questionEn.slice(0, 40) ?? ex.id}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4">
            {selectedExercise ? (
              <>
                <ExerciseCard key={`exercise-${selectedExercise.id}`} variant="core" item={selectedExercise} />
                <TutorChat
                  key={`chat-${selectedExercise.id}`}
                  studentId={activeStudent.id}
                  studentName={activeStudent.name}
                  gradeLevel={activeStudent.gradeLevel}
                  lessonTitle={
                    selectedExercise.bookRef?.unitTitle ??
                    selectedExercise.bookRef?.bookTitle ??
                    `Week ${selectedWeek} ${t(selectedDay.labelKey)}`
                  }
                  subject="maths"
                  learningIntentions={matchedLesson?.learningIntentions ?? []}
                  stage="practice"
                  week={selectedWeek}
                  day={selectedDay.day}
                />
              </>
            ) : (
              <p className="surface-card rounded-2xl border-dashed p-6 text-center text-sm text-slate-500 dark:text-slate-400">
                {t("tutorPageSelectExercise")}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,320px)_1fr]">
          <div className="surface-card space-y-1 rounded-xl p-2">
            {topicKeys.length === 0 ? (
              <p className="p-3 text-sm text-slate-500 dark:text-slate-400">{t("tutorPageNoTopics")}</p>
            ) : (
              topicKeys.map((key) => {
                const first = EXTRA_PRACTICE_BANK[key]?.[0];
                // No unitTitle (e.g. "St Math Start Right"): describe the raw exercises label as
                // what it is rather than showing a bare "1 to 4" as if it were a topic name.
                const label = first?.bookRef?.unitTitle
                  ? first.bookRef.unitTitle
                  : first?.bookRef?.exercises
                    ? `Exercises ${first.bookRef.exercises}`
                    : key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setSelectedTopicKey(key);
                      setExtraPracticePrompt(null);
                    }}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                      selectedTopic === key
                        ? "bg-slate-900 font-semibold text-white dark:bg-slate-800 dark:text-white dark:ring-1 dark:ring-inset dark:ring-sky-400/35"
                        : "text-slate-600 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    {label}
                  </button>
                );
              })
            )}
          </div>

          <div className="space-y-4">
            {topicItems.length === 0 ? (
              <p className="surface-card rounded-2xl border-dashed p-6 text-center text-sm text-slate-500 dark:text-slate-400">
                {t("tutorPageSelectTopic")}
              </p>
            ) : (
              topicItems.map((item) => (
                <ExerciseCard
                  key={`exercise-${item.id}`}
                  variant="extra-practice"
                  item={item}
                  onAskAboutTopic={(prompt) => setExtraPracticePrompt({ item, prompt })}
                />
              ))
            )}

            {extraPracticePrompt && (
              <TutorChat
                key={`chat-${extraPracticePrompt.item.id}`}
                studentId={activeStudent.id}
                studentName={activeStudent.name}
                gradeLevel={activeStudent.gradeLevel}
                lessonTitle={
                  extraPracticePrompt.item.bookRef?.unitTitle ??
                  extraPracticePrompt.item.bookRef?.bookTitle ??
                  t("tutorExtraPracticeReference")
                }
                subject="maths"
                learningIntentions={[]}
                stage="practice"
                exercises={[{ prompt: extraPracticePrompt.prompt }]}
                startOpen
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

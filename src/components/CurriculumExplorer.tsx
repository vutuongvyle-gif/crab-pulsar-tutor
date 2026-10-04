"use client";

import { useState } from "react";
import { DUAL_CURRICULUM_BANK, type ExerciseItem } from "@/data/curriculum_exercises";
import { WEEK_META } from "@/data/curriculum";
import MathText from "@/components/MathText";

const DAYS = [
  { dayIndex: 1, label: "Monday", nameVi: "Thứ Hai" },
  { dayIndex: 2, label: "Tuesday", nameVi: "Thứ Ba" },
  { dayIndex: 3, label: "Wednesday", nameVi: "Thứ Tư" },
  { dayIndex: 4, label: "Thursday", nameVi: "Thứ Năm" },
  { dayIndex: 5, label: "Friday", nameVi: "Thứ Sáu" },
];

const WEEKS = Array.from({ length: 9 }, (_, i) => i + 1);

export default function CurriculumExplorer() {
  const [selectedWeek, setSelectedWeek] = useState<number>(1);

  const weekMeta = WEEK_META.find((w) => w.week === selectedWeek);

  return (
    <div className="space-y-6">
      {/* 1. Week Selector Bar (Weeks 1 to 9) */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200 pb-2">
        {WEEKS.map((w) => {
          const isActive = selectedWeek === w;
          return (
            <button
              key={w}
              type="button"
              onClick={() => setSelectedWeek(w)}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              Week {w}
            </button>
          );
        })}
      </div>

      {/* Week Header */}
      <div className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 md:flex-row md:items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Term 4 · 9-Week Blueprint
          </span>
          <h2 className="mt-0.5 text-xl font-bold text-slate-900">
            Week {selectedWeek}: {weekMeta?.title ?? "Curriculum Track"}
          </h2>
        </div>
        {weekMeta?.theme && (
          <span className="self-start rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 md:self-auto">
            Focus: {weekMeta.theme}
          </span>
        )}
      </div>

      {/* 2. Daily Schedule (Monday to Friday) */}
      <div className="space-y-4">
        {DAYS.map(({ dayIndex, label, nameVi }) => {
          const bankKey = `week-${selectedWeek}-day-${dayIndex}`;
          const exercises: ExerciseItem[] = DUAL_CURRICULUM_BANK[bankKey] ?? [];

          return (
            <div
              key={dayIndex}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              {/* Day Header */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/70 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{label}</span>
                  <span className="text-xs font-medium text-slate-500">({nameVi})</span>
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  {exercises.length} exercise{exercises.length === 1 ? "" : "s"}
                </span>
              </div>

              {/* Day Exercises Container */}
              <div className="space-y-3 p-4">
                {exercises.length === 0 ? (
                  <p className="py-2 text-sm italic text-slate-400">
                    Review, formative self-check, or supplementary practice slot.
                  </p>
                ) : (
                  exercises.map((item, idx) => {
                    const isNZ = item.sourceType === "startup_maths";
                    return (
                      <div
                        key={item.id || idx}
                        className={`rounded-lg border p-3 text-sm ${
                          isNZ ? "border-amber-200 bg-amber-50/60" : "border-sky-200 bg-sky-50/60"
                        }`}
                      >
                        {/* Source Tag */}
                        <div className="mb-1.5 flex items-center justify-between">
                          <span
                            className={`rounded px-2 py-0.5 text-xs font-bold ${
                              isNZ ? "bg-amber-200 text-amber-900" : "bg-sky-200 text-sky-900"
                            }`}
                          >
                            {isNZ ? "Start Up Maths (NZ)" : "SGK Việt Nam (Localized)"}
                          </span>
                          {item.bookRef && (
                            <span className="text-xs font-medium text-amber-800">
                              {item.bookRef.bookTitle}
                              {item.bookRef.page ? ` · Page ${item.bookRef.page}` : ""}
                            </span>
                          )}
                        </div>

                        {/* NZ textbook reference */}
                        {item.bookRef && (
                          <p className="text-slate-700">{item.bookRef.exercises}</p>
                        )}

                        {/* SGK question content */}
                        {item.worksheetData?.questionEn && (
                          <div className="mb-1 font-medium text-slate-800">
                            <MathText text={item.worksheetData.questionEn} />
                          </div>
                        )}

                        {/* KaTeX formula (if present) */}
                        {item.worksheetData?.mathLatex && (
                          <div className="py-1">
                            <MathText text={`$$${item.worksheetData.mathLatex}$$`} />
                          </div>
                        )}

                        {/* Hints */}
                        {item.worksheetData?.hints && item.worksheetData.hints.length > 0 && (
                          <ul className="mt-2 list-disc space-y-0.5 pl-5 text-xs text-slate-500">
                            {item.worksheetData.hints.map((hint, hIdx) => (
                              <li key={hIdx}>
                                <MathText text={hint} />
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Answer key preview for parents */}
                        {item.worksheetData?.answerKey && (
                          <div className="mt-2 flex items-center gap-2 border-t border-slate-200/60 pt-1.5 text-xs text-slate-500">
                            <span className="font-semibold text-slate-700">Answer Key:</span>
                            <code className="rounded border border-slate-200 bg-white/80 px-1.5 py-0.5 font-mono text-slate-800">
                              {item.worksheetData.answerKey}
                            </code>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { useId, useState } from "react";
import { Eye } from "lucide-react";
import { translate } from "@/lib/i18n";
import LessonFigure from "./LessonFigure";
import type { OpenCheckItem } from "@/types/curriculum";
import type { Locale } from "@/store/localeStore";

/**
 * Ungraded "think first, then reveal" check — for questions with no options to auto-grade.
 * `freeText` items get a box to write an answer before revealing the model answer. `teacherNote`
 * is never shown here (it belongs to the parent/teacher view).
 */
export default function OpenCheckCard({ item, locale }: { item: OpenCheckItem; locale: Locale }) {
  const [shown, setShown] = useState(false);
  const [draft, setDraft] = useState("");
  const inputId = useId();
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="text-sm font-medium leading-relaxed text-slate-800">{item.question}</p>
      {item.image && <LessonFigure image={item.image} className="mt-3 max-w-xl" />}
      {item.freeText && (
        <div className="mt-3">
          <label htmlFor={inputId} className="mb-1 block text-xs font-semibold text-slate-700">
            {translate("openCheckYourAnswer", locale)}
          </label>
          <textarea
            id={inputId}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
            className="w-full rounded-xl border-2 border-slate-200 p-3 text-sm text-slate-800 outline-none focus:border-sky-500"
          />
        </div>
      )}
      <div aria-live="polite">
        {shown && (
          <div className="mt-3 space-y-1 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
            {item.freeText && <p className="font-semibold">{translate("openCheckModelLabel", locale)}</p>}
            <p>{item.answer}</p>
            {item.insight && <p className="text-xs text-emerald-700">{item.insight}</p>}
          </div>
        )}
      </div>
      {!shown && (
        <button
          type="button"
          onClick={() => setShown(true)}
          className="mt-3 inline-flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <Eye className="h-4 w-4" aria-hidden />{" "}
          {item.freeText ? translate("openCheckShowModel", locale) : locale === "vi" ? "Xem đáp án" : "Reveal answer"}
        </button>
      )}
    </div>
  );
}

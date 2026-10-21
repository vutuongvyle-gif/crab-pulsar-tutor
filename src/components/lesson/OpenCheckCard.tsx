"use client";

import { useState } from "react";
import { Eye } from "lucide-react";
import type { OpenCheckItem } from "@/types/curriculum";
import type { Locale } from "@/store/localeStore";

/** Ungraded "think first, then reveal" check — for questions with no options to auto-grade. */
export default function OpenCheckCard({ item, locale }: { item: OpenCheckItem; locale: Locale }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="text-sm font-medium leading-relaxed text-slate-800">{item.question}</p>
      {shown ? (
        <div className="mt-3 space-y-1 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
          <p>{item.answer}</p>
          {item.insight && <p className="text-xs text-emerald-700">{item.insight}</p>}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShown(true)}
          className="mt-3 inline-flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-200"
        >
          <Eye className="h-4 w-4" /> {locale === "vi" ? "Xem đáp án" : "Reveal answer"}
        </button>
      )}
    </div>
  );
}

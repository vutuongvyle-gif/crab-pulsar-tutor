"use client";

import { useState } from "react";
import { useT, type DictionaryKey } from "@/lib/i18n";
import type { GlossaryTerm, SentenceDiagramVisual } from "@/types/curriculum";

const ROLE_STYLES: Record<SentenceDiagramVisual["parts"][number]["role"], { bg: string; border: string; text: string; chip: string }> = {
  subject: { bg: "bg-sky-50", border: "border-sky-400", text: "text-sky-900", chip: "bg-sky-600" },
  verb: { bg: "bg-rose-50", border: "border-rose-400", text: "text-rose-900", chip: "bg-rose-600" },
  object: { bg: "bg-emerald-50", border: "border-emerald-400", text: "text-emerald-900", chip: "bg-emerald-600" },
};

const ROLE_LABEL_KEY: Record<SentenceDiagramVisual["parts"][number]["role"], DictionaryKey> = {
  subject: "sentenceSubject",
  verb: "sentenceVerb",
  object: "sentenceObject",
};

export default function SentenceDiagram({
  visual,
  glossary,
}: {
  visual: SentenceDiagramVisual;
  glossary: GlossaryTerm[];
}) {
  const [activeRole, setActiveRole] = useState<string | null>(null);
  const activeTerm = glossary.find((g) => g.en === activeRole);
  const t = useT();

  return (
    <div>
      <div className="flex flex-wrap items-stretch gap-2">
        {visual.parts.map((part) => {
          const styles = ROLE_STYLES[part.role];
          const active = activeRole === part.role;
          return (
            <button
              key={part.text}
              type="button"
              onClick={() => setActiveRole(active ? null : part.role)}
              className={`flex flex-col items-center gap-1 rounded-xl border-2 ${styles.bg} ${styles.border} px-4 py-2 text-left transition ${
                active ? "ring-2 ring-offset-1 ring-slate-400" : ""
              }`}
            >
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white ${styles.chip}`}>
                {t(ROLE_LABEL_KEY[part.role])}
              </span>
              <span className={`text-sm font-semibold ${styles.text}`}>{part.text}</span>
            </button>
          );
        })}
      </div>

      {activeTerm ? (
        <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
          <span className="font-semibold text-slate-800">
            {activeTerm.en}
            {activeTerm.vi && <span className="font-normal text-slate-400"> / {activeTerm.vi}</span>}
          </span>
          {activeTerm.note && <p className="mt-0.5">{activeTerm.note}</p>}
        </div>
      ) : (
        <p className="mt-2 text-xs text-slate-400">{t("sentenceClickHint")}</p>
      )}
    </div>
  );
}

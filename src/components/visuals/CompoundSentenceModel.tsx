"use client";

import { ArrowRight } from "lucide-react";
import { useT } from "@/lib/i18n";

function ClauseBox({
  label,
  sub,
  subjectVerb,
  standAlone,
}: {
  label: string;
  sub: string;
  subjectVerb: string;
  standAlone: string;
}) {
  return (
    <div className="flex flex-1 flex-col items-center gap-1 rounded-xl border-2 border-sky-400 bg-sky-50 px-3 py-4 text-center">
      <span className="text-sm font-bold text-sky-900">{label}</span>
      <span className="text-xs text-sky-700">{sub}</span>
      <span className="mt-1 rounded-full bg-sky-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
        {subjectVerb}
      </span>
      <span className="mt-2 text-[11px] text-slate-500">{standAlone}</span>
    </div>
  );
}

/** Static diagram: two independent-clause "train cars" hooked together by a comma + FANBOYS
 *  link, plus the 3 rules that follow from it. No props — this is a fixed teaching model, same
 *  pattern as PeelBuilder/BedmasSimulator/RobotCodeExplorer. */
export default function CompoundSentenceModel() {
  const t = useT();
  const clauseBoxProps = {
    label: t("compoundModelClauseLabel"),
    sub: t("compoundModelClauseSub"),
    subjectVerb: t("compoundModelSubjectVerb"),
    standAlone: t("compoundModelStandAlone"),
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="mb-4 text-center text-sm font-semibold text-slate-800">{t("compoundModelTitle")}</p>
      <div className="flex items-stretch gap-2">
        <ClauseBox {...clauseBoxProps} />
        <div className="flex shrink-0 items-center">
          <ArrowRight className="h-4 w-4 text-slate-300" />
        </div>
        <div className="flex shrink-0 flex-col items-center justify-center gap-1 rounded-xl border-2 border-amber-400 bg-amber-50 px-3 py-4 text-center">
          <span className="text-sm font-bold text-amber-900">, + FANBOYS</span>
          <span className="text-[11px] text-amber-700">{t("compoundModelLinkSub")}</span>
        </div>
        <div className="flex shrink-0 items-center">
          <ArrowRight className="h-4 w-4 text-slate-300" />
        </div>
        <ClauseBox {...clauseBoxProps} />
      </div>
      <p className="mt-4 text-center text-xs text-slate-500">{t("compoundModelRemoveNote")}</p>

      <div className="mt-4 rounded-xl bg-slate-50 p-3">
        <p className="mb-2 text-xs font-semibold text-slate-700">💡 {t("compoundModelRulesTitle")}</p>
        <ol className="list-inside list-decimal space-y-1 text-xs text-slate-600">
          <li>{t("compoundModelRule1")}</li>
          <li>{t("compoundModelRule2")}</li>
          <li>{t("compoundModelRule3")}</li>
        </ol>
      </div>
    </div>
  );
}

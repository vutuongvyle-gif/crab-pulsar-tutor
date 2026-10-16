"use client";

import { useT } from "@/lib/i18n";

export default function PrintWorksheetButton({ label }: { label?: string } = {}) {
  const t = useT();
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print:hidden flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-900"
    >
      {label ?? t("printA4Worksheet")}
    </button>
  );
}

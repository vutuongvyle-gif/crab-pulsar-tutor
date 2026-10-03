"use client";

import { Printer } from "lucide-react";

export default function PrintWorksheetButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print:hidden flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-900"
    >
      <Printer className="h-4 w-4" />
      Print A4 Worksheet
    </button>
  );
}

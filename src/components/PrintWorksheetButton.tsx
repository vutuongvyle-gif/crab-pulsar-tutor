"use client";

import { useT } from "@/lib/i18n";

/**
 * `target` prints only the print block carrying that `data-print-id` ("paper" = the A4 question
 * paper, "bank" = the "More practice" sheet) when a page has more than one; without it, every
 * print block on the page prints (the previous behaviour).
 */
export default function PrintWorksheetButton({ label, target }: { label?: string; target?: "paper" | "bank" } = {}) {
  const t = useT();
  const print = () => {
    const root = document.documentElement;
    if (target) {
      root.dataset.printTarget = target;
      window.addEventListener("afterprint", () => delete root.dataset.printTarget, { once: true });
    }
    window.print();
  };
  return (
    <button
      type="button"
      onClick={print}
      className="print:hidden flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-900"
    >
      {label ?? t("printA4Worksheet")}
    </button>
  );
}

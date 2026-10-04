import MathText from "./MathText";
import type { Worksheet } from "@/types/curriculum";

const GRID_BACKGROUND = {
  backgroundImage:
    "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
  backgroundSize: "10px 10px",
};

/**
 * The actual print target for a "sgk_vietnam" (Case B) worksheet — invisible on screen
 * (`hidden`) and only rendered when the browser prints (`print:block`), so this is the only
 * thing that appears when PrintWorksheetButton triggers `window.print()`. The on-screen preview
 * (WorksheetA4, used in LessonSession for reviewing before printing) is a separate component with
 * its own `print:hidden` wrapper, so the two never both show up in the printed output.
 */
export default function PrintableWorksheet({
  worksheet,
  studentName,
}: {
  worksheet: Worksheet;
  studentName: string;
}) {
  const today = new Date().toLocaleDateString("en-NZ", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="hidden print:block print:w-[210mm] print:min-h-[297mm] print:p-8 bg-white text-black">
      <header className="mb-4 flex items-start justify-between border-b-2 border-black pb-3">
        <div>
          <p className="text-lg font-bold tracking-tight">Crab Pulsar Academy</p>
          <p className="text-xs text-slate-600">{worksheet.topicLabel}</p>
        </div>
        <div className="text-right text-xs leading-relaxed text-slate-700">
          <p>
            <span className="font-semibold">Student:</span> {studentName}
          </p>
          <p>
            <span className="font-semibold">Date:</span> {today}
          </p>
        </div>
      </header>

      <p className="mb-4 text-xs italic text-slate-700">{worksheet.instructions}</p>

      <ol className="space-y-4">
        {worksheet.problems.map((problem, i) => (
          <li key={problem.id} className="break-inside-avoid">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 text-sm leading-snug">
                <span className="mr-1 font-semibold">{i + 1}.</span>
                <MathText text={problem.prompt} />
              </div>
              {problem.bilingualTag && (
                <span className="shrink-0 whitespace-nowrap rounded-full border border-slate-400 px-2 py-0.5 text-[10px] text-slate-600">
                  {problem.bilingualTag.en} / {problem.bilingualTag.vi}
                </span>
              )}
            </div>

            {/* Lined handwriting workspace for working-out, between the question and the next one. */}
            {problem.workingLines > 0 && (
              <div className="mt-2 space-y-3">
                {Array.from({ length: problem.workingLines }).map((_, lineIndex) => (
                  <div key={lineIndex} className="h-4 border-b border-dotted border-slate-500" />
                ))}
              </div>
            )}

            {problem.graphBox && (
              <div className="mt-2 h-28 w-full rounded border border-slate-400" style={GRID_BACKGROUND} />
            )}
          </li>
        ))}
      </ol>

      <footer className="mt-6 flex items-end justify-between border-t-2 border-black pt-3 text-xs">
        <div className="leading-relaxed">
          <p className="font-semibold">Parent Grade / Sign-off</p>
          <p className="mt-2 text-slate-700">Grade: _________</p>
          <p className="mt-2 text-slate-700">Signature: ________________________</p>
        </div>
        <div className="h-14 w-14 shrink-0 rounded border border-slate-400" aria-hidden="true" />
      </footer>
    </div>
  );
}

import MathText from "./MathText";
import type { Worksheet } from "@/types/curriculum";

const GRID_BACKGROUND = {
  backgroundImage:
    "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
  backgroundSize: "10px 10px",
};

export default function WorksheetA4({
  worksheet,
  studentName = "Steve Huynh",
}: {
  worksheet: Worksheet;
  studentName?: string;
}) {
  const today = new Date().toLocaleDateString("en-NZ", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div
      id="worksheet-print-area"
      className="worksheet-a4 mx-auto w-full max-w-[210mm] rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none"
    >
      <header className="mb-4 flex items-start justify-between border-b-2 border-slate-800 pb-3">
        <div>
          <p className="text-lg font-bold tracking-tight">Crab Pulsar Tutor</p>
          <p className="text-xs text-slate-500">{worksheet.topicLabel}</p>
        </div>
        <div className="text-right text-xs leading-relaxed text-slate-600">
          <p>
            <span className="font-semibold">Student:</span> {studentName}
          </p>
          <p>
            <span className="font-semibold">Date:</span> {today}
          </p>
        </div>
      </header>

      <p className="mb-4 text-xs italic text-slate-600">{worksheet.instructions}</p>

      <ol className="space-y-4">
        {worksheet.problems.map((problem, i) => (
          <li key={problem.id} className="break-inside-avoid">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 text-sm leading-snug">
                <span className="mr-1 font-semibold">{i + 1}.</span>
                <MathText text={problem.prompt} />
              </div>
              {problem.bilingualTag && (
                <span className="shrink-0 whitespace-nowrap rounded-full border border-slate-300 px-2 py-0.5 text-[10px] text-slate-500">
                  {problem.bilingualTag.en} / {problem.bilingualTag.vi}
                </span>
              )}
            </div>

            {problem.workingLines > 0 && (
              <div className="mt-2 space-y-3">
                {Array.from({ length: problem.workingLines }).map((_, lineIndex) => (
                  <div key={lineIndex} className="h-4 border-b border-dotted border-slate-400" />
                ))}
              </div>
            )}

            {problem.graphBox && (
              <div className="mt-2 h-28 w-full rounded border border-slate-300" style={GRID_BACKGROUND} />
            )}
          </li>
        ))}
      </ol>

      <footer className="mt-6 flex items-end justify-between border-t-2 border-slate-800 pt-3 text-xs">
        <div className="leading-relaxed">
          <p className="font-semibold">Parent Grade / Sign-off</p>
          <p className="mt-2 text-slate-600">Grade: _________</p>
          <p className="mt-2 text-slate-600">Signature: ________________________</p>
        </div>
        <div className="h-14 w-14 shrink-0 rounded border border-slate-300" aria-hidden="true" />
      </footer>
    </div>
  );
}

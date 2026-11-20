import MathText from "./MathText";
import type { ExerciseItem } from "@/data/curriculum_exercises";

const WORKING_LINES = 4;

/**
 * The print target for a lesson's "More practice for today" bank exercises — invisible on screen
 * (`hidden`) and only rendered when the browser prints (`print:block`), same pattern as
 * PrintableWorksheet. Deliberately omits hints/answerKey: this is what the student takes to paper.
 */
export default function PrintableBankExercises({
  exercises,
  studentName,
}: {
  exercises: ExerciseItem[];
  studentName: string;
}) {
  const today = new Date().toLocaleDateString("en-NZ", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div data-print-id="bank" className="hidden print:block print:w-[210mm] print:min-h-[297mm] print:p-8 bg-white text-black">
      <header className="mb-4 flex items-start justify-between border-b-2 border-black pb-3">
        <div>
          <p className="text-lg font-bold tracking-tight">Crab Pulsar Academy</p>
          <p className="text-xs text-slate-600">More Practice for Today</p>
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

      <ol className="space-y-4">
        {exercises.map((item, i) => (
          <li key={item.id} className="break-inside-avoid">
            <div className="text-sm leading-snug">
              <span className="mr-1 font-semibold">{i + 1}.</span>
              <MathText text={item.worksheetData!.questionEn} />
            </div>
            <div className="mt-2 space-y-3">
              {Array.from({ length: WORKING_LINES }).map((_, lineIndex) => (
                <div key={lineIndex} className="h-4 border-b border-dotted border-slate-500" />
              ))}
            </div>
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

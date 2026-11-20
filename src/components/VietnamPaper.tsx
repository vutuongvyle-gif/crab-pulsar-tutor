import MathText from "./MathText";
import type { Worksheet, WorksheetProblem } from "@/types/curriculum";

/**
 * A one-page A4 question paper in the style of a Vietnamese school test (đề kiểm tra): a header with
 * time allowed and a 10-point marks scale, Phần I (Trắc nghiệm, multiple choice) and Phần II (Tự
 * luận, written working), then a parent sign-off box. Every problem prints bilingually: the
 * Vietnamese wording first with the English wording beneath it. The teacher-only `answer` fields
 * are never rendered here.
 *
 * Two renderings share one body: <VietnamPaper mode="screen"> is the on-screen preview (hidden when
 * printing) and <VietnamPaper mode="print"> is the print target (hidden on screen), the same
 * pattern as WorksheetA4 / PrintableWorksheet. Print targets carry `data-print-id="paper"` so the
 * print button can print this paper alone (see globals.css).
 */
const GRID_BACKGROUND = {
  backgroundImage:
    "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
  backgroundSize: "10px 10px",
};

function Prompt({ problem }: { problem: WorksheetProblem }) {
  return (
    <>
      <MathText text={problem.promptVi ?? problem.prompt} />
      {problem.promptVi && (
        <span className="block italic text-slate-600">
          <MathText text={problem.prompt} />
        </span>
      )}
    </>
  );
}

function Marks({ marks }: { marks?: number }) {
  if (marks == null) return null;
  return <span className="ml-2 shrink-0 whitespace-nowrap text-[10px] text-slate-600">({marks} điểm / marks)</span>;
}

function PaperBody({ worksheet, studentName }: { worksheet: Worksheet; studentName: string }) {
  const today = new Date().toLocaleDateString("en-NZ", { day: "numeric", month: "long", year: "numeric" });
  const mcq = worksheet.problems.filter((p) => p.section === "mcq");
  const written = worksheet.problems.filter((p) => p.section !== "mcq");

  return (
    <div className="text-[11px] leading-snug text-black">
      <header className="mb-2 flex items-start justify-between border-b-2 border-black pb-2">
        <div>
          <p className="text-base font-bold tracking-tight">Crab Pulsar Academy</p>
          <p className="text-[11px] font-semibold uppercase">{worksheet.title}</p>
          <p className="text-[10px] text-slate-600">{worksheet.topicLabel}</p>
        </div>
        <div className="text-right text-[10px] leading-relaxed text-slate-700">
          <p>
            <span className="font-semibold">Học sinh / Student:</span> {studentName}
          </p>
          <p>
            <span className="font-semibold">Ngày / Date:</span> {today}
          </p>
          <p>
            <span className="font-semibold">Thời gian / Time:</span> {worksheet.timeMinutes ?? 20} phút / min
            {" · "}
            <span className="font-semibold">Điểm / Score:</span> ____ / {worksheet.totalMarks ?? 10}
          </p>
        </div>
      </header>

      <p className="mb-2 italic text-slate-700">{worksheet.instructionsVi ?? worksheet.instructions}</p>

      {mcq.length > 0 && (
        <section className="mb-2">
          <p className="mb-1 font-bold">Phần I. Trắc nghiệm / Part I. Multiple choice</p>
          <ol className="space-y-1.5">
            {mcq.map((problem, idx) => {
              const n = idx + 1;
              return (
                <li key={problem.id} className="break-inside-avoid">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <span className="mr-1 font-semibold">Câu {n}.</span>
                      <Prompt problem={problem} />
                    </div>
                    <Marks marks={problem.marks} />
                  </div>
                  {problem.options && (
                    <div className="mt-0.5 grid grid-cols-4 gap-x-2">
                      {problem.options.map((opt, i) => (
                        <span key={i}>
                          <span className="font-semibold">{String.fromCharCode(65 + i)}.</span> <MathText text={opt} />
                        </span>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {written.length > 0 && (
        <section>
          <p className="mb-1 font-bold">Phần II. Tự luận / Part II. Written</p>
          <ol className="space-y-2">
            {written.map((problem, idx) => {
              const n = mcq.length + idx + 1;
              return (
                <li key={problem.id} className="break-inside-avoid">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <span className="mr-1 font-semibold">Câu {n}.</span>
                      <Prompt problem={problem} />
                    </div>
                    <Marks marks={problem.marks} />
                  </div>
                  {problem.workingLines > 0 && (
                    <div className="mt-1 space-y-2">
                      {Array.from({ length: problem.workingLines }).map((_, i) => (
                        <div key={i} className="h-3 border-b border-dotted border-slate-500" />
                      ))}
                    </div>
                  )}
                  {problem.graphBox && (
                    <div className="mt-1 h-20 w-full rounded border border-slate-400" style={GRID_BACKGROUND} />
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <footer className="mt-3 flex items-end justify-between border-t-2 border-black pt-2 text-[10px]">
        <div className="leading-relaxed">
          <p className="font-semibold">Phụ huynh chấm / Parent grade &amp; sign-off</p>
          <p className="mt-1 text-slate-700">Điểm / Grade: _________ &nbsp; Chữ ký / Signature: ____________________</p>
        </div>
        <p className="text-slate-500">— Hết / End —</p>
      </footer>
    </div>
  );
}

export default function VietnamPaper({
  worksheet,
  studentName,
  mode,
}: {
  worksheet: Worksheet;
  studentName: string;
  mode: "screen" | "print";
}) {
  if (mode === "screen") {
    return (
      <div className="print:hidden mx-auto w-full max-w-[210mm] rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <PaperBody worksheet={worksheet} studentName={studentName} />
      </div>
    );
  }
  return (
    <div
      data-print-id="paper"
      className="hidden print:block print:h-[267mm] print:w-[180mm] print:overflow-hidden bg-white text-black"
    >
      <PaperBody worksheet={worksheet} studentName={studentName} />
    </div>
  );
}

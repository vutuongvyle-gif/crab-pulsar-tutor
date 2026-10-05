"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Lock, Play, RotateCcw, SkipForward } from "lucide-react";
import { useLocale, useT } from "@/lib/i18n";

/* ----------------------------------------------------------------------- */
/* The fixed Python snippet (code never translates — only the chrome does) */
/* ----------------------------------------------------------------------- */

interface Token {
  text: string;
  className: string;
}

const KEYWORD = "font-bold text-purple-600";
const VAR = "font-semibold text-sky-700";
const NUM = "font-bold text-amber-600";
const FN = "font-semibold text-rose-600";
const PLAIN = "text-slate-500";

/** Line number -> colourised tokens. Lines 3 and 7 are blank spacer rows. */
const CODE_LINES: { line: number; tokens: Token[] }[] = [
  { line: 1, tokens: [{ text: "diamonds", className: VAR }, { text: " = ", className: PLAIN }, { text: "10", className: NUM }] },
  { line: 2, tokens: [{ text: "rooms_visited", className: VAR }, { text: " = ", className: PLAIN }, { text: "0", className: NUM }] },
  { line: 3, tokens: [] },
  {
    line: 4,
    tokens: [
      { text: "for", className: KEYWORD },
      { text: " room ", className: VAR },
      { text: "in", className: KEYWORD },
      { text: " range(", className: FN },
      { text: "1", className: NUM },
      { text: ", ", className: PLAIN },
      { text: "5", className: NUM },
      { text: "):", className: PLAIN },
    ],
  },
  {
    line: 5,
    tokens: [
      { text: "    diamonds", className: VAR },
      { text: " = ", className: PLAIN },
      { text: "diamonds", className: VAR },
      { text: " + ", className: PLAIN },
      { text: "2", className: NUM },
    ],
  },
  {
    line: 6,
    tokens: [
      { text: "    rooms_visited", className: VAR },
      { text: " = ", className: PLAIN },
      { text: "rooms_visited", className: VAR },
      { text: " + ", className: PLAIN },
      { text: "1", className: NUM },
    ],
  },
  { line: 7, tokens: [] },
  { line: 8, tokens: [{ text: "print(", className: FN }, { text: "diamonds", className: VAR }, { text: ")", className: PLAIN }] },
];

/* ----------------------------------------------------------------------- */
/* Execution trace — one entry per step of "Step to Next Line!"            */
/* ----------------------------------------------------------------------- */

interface TraceStep {
  line: number;
  room: number | null;
  diamonds: number;
  roomsCleared: number;
  loopFinished: boolean;
  /** Set only on the step where a room's 2 diamonds get collected — triggers the fly animation. */
  collectFromRoom: number | null;
  en: string;
  vi: string;
}

const TRACE: TraceStep[] = [
  { line: 1, room: null, diamonds: 10, roomsCleared: 0, loopFinished: false, collectFromRoom: null, en: "Kiwi-Bot starts with 10 diamonds in its bag!", vi: "Kiwi-Bot bắt đầu với 10 viên kim cương trong túi!" },
  { line: 2, room: null, diamonds: 10, roomsCleared: 0, loopFinished: false, collectFromRoom: null, en: "Kiwi-Bot hasn't cleared any rooms yet.", vi: "Kiwi-Bot chưa dọn phòng nào cả." },
  { line: 4, room: 1, diamonds: 10, roomsCleared: 0, loopFinished: false, collectFromRoom: null, en: "Kiwi-Bot walks into Room 1!", vi: "Kiwi-Bot bước vào Phòng 1!" },
  { line: 5, room: 1, diamonds: 12, roomsCleared: 0, loopFinished: false, collectFromRoom: 1, en: "Kiwi-Bot picks up 2 more diamonds!", vi: "Kiwi-Bot nhặt thêm 2 viên kim cương!" },
  { line: 6, room: 1, diamonds: 12, roomsCleared: 1, loopFinished: false, collectFromRoom: null, en: "Room 1 is cleared! That's 1 room so far.", vi: "Phòng 1 đã dọn xong! Được 1 phòng rồi." },
  { line: 4, room: 2, diamonds: 12, roomsCleared: 1, loopFinished: false, collectFromRoom: null, en: "Kiwi-Bot walks into Room 2!", vi: "Kiwi-Bot bước vào Phòng 2!" },
  { line: 5, room: 2, diamonds: 14, roomsCleared: 1, loopFinished: false, collectFromRoom: 2, en: "Kiwi-Bot picks up 2 more diamonds!", vi: "Kiwi-Bot nhặt thêm 2 viên kim cương!" },
  { line: 6, room: 2, diamonds: 14, roomsCleared: 2, loopFinished: false, collectFromRoom: null, en: "Room 2 is cleared! That's 2 rooms so far.", vi: "Phòng 2 đã dọn xong! Được 2 phòng rồi." },
  { line: 4, room: 3, diamonds: 14, roomsCleared: 2, loopFinished: false, collectFromRoom: null, en: "Kiwi-Bot walks into Room 3!", vi: "Kiwi-Bot bước vào Phòng 3!" },
  { line: 5, room: 3, diamonds: 16, roomsCleared: 2, loopFinished: false, collectFromRoom: 3, en: "Kiwi-Bot picks up 2 more diamonds!", vi: "Kiwi-Bot nhặt thêm 2 viên kim cương!" },
  { line: 6, room: 3, diamonds: 16, roomsCleared: 3, loopFinished: false, collectFromRoom: null, en: "Room 3 is cleared! That's 3 rooms so far.", vi: "Phòng 3 đã dọn xong! Được 3 phòng rồi." },
  { line: 4, room: 4, diamonds: 16, roomsCleared: 3, loopFinished: false, collectFromRoom: null, en: "Kiwi-Bot walks into Room 4!", vi: "Kiwi-Bot bước vào Phòng 4!" },
  { line: 5, room: 4, diamonds: 18, roomsCleared: 3, loopFinished: false, collectFromRoom: 4, en: "Kiwi-Bot picks up 2 more diamonds!", vi: "Kiwi-Bot nhặt thêm 2 viên kim cương!" },
  { line: 6, room: 4, diamonds: 18, roomsCleared: 4, loopFinished: false, collectFromRoom: null, en: "Room 4 is cleared! That's 4 rooms so far.", vi: "Phòng 4 đã dọn xong! Được 4 phòng rồi." },
  { line: 4, room: null, diamonds: 18, roomsCleared: 4, loopFinished: true, collectFromRoom: null, en: "No rooms left — the loop is finished!", vi: "Hết phòng rồi — vòng lặp đã kết thúc!" },
  { line: 8, room: null, diamonds: 18, roomsCleared: 4, loopFinished: true, collectFromRoom: null, en: "Kiwi-Bot shows off its final bag: 18 diamonds!", vi: "Kiwi-Bot khoe túi cuối cùng: 18 viên kim cương!" },
];

const LAST_STEP = TRACE.length - 1;
const ROOMS = [1, 2, 3, 4];

/* ----------------------------------------------------------------------- */
/* Prediction gate                                                         */
/* ----------------------------------------------------------------------- */

const PREDICT_OPTIONS = [
  { id: "A", value: 10 },
  { id: "B", value: 14 },
  { id: "C", value: 18 },
] as const;

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: Math.round(Math.random() * 100),
        delay: Math.round(Math.random() * 300),
        emoji: ["⭐", "🎉", "💎", "✨"][i % 4],
      })),
    []
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="animate-confetti absolute top-0 text-xl"
          style={{ left: `${p.left}%`, animationDelay: `${p.delay}ms` }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}

function PredictionGate({ onAnswered }: { onAnswered: () => void }) {
  const t = useT();
  const [selected, setSelected] = useState<string | null>(null);

  const isCorrect = selected === "C";

  function choose(id: string) {
    if (selected) return;
    setSelected(id);
    onAnswered();
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-4 p-5 transition-colors ${
        selected === null ? "border-dashed border-slate-300 bg-slate-50" : isCorrect ? "border-emerald-400 bg-emerald-50" : "border-amber-300 bg-amber-50"
      }`}
    >
      {isCorrect && <Confetti />}
      <p className="mb-2 text-lg font-black text-slate-800">🤔 {t("robotSimPredictTitle")}</p>
      <p className="mb-4 text-base font-medium text-slate-700">{t("robotSimPredictQuestion")}</p>

      <div className="grid gap-3 sm:grid-cols-3">
        {PREDICT_OPTIONS.map((opt) => {
          const isChosen = selected === opt.id;
          const isRight = opt.id === "C";
          let style = "border-slate-300 bg-white hover:border-slate-400";
          if (selected) {
            if (isChosen && isRight) style = "border-emerald-500 bg-emerald-100";
            else if (isChosen && !isRight) style = "border-rose-400 bg-rose-50";
            else if (isRight) style = "border-emerald-300 bg-emerald-50";
            else style = "border-slate-200 bg-white opacity-60";
          }
          return (
            <button
              key={opt.id}
              type="button"
              disabled={selected !== null}
              onClick={() => choose(opt.id)}
              className={`rounded-2xl border-4 px-4 py-4 text-2xl font-black text-slate-800 transition disabled:cursor-not-allowed ${style}`}
            >
              {opt.id}) {opt.value}
            </button>
          );
        })}
      </div>

      {selected && (
        <p className={`mt-4 text-base font-bold ${isCorrect ? "text-emerald-700" : "text-amber-700"}`}>
          {isCorrect ? t("robotSimPredictCorrect") : t("robotSimPredictIncorrectHint")}
        </p>
      )}

      <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-slate-500">
        {selected ? (
          <>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {t("robotSimUnlockedHint")}
          </>
        ) : (
          <>
            <Lock className="h-4 w-4" /> {t("robotSimLockedHint")}
          </>
        )}
      </p>
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* Panel A — Code book                                                     */
/* ----------------------------------------------------------------------- */

function CodeBook({
  stepIndex,
  locked,
  onStep,
  onRunFull,
  onReset,
}: {
  stepIndex: number;
  locked: boolean;
  onStep: () => void;
  onRunFull: () => void;
  onReset: () => void;
}) {
  const t = useT();
  const locale = useLocale();
  const activeLine = stepIndex >= 0 ? TRACE[stepIndex].line : null;
  const started = stepIndex >= 0;
  const done = stepIndex === LAST_STEP;

  return (
    <div className="rounded-2xl border-4 border-emerald-300 bg-emerald-50/40 p-4">
      <p className="mb-3 text-lg font-black text-emerald-800">🐍 {t("robotSimCodeBookTitle")}</p>

      <div className="rounded-xl bg-white p-3 font-mono text-base leading-relaxed shadow-inner">
        {CODE_LINES.map(({ line, tokens }) => (
          <div
            key={line}
            className={`flex gap-3 rounded-lg px-2 py-1 transition-colors duration-300 ${
              activeLine === line ? "bg-yellow-200 shadow-[0_0_0_3px_rgba(250,204,21,0.6)]" : ""
            }`}
          >
            <span className="w-4 shrink-0 select-none text-slate-300">{line}</span>
            <span className="whitespace-pre">
              {tokens.length === 0 ? " " : tokens.map((tok, i) => <span key={i} className={tok.className}>{tok.text}</span>)}
            </span>
          </div>
        ))}
      </div>

      {started && (
        <div className="animate-pop-in mt-3 flex items-start gap-2 rounded-xl border-2 border-sky-300 bg-sky-50 p-3">
          <span className="text-2xl">🤖</span>
          <p className="text-base font-semibold text-sky-900">{locale === "vi" ? TRACE[stepIndex].vi : TRACE[stepIndex].en}</p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={locked}
          onClick={onRunFull}
          className="flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2.5 text-base font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Play className="h-4 w-4" /> {t("robotSimRunFull")}
        </button>
        <button
          type="button"
          disabled={locked || done}
          onClick={onStep}
          className="flex items-center gap-1.5 rounded-full bg-amber-500 px-4 py-2.5 text-base font-bold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t("robotSimStepNext")} <SkipForward className="h-4 w-4" />
        </button>
        {started && (
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1.5 rounded-full border-2 border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t("robotSimReset")}
          </button>
        )}
        <span className="ml-auto text-sm font-bold text-slate-400">
          {started ? `${t("robotSimStepCounterPrefix")} ${stepIndex + 1} ${t("robotSimStepCounterJoin")} ${TRACE.length}` : t("robotSimNotStartedHint")}
        </span>
      </div>
      {done && <p className="mt-2 text-base font-black text-emerald-700">{t("robotSimAllDoneHint")}</p>}
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* Panel B — Variable basket + room grid                                   */
/* ----------------------------------------------------------------------- */

function VariableBasket({ stepIndex }: { stepIndex: number }) {
  const t = useT();
  const current = stepIndex >= 0 ? TRACE[stepIndex] : { diamonds: 10, roomsCleared: 0, room: null as number | null };

  const collectedRooms = useMemo(() => {
    const set = new Set<number>();
    for (let i = 0; i <= stepIndex; i++) {
      if (TRACE[i].collectFromRoom !== null) set.add(TRACE[i].collectFromRoom as number);
    }
    return set;
  }, [stepIndex]);

  return (
    <div className="rounded-2xl border-4 border-sky-200 bg-sky-50/50 p-4">
      <div className="mb-4 flex flex-wrap items-center justify-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
        <div key={`d-${current.diamonds}`} className="animate-pop-in flex items-center gap-2 rounded-xl bg-amber-100 px-4 py-2.5">
          <span className="text-2xl font-black text-amber-700">{t("robotSimDiamondsLabel")}:</span>
          <span className="text-3xl font-black text-amber-800">{current.diamonds}</span>
        </div>
        <div key={`r-${current.roomsCleared}`} className="animate-pop-in flex items-center gap-2 rounded-xl bg-emerald-100 px-4 py-2.5">
          <span className="text-2xl font-black text-emerald-700">{t("robotSimRoomsClearedLabel")}:</span>
          <span className="text-3xl font-black text-emerald-800">{current.roomsCleared}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {ROOMS.map((r) => {
          const isActive = current.room === r;
          const collected = collectedRooms.has(r);
          return (
            <div
              key={r}
              className={`flex flex-col items-center gap-2 rounded-2xl border-4 p-4 transition-all duration-300 ${
                isActive ? "border-blue-600 bg-blue-50 shadow-[0_0_0_4px_rgba(37,99,235,0.2)]" : "border-slate-200 bg-white"
              }`}
            >
              <p className="text-sm font-black uppercase tracking-wide text-slate-500">
                {t("robotSimRoomLabel")} {r}
              </p>
              <div className="flex h-10 items-center gap-1.5 text-3xl">
                {collected ? (
                  <span key={`collected-${r}`} className="animate-fly-up flex gap-1.5">
                    <span>💎</span>
                    <span>💎</span>
                  </span>
                ) : (
                  <>
                    <span>💎</span>
                    <span>💎</span>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* Panel C — Robot Memory Notebook                                         */
/* ----------------------------------------------------------------------- */

function MemoryNotebook({ stepIndex }: { stepIndex: number }) {
  const t = useT();
  const rows = TRACE.slice(0, stepIndex + 1);

  return (
    <div className="rounded-2xl border-4 border-amber-200 bg-amber-50/40 p-4">
      <p className="mb-3 text-lg font-black text-amber-800">📓 {t("robotSimNotebookTitle")}</p>
      {rows.length === 0 ? (
        <p className="text-sm italic text-slate-400">{t("robotSimNotStartedHint")}</p>
      ) : (
        <div className="max-h-64 overflow-y-auto rounded-xl bg-white">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-amber-100 text-left text-xs font-black uppercase text-amber-800">
              <tr>
                <th className="px-2 py-2">{t("robotSimColLine")}</th>
                <th className="px-2 py-2">{t("robotSimColBag")}</th>
                <th className="px-2 py-2">{t("robotSimColRoom")}</th>
                <th className="px-2 py-2">{t("robotSimColLoopDone")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className={i === rows.length - 1 ? "animate-pop-in bg-yellow-50 font-bold" : "border-t border-slate-100"}>
                  <td className="px-2 py-1.5">{row.line}</td>
                  <td className="px-2 py-1.5">{row.diamonds}</td>
                  <td className="px-2 py-1.5">{row.room ?? "—"}</td>
                  <td className="px-2 py-1.5">{row.loopFinished ? t("robotSimYes") : t("robotSimNo")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* Shell                                                                    */
/* ----------------------------------------------------------------------- */

/** Interactive "Robot Code Explorer: Loops & Variables" — see RobotCodeExplorerVisual. */
export default function RobotCodeExplorer() {
  const [predicted, setPredicted] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);

  return (
    <div className="space-y-4 rounded-3xl bg-gradient-to-b from-amber-50 to-white p-1">
      <PredictionGate onAnswered={() => setPredicted(true)} />

      <div className="grid gap-4 lg:grid-cols-2">
        <CodeBook
          stepIndex={stepIndex}
          locked={!predicted}
          onStep={() => setStepIndex((i) => Math.min(i + 1, LAST_STEP))}
          onRunFull={() => setStepIndex(LAST_STEP)}
          onReset={() => setStepIndex(-1)}
        />
        <VariableBasket stepIndex={stepIndex} />
      </div>

      <MemoryNotebook stepIndex={stepIndex} />
    </div>
  );
}

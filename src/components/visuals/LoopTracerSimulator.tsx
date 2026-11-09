"use client";

import { useEffect, useId, useMemo, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { useLocale, useT, type DictionaryKey } from "@/lib/i18n";
import {
  MAX_ITEMS,
  PRESETS,
  buildTrace,
  codeLines,
  formatList,
  formatValue,
  parseNumberList,
  type LoopProgram,
} from "@/lib/loopTracer";

const AUTO_PLAY_MS = 1400;

const PRESET_LABEL: Record<LoopProgram["id"], DictionaryKey> = {
  sum: "loopSimPresetSum",
  count: "loopSimPresetCount",
  biggest: "loopSimPresetBiggest",
};

/** A glossary word with an English / Vietnamese tooltip on hover or keyboard focus. */
function Term({ en, vi, children }: { en: string; vi: string; children?: ReactNode }) {
  const id = useId();
  return (
    <span className="group relative inline-block">
      <span tabIndex={0} aria-describedby={id} className="cursor-help underline decoration-dotted underline-offset-4 outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-sky-400">
        {children ?? en}
      </span>
      <span
        role="tooltip"
        id={id}
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-semibold text-white shadow-lg group-focus-within:block group-hover:block"
      >
        {en} · {vi}
      </span>
    </span>
  );
}

/** Minimal Python colouring for the fixed preset code (never user code). */
function PyLine({ text }: { text: string }) {
  const parts = text.split(/(\bfor\b|\bin\b|\bif\b|\bprint\b|"[^"]*"|-?\b\d+\b)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        let cls = "text-slate-800";
        if (/^(for|in|if)$/.test(part)) cls = "font-bold text-purple-700";
        else if (part === "print") cls = "font-semibold text-rose-700";
        else if (part.startsWith('"')) cls = "font-semibold text-emerald-700";
        else if (/^-?\d+$/.test(part)) cls = "font-bold text-amber-700";
        return (
          <span key={i} className={cls}>
            {part}
          </span>
        );
      })}
    </>
  );
}

/** Interactive "Loop Tracer" — see LoopTracerVisual. */
export default function LoopTracerSimulator() {
  const t = useT();
  const locale = useLocale();
  const inputId = useId();
  const hintId = useId();
  const [presetId, setPresetId] = useState<LoopProgram["id"]>("sum");
  const [customItems, setCustomItems] = useState<Partial<Record<LoopProgram["id"], number[]>>>({});
  const [editText, setEditText] = useState(formatList(PRESETS[0].items).slice(1, -1));
  const [editError, setEditError] = useState<string | null>(null);
  const [skipInit, setSkipInit] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);

  const base = PRESETS.find((p) => p.id === presetId)!;
  const program: LoopProgram = useMemo(() => ({ ...base, items: customItems[base.id] ?? base.items }), [base, customItems]);
  const trace = useMemo(() => buildTrace(program, skipInit), [program, skipInit]);
  const lines = useMemo(() => codeLines(program, skipInit), [program, skipInit]);
  const lastStep = trace.length - 1;
  const started = stepIndex >= 0;
  const done = stepIndex === lastStep;
  const current = started ? trace[stepIndex] : null;
  const rows = current?.rows ?? [];
  const pick = (en: string, vi: string) => (locale === "vi" ? vi : en);

  // Auto-play: one step per tick, stopping on the last step.
  useEffect(() => {
    if (!playing || stepIndex >= lastStep) return;
    const id = window.setTimeout(() => {
      setStepIndex((i) => {
        const next = Math.min(i + 1, lastStep);
        if (next === lastStep) setPlaying(false);
        return next;
      });
    }, AUTO_PLAY_MS);
    return () => window.clearTimeout(id);
  }, [playing, stepIndex, lastStep]);

  function restart() {
    setStepIndex(-1);
    setPlaying(false);
  }

  function choosePreset(id: LoopProgram["id"]) {
    const p = PRESETS.find((x) => x.id === id)!;
    setPresetId(id);
    setEditText(formatList(customItems[id] ?? p.items).slice(1, -1));
    setEditError(null);
    restart();
  }

  function applyNumbers(e: FormEvent) {
    e.preventDefault();
    const parsed = parseNumberList(editText);
    if (!parsed.ok) {
      setEditError(pick(parsed.en, parsed.vi));
      return;
    }
    setEditError(null);
    setCustomItems((prev) => ({ ...prev, [presetId]: parsed.values }));
    restart();
  }

  const back = () => {
    setPlaying(false);
    setStepIndex((i) => Math.max(i - 1, -1));
  };
  const next = () => {
    setPlaying(false);
    setStepIndex((i) => Math.min(i + 1, lastStep));
  };
  const togglePlay = () => {
    if (playing) return setPlaying(false);
    if (done) setStepIndex(-1);
    setPlaying(true);
  };

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.target instanceof HTMLInputElement) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      back();
    }
  }

  const stepLabel = started ? `${t("loopSimStep")} ${stepIndex + 1} ${t("loopSimOf")} ${trace.length}` : t("loopSimNotStarted");
  const errorLine = current?.error ? current.line : null;

  return (
    <div className="space-y-4 rounded-3xl bg-gradient-to-b from-sky-50 to-white p-1" onKeyDown={onKeyDown}>
      {/* Screen readers hear each step as it happens. */}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {current ? `${stepLabel}. ${pick(current.en, current.vi)}` : ""}
      </p>

      <div className="space-y-3 rounded-2xl border-4 border-sky-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("loopSimPresetLabel")}>
          <span className="text-base font-black text-sky-800">{t("loopSimPresetLabel")}</span>
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={presetId === p.id}
              onClick={() => choosePreset(p.id)}
              className={`rounded-full border-2 px-3 py-1 text-sm font-bold transition ${
                presetId === p.id ? "border-sky-500 bg-sky-100 text-sky-900" : "border-slate-200 bg-white text-slate-700 hover:border-sky-300"
              }`}
            >
              {t(PRESET_LABEL[p.id])}
            </button>
          ))}
        </div>

        {program.editable && (
          <form onSubmit={applyNumbers} className="flex flex-wrap items-center gap-2">
            <label htmlFor={inputId} className="text-sm font-bold text-slate-700">
              {t("loopSimEditLabel")}
            </label>
            <input
              id={inputId}
              type="text"
              inputMode="numeric"
              value={editText}
              maxLength={MAX_ITEMS * 6}
              onChange={(e) => setEditText(e.target.value)}
              aria-invalid={editError ? true : undefined}
              aria-describedby={hintId}
              className="w-44 rounded-xl border-2 border-slate-300 px-3 py-1.5 font-mono text-base font-bold text-slate-800 outline-none focus:border-sky-500"
            />
            <button type="submit" className="rounded-full bg-sky-600 px-3 py-1.5 text-sm font-bold text-white hover:bg-sky-700">
              {t("loopSimEditApply")}
            </button>
            <p id={hintId} className={`w-full text-xs ${editError ? "font-semibold text-rose-700" : "text-slate-600"}`} aria-live="polite">
              {editError ?? t("loopSimEditHint")}
            </p>
          </form>
        )}

        <label className="flex w-fit cursor-pointer items-center gap-2 rounded-xl border-2 border-rose-200 bg-rose-50 px-3 py-2 text-sm font-bold text-rose-800">
          <input
            type="checkbox"
            role="switch"
            checked={skipInit}
            onChange={(e) => {
              setSkipInit(e.target.checked);
              restart();
            }}
            className="h-4 w-4 accent-rose-600"
          />
          🤔 {t("loopSimForgetInit")}
        </label>
        {skipInit && <p className="text-sm text-rose-800">{t("loopSimForgetInitOn")}</p>}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="min-w-0 rounded-2xl border-4 border-emerald-300 bg-emerald-50/40 p-4">
          <p className="mb-3 text-lg font-black text-emerald-800">
            🐍 {t("loopSimTitle")} ·{" "}
            <Term en="for-loop" vi="vòng lặp for" />
          </p>
          <div className="overflow-x-auto rounded-xl bg-white p-3 font-mono text-sm leading-relaxed sm:text-base shadow-inner">
            {lines.map((line) => {
              const active = current?.line === line.key;
              const isError = errorLine === line.key;
              return (
                <div key={line.key}>
                  <div
                    aria-current={active ? "step" : undefined}
                    className={`flex gap-3 rounded-lg px-2 py-1 transition-colors duration-300 ${
                      isError
                        ? "bg-rose-200 shadow-[0_0_0_3px_rgba(244,63,94,0.5)]"
                        : active
                          ? "bg-yellow-200 shadow-[0_0_0_3px_rgba(250,204,21,0.6)]"
                          : ""
                    }`}
                  >
                    <span className="w-5 shrink-0 select-none text-right text-slate-400">{line.number}</span>
                    <span className="whitespace-pre">
                      {"    ".repeat(line.indent)}
                      <PyLine text={line.text} />
                    </span>
                  </div>
                  {skipInit && line.key === "list" && (
                    <div className="ml-8 rounded-lg border-2 border-dashed border-rose-300 px-2 py-0.5 text-sm text-rose-700">
                      ⚠️ {program.accName} = {program.initValue} — {t("loopSimMissingLine")}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label={t("loopSimTitle")}>
            <button
              type="button"
              onClick={back}
              disabled={!started}
              className="flex items-center gap-1 rounded-full border-2 border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden /> {t("loopSimBack")}
            </button>
            <button
              type="button"
              onClick={next}
              disabled={done}
              className="flex items-center gap-1 rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-slate-900 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t("loopSimNext")} <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-pressed={playing}
              className="flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-800"
            >
              {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
              {playing ? t("loopSimPause") : t("loopSimPlay")}
            </button>
            <button
              type="button"
              onClick={restart}
              disabled={!started}
              className="flex items-center gap-1.5 rounded-full border-2 border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> {t("loopSimReset")}
            </button>
            <span className="ml-auto text-sm font-bold text-slate-600">{stepLabel}</span>
          </div>
          <p className="mt-2 text-xs text-slate-600">{t("loopSimKeysHint")}</p>
        </div>

        <div className="min-w-0 space-y-4">
          <div className="rounded-2xl border-4 border-sky-300 bg-sky-50/40 p-4">
            <p className="mb-2 text-lg font-black text-sky-800">
              📋 {t("loopSimListTitle")} <span className="font-mono text-base text-sky-700">{program.listName}</span>
            </p>
            {program.items.length === 0 ? (
              <p className="font-mono text-lg font-bold text-slate-700">[ ]</p>
            ) : (
              <ol className="flex flex-wrap gap-2" aria-label={program.listName}>
                {program.items.map((v, i) => {
                  const isCurrent = current?.itemIndex === i;
                  const visited = rows.some((r) => r.iteration === i + 1) && !isCurrent;
                  return (
                    <li
                      key={i}
                      aria-current={isCurrent ? "true" : undefined}
                      className={`flex min-w-12 flex-col items-center rounded-xl border-2 px-2 py-1 font-mono transition ${
                        isCurrent
                          ? "scale-110 border-amber-500 bg-amber-100 text-slate-900"
                          : visited
                            ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                            : "border-slate-200 bg-white text-slate-800"
                      }`}
                    >
                      <span className="text-lg font-bold">{formatValue(v)}</span>
                      <span className="text-[11px] text-slate-600">[{i}]</span>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          <div className="rounded-2xl border-4 border-purple-200 bg-purple-50/40 p-4">
            <p className="mb-2 text-lg font-black text-purple-800">📦 {t("loopSimVariablesTitle")}</p>
            <div className="grid gap-3 font-mono text-lg sm:grid-cols-2">
              <div className="rounded-xl bg-white px-3 py-2 shadow-inner">
                <span className="text-sky-800">{program.itemName}</span> ={" "}
                <span className="font-bold text-amber-700">{current?.item != null ? formatValue(current.item) : "—"}</span>
                <p className="font-sans text-xs text-slate-600">
                  <Term en="iterate" vi="duyệt">
                    {pick("current item", "phần tử hiện tại")}
                  </Term>
                </p>
              </div>
              <div className={`rounded-xl px-3 py-2 shadow-inner ${current?.error ? "bg-rose-50" : "bg-white"}`}>
                <span className="text-sky-800">{program.accName}</span> ={" "}
                {current?.acc !== undefined ? (
                  <span className="font-bold text-emerald-700">{current.acc}</span>
                ) : (
                  <span className={`text-sm ${skipInit && started ? "font-bold text-rose-700" : "text-slate-500"}`}>
                    {started ? t("loopSimNotYet") : "—"}
                  </span>
                )}
                <p className="font-sans text-xs text-slate-600">
                  <Term en="accumulator" vi="biến tích lũy" />
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border-4 border-amber-200 bg-amber-50/40 p-4">
            <p className="mb-2 text-lg font-black text-amber-800">
              🧮 <Term en="running total" vi="tổng chạy">{t("loopSimTableTitle")}</Term>
            </p>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-slate-700">
                  <th scope="col" className="py-1 pr-2 font-bold">{t("loopSimTableRound")}</th>
                  <th scope="col" className="py-1 pr-2 font-mono font-bold">{program.itemName}</th>
                  <th scope="col" className="py-1 pr-2 font-bold">{t("loopSimTableWork")}</th>
                  <th scope="col" className="py-1 font-mono font-bold">{program.accName}</th>
                </tr>
              </thead>
              <tbody className="font-mono">
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-1.5 font-sans text-slate-600">
                      {t("loopSimTableEmpty")}
                    </td>
                  </tr>
                ) : (
                  rows.map((r) => (
                    <tr key={r.iteration} className={`border-t border-amber-200 ${r.iteration === current?.iteration ? "bg-amber-100" : ""}`}>
                      <td className="py-1.5 pr-2 font-sans font-bold text-slate-800">{r.iteration}</td>
                      <td className="py-1.5 pr-2 text-amber-800">{formatValue(r.item)}</td>
                      <td className="py-1.5 pr-2 text-slate-800">{r.work}</td>
                      <td className="py-1.5 font-bold text-emerald-800">{r.after}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border-4 border-slate-300 bg-white p-4">
            <p className="mb-2 text-lg font-black text-slate-700">🖥️ {t("loopSimConsoleTitle")}</p>
            <div className="min-h-14 rounded-xl bg-slate-900 p-3 font-mono text-sm">
              {current?.error ? (
                <span className="text-rose-300">{current.error.python}</span>
              ) : current?.output ? (
                <span className="text-emerald-300">
                  <span className="text-slate-400">{">_ "}</span>
                  {current.output}
                </span>
              ) : (
                <span className="text-slate-400">
                  {">_ "}
                  {t("loopSimConsoleReady")}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {current && (
        <div
          className={`animate-pop-in flex items-start gap-2 rounded-2xl border-4 p-4 ${
            current.error ? "border-rose-300 bg-rose-50" : "border-sky-300 bg-sky-50"
          }`}
        >
          <span className="text-2xl" aria-hidden>
            {current.error ? "🛑" : "🤖"}
          </span>
          <p className={`text-base font-semibold ${current.error ? "text-rose-900" : "text-sky-900"}`}>{pick(current.en, current.vi)}</p>
        </div>
      )}
      {done && (
        <p className="px-2 text-base font-black text-emerald-800">{current?.error ? t("loopSimErrorDone") : t("loopSimAllDone")}</p>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";

type Qty = "one" | "many";

interface Row {
  key: "dog" | "owner" | "house";
  icon: string;
  singular: string;
  plural: string;
  tone: string;
}

const ROWS: Row[] = [
  { key: "dog", icon: "🐕", singular: "dog", plural: "dogs", tone: "border-indigo-300 bg-indigo-50 text-indigo-900" },
  { key: "owner", icon: "🧑", singular: "owner", plural: "owners", tone: "border-sky-300 bg-sky-50 text-sky-900" },
  { key: "house", icon: "🏠", singular: "house", plural: "houses", tone: "border-slate-300 bg-slate-50 text-slate-800" },
];

/** A noun that owns something: add 's for one, just ' after the plural s. A noun that is owned: no apostrophe. */
function Word({ row, qty, owns }: { row: Row; qty: Qty; owns: boolean }) {
  const word = qty === "one" ? row.singular : row.plural;
  if (!owns) return <span>{word}</span>;
  return (
    <span>
      {qty === "one" ? (
        <>
          {word}
          <mark className="rounded bg-amber-200 px-0.5 font-extrabold text-amber-900">&apos;s</mark>
        </>
      ) : (
        <>
          {word}
          <mark className="rounded bg-amber-200 px-0.5 font-extrabold text-amber-900">&apos;</mark>
        </>
      )}
    </span>
  );
}

/** "The dog's owner's house is large." — three independent One / Many toggles drive both the picture
 *  and the correctly punctuated sentence. English-only: it teaches English grammar, same as the lesson. */
export default function ApostropheSimulator() {
  const [qty, setQty] = useState<Record<Row["key"], Qty>>({ dog: "one", owner: "one", house: "one" });
  const set = (key: Row["key"], value: Qty) => setQty((prev) => ({ ...prev, [key]: value }));
  const verb = qty.house === "one" ? "is" : "are";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="mb-1 text-center text-sm font-semibold text-slate-800">Apostrophe Simulator</p>
      <p className="mb-4 text-center text-xs text-slate-500">
        Change how many of each there are and watch the apostrophes move.
      </p>

      <div className="space-y-2">
        {ROWS.map((row) => {
          const count = qty[row.key] === "one" ? 1 : 3;
          return (
            <div key={row.key} className={`flex flex-wrap items-center gap-3 rounded-xl border-2 px-3 py-2 ${row.tone}`}>
              <div className="w-20 text-xs font-bold uppercase tracking-wide">{row.plural}</div>
              <div role="group" aria-label={`Number of ${row.plural}`} className="flex overflow-hidden rounded-lg border border-slate-300 bg-white">
                {(["one", "many"] as Qty[]).map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={qty[row.key] === value}
                    onClick={() => set(row.key, value)}
                    className={`px-3 py-1 text-xs font-semibold transition-colors ${
                      qty[row.key] === value ? "bg-indigo-700 text-white" : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {value === "one" ? "1" : "Many"}
                  </button>
                ))}
              </div>
              <div className="flex min-h-[2rem] flex-1 items-center justify-end gap-1 text-2xl" aria-hidden="true">
                {Array.from({ length: count }, (_, i) => (
                  <span key={i}>{row.icon}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border-2 border-indigo-300 bg-indigo-50 px-4 py-4 text-center" aria-live="polite">
        <p className="text-lg font-semibold leading-relaxed text-slate-900 sm:text-xl">
          The <Word row={ROWS[0]} qty={qty.dog} owns /> <Word row={ROWS[1]} qty={qty.owner} owns />{" "}
          <Word row={ROWS[2]} qty={qty.house} owns={false} /> {verb} large.
        </p>
      </div>

      <ul className="mt-3 space-y-1 text-xs leading-relaxed text-slate-600">
        <li>
          <b>One owner</b> → add <b>&apos;s</b> (dog&apos;s, owner&apos;s).
        </li>
        <li>
          <b>Many owners</b> (plural already ends in s) → add just <b>&apos;</b> after the s (dogs&apos;, owners&apos;).
        </li>
        <li>
          <b>The last word owns nothing</b>, so no apostrophe — and it sets the verb: house <b>is</b>, houses <b>are</b>.
        </li>
      </ul>
    </div>
  );
}

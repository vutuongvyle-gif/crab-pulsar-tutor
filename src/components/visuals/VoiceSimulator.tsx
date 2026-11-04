"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";

type Role = "subject" | "verb" | "object";
type Tab = "toggle" | "convert" | "sandbox";

const ROLE_STYLE: Record<Role, { box: string; label: string; name: string }> = {
  subject: { box: "border-sky-300 bg-sky-100 text-sky-900", label: "text-sky-700", name: "Subject" },
  verb: { box: "border-emerald-300 bg-emerald-100 text-emerald-900", label: "text-emerald-700", name: "Verb" },
  object: { box: "border-amber-300 bg-amber-100 text-amber-900", label: "text-amber-700", name: "Object / Agent" },
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// ---------------------------------------------------------------- Tab A: voice toggle

interface Phrase {
  text: string; // as written at the start of a sentence, e.g. "The boy"
  proper?: boolean; // proper nouns keep their capital mid-sentence
}
interface Preset {
  doer: Phrase;
  receiver: Phrase;
  activeVerb: string;
  passiveVerb: string;
  tense: string;
}

const PRESETS: Preset[] = [
  { doer: { text: "The boy" }, receiver: { text: "The piano" }, activeVerb: "plays", passiveVerb: "is played", tense: "present" },
  { doer: { text: "The dog" }, receiver: { text: "The cat" }, activeVerb: "scares", passiveVerb: "is scared", tense: "present" },
  { doer: { text: "Kira", proper: true }, receiver: { text: "The thunder" }, activeVerb: "heard", passiveVerb: "was heard", tense: "past" },
  { doer: { text: "Mary", proper: true }, receiver: { text: "The pizza" }, activeVerb: "will eat", passiveVerb: "will be eaten", tense: "future" },
];

const show = (p: Phrase, first: boolean) =>
  first || p.proper ? p.text : p.text.charAt(0).toLowerCase() + p.text.slice(1);

function VoiceToggle() {
  const [idx, setIdx] = useState(0);
  const [passive, setPassive] = useState(false);
  const preset = PRESETS[idx];

  // FLIP: remember where each phrase sat, then slide it from there to its new spot after a toggle.
  const els = useRef(new Map<string, HTMLElement>());
  const prev = useRef<{ idx: number; pos: Map<string, [number, number]> } | null>(null);
  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos = new Map<string, [number, number]>();
    els.current.forEach((el, key) => {
      const x = el.offsetLeft;
      const y = el.offsetTop;
      pos.set(key, [x, y]);
      const before = prev.current && prev.current.idx === idx ? prev.current.pos.get(key) : undefined;
      if (reduce) return;
      if (before) {
        const dx = before[0] - x;
        const dy = before[1] - y;
        if (dx || dy) {
          el.style.transition = "none";
          el.style.transform = `translate(${dx}px, ${dy}px)`;
          requestAnimationFrame(() => {
            el.style.transition = "transform 650ms cubic-bezier(.2,.8,.2,1)";
            el.style.transform = "";
          });
        }
      } else if (prev.current && prev.current.idx === idx) {
        el.style.transition = "none";
        el.style.opacity = "0";
        requestAnimationFrame(() => {
          el.style.transition = "opacity 500ms ease 250ms";
          el.style.opacity = "";
        });
      }
    });
    prev.current = { idx, pos };
  }, [passive, idx]);

  const reg = (key: string) => (el: HTMLElement | null) => {
    if (el) els.current.set(key, el);
    else els.current.delete(key);
  };

  const first = passive ? preset.receiver : preset.doer;
  const last = passive ? preset.doer : preset.receiver;
  const verb = passive ? preset.passiveVerb : preset.activeVerb;

  const token = (key: string, role: Role, text: string, label: string, extra = "") => (
    <span key={key} ref={reg(key)} className="inline-flex flex-col items-center gap-1">
      <span
        className={`rounded-lg border-2 px-3 py-1.5 text-lg font-semibold transition-shadow hover:shadow-md sm:text-2xl ${ROLE_STYLE[role].box} ${extra}`}
      >
        {text}
      </span>
      <span className={`text-[10px] font-bold uppercase tracking-wide ${ROLE_STYLE[role].label}`}>{label}</span>
    </span>
  );

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Example sentence">
        {PRESETS.map((p, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              idx === i ? "border-indigo-700 bg-indigo-700 text-white" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            {i === 3 ? "Future tense" : `Example ${i + 1}`}
          </button>
        ))}
      </div>

      <div role="group" aria-label="Voice" className="mx-auto mb-4 flex w-full max-w-xs overflow-hidden rounded-full border border-slate-300 bg-white text-sm font-semibold">
        {[false, true].map((v) => (
          <button
            key={String(v)}
            type="button"
            aria-pressed={passive === v}
            onClick={() => setPassive(v)}
            className={`flex-1 px-4 py-2 transition-colors ${passive === v ? "bg-indigo-700 text-white" : "text-slate-600 hover:bg-slate-100"}`}
          >
            {v ? "Passive voice" : "Active voice"}
          </button>
        ))}
      </div>

      <div className="rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-5" aria-live="polite">
        <div className="relative flex flex-wrap items-start justify-center gap-x-3 gap-y-4">
          {token(
            "first",
            "subject",
            show(first, true),
            "Subject",
          )}
          {token("verb", "verb", verb, "Verb")}
          {passive && token("by", "object", "by", "Agent marker", "opacity-90")}
          {token("last", "object", show(last, false), passive ? "Agent (the doer)" : "Object")}
        </div>
        <p className="sr-only">
          {`${show(first, true)} ${verb} ${passive ? "by " : ""}${show(last, false)}.`}
        </p>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        {passive ? (
          <>
            The <b>receiver</b> of the action moves to the front and becomes the subject. The verb becomes{" "}
            <b>to be + past participle</b> (<span className="font-semibold">{preset.activeVerb}</span> →{" "}
            <span className="font-semibold">{preset.passiveVerb}</span>, still {preset.tense} tense), and the doer slides
            to the end behind <b>by</b>.
          </>
        ) : (
          <>
            The <b>doer</b> comes first as the subject, the verb says what it does, and the <b>object</b> receives the
            action. Active voice is direct and clear.
          </>
        )}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------- Tab B: conversion wizard

interface WizardSentence {
  words: { t: string; part: "receiver" | "verb" | "by" | "agent" }[];
  agent: string;
  receiver: string;
  verbPassive: string;
  verbActive: string;
  wrongVerb: string;
  tense: string;
}

const SENTENCES: WizardSentence[] = [
  {
    words: [
      { t: "The", part: "receiver" }, { t: "pizza", part: "receiver" },
      { t: "will", part: "verb" }, { t: "be", part: "verb" }, { t: "eaten", part: "verb" },
      { t: "by", part: "by" }, { t: "Mary", part: "agent" },
    ],
    agent: "Mary", receiver: "the pizza", verbPassive: "will be eaten", verbActive: "will eat", wrongVerb: "ate", tense: "future",
  },
  {
    words: [
      { t: "The", part: "receiver" }, { t: "trophy", part: "receiver" },
      { t: "was", part: "verb" }, { t: "lifted", part: "verb" },
      { t: "by", part: "by" }, { t: "the", part: "agent" }, { t: "captain", part: "agent" },
    ],
    agent: "the captain", receiver: "the trophy", verbPassive: "was lifted", verbActive: "lifted", wrongVerb: "lifts", tense: "past",
  },
  {
    words: [
      { t: "The", part: "receiver" }, { t: "letters", part: "receiver" },
      { t: "are", part: "verb" }, { t: "delivered", part: "verb" },
      { t: "by", part: "by" }, { t: "the", part: "agent" }, { t: "postie", part: "agent" },
    ],
    agent: "the postie", receiver: "the letters", verbPassive: "are delivered", verbActive: "delivers", wrongVerb: "delivered", tense: "present",
  },
];

type SlotKey = "subject" | "verb" | "object";
interface Chip {
  id: string;
  text: string;
  correctFor: SlotKey | null;
}

function Wizard() {
  const [si, setSi] = useState(0);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [hint, setHint] = useState("");
  const [placed, setPlaced] = useState<Record<SlotKey, string | null>>({ subject: null, verb: null, object: null });
  const [picked, setPicked] = useState<string | null>(null);
  const [result, setResult] = useState<"idle" | "wrong" | "done">("idle");
  const s = SENTENCES[si];

  const chips: Chip[] = useMemo(() => {
    const list: Chip[] = [
      { id: "agent", text: s.agent, correctFor: "subject" },
      { id: "verb", text: s.verbActive, correctFor: "verb" },
      { id: "receiver", text: s.receiver, correctFor: "object" },
      { id: "passive", text: s.verbPassive, correctFor: null },
      { id: "wrong", text: s.wrongVerb, correctFor: null },
    ];
    // Deterministic shuffle so the bank order isn't a giveaway but doesn't change on re-render.
    return [...list].sort((a, b) => ((a.id.charCodeAt(0) * (si + 3)) % 7) - ((b.id.charCodeAt(0) * (si + 3)) % 7));
  }, [s, si]);
  const chipById = (id: string | null) => chips.find((c) => c.id === id);

  const reset = (next: number) => {
    setSi(next);
    setStep(1);
    setHint("");
    setPlaced({ subject: null, verb: null, object: null });
    setPicked(null);
    setResult("idle");
  };

  const clickWord = (part: WizardSentence["words"][number]["part"]) => {
    if (step === 1) {
      if (part === "verb") {
        setHint("");
        setStep(2);
      } else {
        setHint("Not quite — the verb is the action, including its helper words (to be). Look for the \"to be\" + past participle.");
      }
    } else if (step === 2) {
      if (part === "agent") {
        setHint("");
        setStep(3);
      } else if (part === "by") {
        setHint("\"by\" points to the doer — click the word(s) right after it.");
      } else {
        setHint("That's the thing receiving the action. Who or what is actually doing it? Look after \"by\".");
      }
    }
  };

  const place = (slot: SlotKey, chipId: string | null) => {
    setResult("idle");
    setPlaced((p) => {
      const next = { ...p };
      if (chipId) (Object.keys(next) as SlotKey[]).forEach((k) => { if (next[k] === chipId) next[k] = null; });
      next[slot] = chipId;
      return next;
    });
    setPicked(null);
  };

  const used = new Set(Object.values(placed));
  const allFilled = placed.subject && placed.verb && placed.object;
  const correct =
    chipById(placed.subject)?.correctFor === "subject" &&
    chipById(placed.verb)?.correctFor === "verb" &&
    chipById(placed.object)?.correctFor === "object";
  const sentence = allFilled
    ? `${cap(chipById(placed.subject)!.text)} ${chipById(placed.verb)!.text} ${chipById(placed.object)!.text}.`
    : "";

  const steps = ["Identify the verb", "Find the doer", "Rearrange & match tense"];

  return (
    <div>
      <ol className="mb-4 flex flex-wrap gap-2 text-xs font-semibold">
        {steps.map((label, i) => {
          const n = i + 1;
          const done = result === "done" || step > n;
          return (
            <li
              key={label}
              aria-current={step === n && result !== "done" ? "step" : undefined}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1 transition-colors ${
                done ? "border-emerald-300 bg-emerald-50 text-emerald-800" : step === n ? "border-indigo-700 bg-indigo-700 text-white" : "border-slate-200 bg-white text-slate-400"
              }`}
            >
              <span>{done ? "✓" : n}</span> {label}
            </li>
          );
        })}
      </ol>

      <p className="mb-2 text-sm font-semibold text-slate-800">
        {result === "done"
          ? "Brilliant — you converted it!"
          : step === 1
            ? "Step 1 — Click the verb in this passive sentence."
            : step === 2
              ? "Step 2 — Click the word(s) for who or what is really doing the action."
              : `Step 3 — Build the active sentence. Keep the verb in the ${s.tense} tense.`}
      </p>

      <div className="mb-3 flex flex-wrap gap-1.5 rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-4 text-lg font-semibold text-slate-900 sm:text-xl">
        {s.words.map((w, i) => {
          const isVerb = step > 1 && w.part === "verb";
          const isAgent = step > 2 && w.part === "agent";
          const clickable = step < 3;
          return (
            <button
              key={i}
              type="button"
              disabled={!clickable}
              onClick={() => clickWord(w.part)}
              className={`rounded-md border-2 px-2 py-0.5 transition ${
                isVerb ? ROLE_STYLE.verb.box : isAgent ? ROLE_STYLE.object.box : "border-transparent"
              } ${clickable ? "cursor-pointer hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 hover:shadow-sm" : "cursor-default"}`}
            >
              {w.t}
              {i === s.words.length - 1 ? "." : ""}
            </button>
          );
        })}
      </div>

      {hint && <p role="status" className="mb-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">{hint}</p>}

      {step === 3 && (
        <div>
          <p className="mb-2 text-xs text-slate-500">Drag a tile into a slot — or tap a tile, then tap a slot. Tap a filled slot to remove it.</p>
          <div className="mb-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {(["subject", "verb", "object"] as SlotKey[]).map((slot) => {
              const chip = chipById(placed[slot]);
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => (chip ? place(slot, null) : picked ? place(slot, picked) : undefined)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const id = e.dataTransfer.getData("text/plain");
                    if (id) place(slot, id);
                  }}
                  className={`min-h-[3.5rem] rounded-xl border-2 px-3 py-2 text-left transition ${
                    chip ? `${ROLE_STYLE[slot].box} font-semibold` : "border-dashed border-slate-300 bg-white text-slate-400 hover:border-indigo-400"
                  }`}
                >
                  <span className={`block text-[10px] font-bold uppercase tracking-wide ${chip ? ROLE_STYLE[slot].label : "text-slate-400"}`}>
                    {ROLE_STYLE[slot].name.split(" / ")[0]}
                  </span>
                  {chip ? chip.text : "drop here"}
                </button>
              );
            })}
          </div>

          <div className="mb-3 flex flex-wrap gap-2" aria-label="Word tiles">
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                draggable
                disabled={used.has(c.id)}
                aria-pressed={picked === c.id}
                onDragStart={(e) => e.dataTransfer.setData("text/plain", c.id)}
                onClick={() => setPicked(picked === c.id ? null : c.id)}
                className={`rounded-lg border-2 px-3 py-1.5 text-sm font-semibold transition ${
                  used.has(c.id)
                    ? "border-slate-100 bg-slate-100 text-slate-300"
                    : picked === c.id
                      ? "border-indigo-700 bg-indigo-100 text-indigo-900"
                      : "border-slate-300 bg-white text-slate-800 hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-sm"
                }`}
              >
                {c.text}
              </button>
            ))}
          </div>

          {result !== "done" && (
            <button
              type="button"
              disabled={!allFilled}
              onClick={() => setResult(correct ? "done" : "wrong")}
              className="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Check my sentence
            </button>
          )}
          {result === "wrong" && (
            <p role="status" className="mt-3 animate-shake rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">
              Not yet. The doer goes first as the subject, and the verb must stay in the <b>{s.tense}</b> tense —
              &quot;{s.verbPassive}&quot; becomes &quot;{s.verbActive}&quot;.
            </p>
          )}
          {result === "done" && (
            <div role="status" className="mt-3 rounded-xl border-2 border-emerald-300 bg-emerald-50 px-4 py-3 text-emerald-900">
              <p className="text-lg font-bold"><span className="mr-1">🎉</span>{sentence}</p>
              <p className="mt-1 text-sm">
                Same {s.tense} tense: <b>{s.verbPassive}</b> → <b>{s.verbActive}</b>. The doer is now the subject.
              </p>
              <button
                type="button"
                onClick={() => reset((si + 1) % SENTENCES.length)}
                className="mt-3 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                Try another sentence
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Tab C: sandbox

function Sandbox() {
  const [text, setText] = useState("The cat chased the mouse");
  const [roles, setRoles] = useState<Record<number, Role>>({});
  const [brush, setBrush] = useState<Role>("subject");
  const [shown, setShown] = useState(false);
  const [error, setError] = useState("");

  const words = useMemo(() => text.trim().split(/\s+/).filter(Boolean), [text]);

  const edit = (v: string) => {
    setText(v);
    setRoles({});
    setShown(false);
    setError("");
  };
  const assign = (i: number) => {
    setShown(false);
    setError("");
    setRoles((r) => {
      const next = { ...r };
      if (next[i] === brush) delete next[i];
      else next[i] = brush;
      return next;
    });
  };
  const visualise = () => {
    const has = (role: Role) => words.some((_, i) => roles[i] === role);
    if (!words.length) setError("Type a sentence first.");
    else if (!has("subject") || !has("verb")) setError("Tag at least one Subject word and one Verb word.");
    else {
      setError("");
      setShown(true);
    }
  };

  const groups = useMemo(() => {
    const out: { role: Role | null; text: string }[] = [];
    words.forEach((w, i) => {
      const role = roles[i] ?? null;
      const last = out[out.length - 1];
      if (last && last.role === role) last.text += ` ${w}`;
      else out.push({ role, text: w });
    });
    return out;
  }, [words, roles]);

  return (
    <div>
      <label htmlFor="voice-sandbox-input" className="mb-1 block text-xs font-semibold text-slate-600">
        Type a simple sentence
      </label>
      <input
        id="voice-sandbox-input"
        value={text}
        maxLength={120}
        onChange={(e) => edit(e.target.value)}
        className="mb-4 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />

      <p className="mb-2 text-xs text-slate-500">Pick a label, then tap the words that match. Tap again to un-tag.</p>
      <div role="group" aria-label="Label to apply" className="mb-3 flex flex-wrap gap-2">
        {(Object.keys(ROLE_STYLE) as Role[]).map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={brush === r}
            onClick={() => setBrush(r)}
            className={`rounded-full border-2 px-3 py-1 text-xs font-bold transition ${ROLE_STYLE[r].box} ${
              brush === r ? "ring-2 ring-indigo-600 ring-offset-1" : "opacity-70 hover:opacity-100"
            }`}
          >
            {ROLE_STYLE[r].name}
          </button>
        ))}
      </div>

      <div className="mb-3 flex min-h-[3.5rem] flex-wrap gap-1.5 rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-3">
        {words.map((w, i) => (
          <button
            key={`${i}-${w}`}
            type="button"
            onClick={() => assign(i)}
            className={`rounded-md border-2 px-2 py-0.5 text-lg font-semibold transition hover:-translate-y-0.5 hover:shadow-sm ${
              roles[i] ? ROLE_STYLE[roles[i]].box : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
            }`}
          >
            {w}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={visualise}
        className="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-800"
      >
        Visualise my sentence
      </button>
      {error && <p role="alert" className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">{error}</p>}

      {shown && (
        <div className="mt-4 rounded-xl border-2 border-slate-200 bg-white p-4" aria-live="polite">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Your structural map</p>
          <div className="flex flex-wrap items-start gap-x-2 gap-y-3">
            {groups.map((g, i) => (
              <span key={i} className="inline-flex animate-pop-in flex-col items-center gap-1" style={{ animationDelay: `${i * 90}ms` }}>
                <span
                  className={`rounded-lg border-2 px-3 py-1.5 text-lg font-semibold ${
                    g.role ? ROLE_STYLE[g.role].box : "border-slate-200 bg-slate-50 text-slate-500"
                  }`}
                >
                  {g.text}
                </span>
                <span className={`text-[10px] font-bold uppercase tracking-wide ${g.role ? ROLE_STYLE[g.role].label : "text-slate-400"}`}>
                  {g.role ? ROLE_STYLE[g.role].name : "—"}
                </span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- shell

/** The "Active vs. Passive Voice Simulator": swap an example between voices, convert passive → active
 *  step by step, then map your own sentence. English-only: it teaches English grammar, same as the lesson. */
export default function VoiceSimulator() {
  const [tab, setTab] = useState<Tab>("toggle");

  const tabs: { id: Tab; label: string }[] = [
    { id: "toggle", label: "Voice toggle" },
    { id: "convert", label: "Convert it" },
    { id: "sandbox", label: "My sentence" },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="mb-1 text-center text-sm font-semibold text-slate-800">Active vs. Passive Voice Simulator</p>
      <p className="mb-4 text-center text-xs text-slate-500">
        <span className="font-semibold text-sky-700">Subject</span> · <span className="font-semibold text-emerald-700">Verb</span> ·{" "}
        <span className="font-semibold text-amber-700">Object / Agent</span>
      </p>

      <div role="tablist" aria-label="Simulator sections" className="mb-4 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 text-xs font-semibold sm:text-sm">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-2 py-2 transition-colors ${tab === t.id ? "bg-white text-indigo-800 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel">
        {tab === "toggle" && <VoiceToggle />}
        {tab === "convert" && <Wizard />}
        {tab === "sandbox" && <Sandbox />}
      </div>
    </div>
  );
}

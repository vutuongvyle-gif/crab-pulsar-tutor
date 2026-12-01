# Portfolio Showcase: Crab Pulsar Tutor

## Card Metadata

- **Project Title:** Crab Pulsar Tutor
- **Category Tag:** `AI / Full-Stack Engineering / EdTech`
- **Repository:** `https://github.com/vutuongvyle-gif/crab-pulsar-tutor`

## Recruiter Summary (2 Sentences)

Built a bilingual (English/Vietnamese) AI tutoring platform in Next.js, TypeScript, and PostgreSQL that pairs a Socratic Google Gemini mentor with server-side answer isolation, persistent misconception memory, and automated curriculum quality tests across 91 lessons. Engineered an offline-first architecture with 9 standalone interactive HTML simulators, a 487-item dual-curriculum exercise bank ingested via Python and Gemini, and single-page A4 print rendering for written maths assessments.

## Compact Architecture Flow

`Textbook PDFs & Student Session -> Python/Gemini Ingestion + Server-Side Socratic API (Gemini + Tavily + Unlock Gate) -> Guided Hints, Bilingual Simulators, A4 Exam Papers & Parent Telemetry (Supabase/Telegram)`

## Tech Stack Pills

`Next.js 16` `React 19` `TypeScript` `Tailwind CSS` `Google Gemini` `Tavily Search` `Supabase (PostgreSQL)` `Zustand` `KaTeX` `Vitest` `Python`

## Key Outcomes (Verified)

- **110 passing unit & curriculum-integrity tests** across 15 Vitest suites (`npm test`) and zero TypeScript errors (`tsc --noEmit`).
- **91 structured lessons across 10 weeks**, with 18 lessons migrated to automated quality standards (bilingual videos, simulator unlock gates, 10+ four-option practice items, and bilingual A4 maths papers).
- **487 dual-curriculum practice items** (314 mapped to 45 week-day slots + 173 NZ workbook references) backed by server-side exercise resolution so answer keys stay off the client request path.
- **27-lesson English grammar audit** (`docs/english-ingestion/match-report.md`) categorizing every Weeks 1-9 lesson into replace (6), augment (10), or keep (11), validated via the Week 6 calibration pilot.

---

## Drop-In React / Tailwind Project Card Snippet

Matches a clean dark/light slate palette with subtle cyan and emerald accents.

```tsx
export function CrabPulsarTutorCard() {
  const stack = [
    "Next.js 16",
    "TypeScript",
    "Google Gemini",
    "Supabase",
    "Tavily",
    "KaTeX",
    "Vitest",
    "Python",
  ];

  const metrics = [
    { label: "Curriculum", value: "91 lessons / 10 wks" },
    { label: "Exercise Bank", value: "487 items (NZ + VN)" },
    { label: "Interactive Labs", value: "9 HTML + 13 React" },
    { label: "Test Suite", value: "110 tests / 15 suites" },
  ];

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900/90">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-700 dark:text-cyan-300">
          AI / Full-Stack Engineering / EdTech
        </span>
        <a
          href="https://github.com/vutuongvyle-gif/crab-pulsar-tutor"
          target="_blank"
          rel="noreferrer"
          className="text-xs font-medium text-slate-600 underline-offset-4 hover:text-cyan-600 hover:underline dark:text-slate-400 dark:hover:text-cyan-300"
        >
          GitHub Repo -&gt;
        </a>
      </div>

      <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        Crab Pulsar Tutor
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Built a bilingual (English/Vietnamese) AI tutoring platform in Next.js, TypeScript, and
        PostgreSQL that pairs a Socratic Google Gemini mentor with server-side answer isolation,
        persistent misconception memory, and automated curriculum quality tests across 91 lessons.
        Engineered an offline-first architecture with 9 standalone interactive HTML simulators, a
        487-item dual-curriculum exercise bank ingested via Python and Gemini, and single-page A4
        print rendering for written maths assessments.
      </p>

      <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
        <span className="text-emerald-600 dark:text-emerald-400">Input:</span> Textbook PDFs &amp;
        Session State{" "}
        <span className="text-cyan-600 dark:text-cyan-400">-&gt;</span>{" "}
        <span className="text-emerald-600 dark:text-emerald-400">Pipeline:</span> Python/Gemini
        Bank + Socratic API &amp; Unlock Gate{" "}
        <span className="text-cyan-600 dark:text-cyan-400">-&gt;</span>{" "}
        <span className="text-emerald-600 dark:text-emerald-400">Output:</span> Guided Hints,
        Bilingual Labs, A4 Papers &amp; Parent Telemetry
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/50"
          >
            <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {m.label}
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {m.value}
            </dd>
          </div>
        ))}
      </dl>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {stack.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200"
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}
```

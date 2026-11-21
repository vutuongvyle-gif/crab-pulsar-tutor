<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!--
  The block below is a COPY of the curriculum rules in CLAUDE.md, made by `npm run sync:agents`.
  Do not edit between the markers: change CLAUDE.md and re-run the sync.
-->
<!-- BEGIN:curriculum-rules -->
# Crab Pulsar Tutor — Curriculum Authoring Rules

These rules apply to every agent that builds, edits or reviews lessons in this repo. Read
`SPECIFICATION.md` (product spec) and `CONVENTIONS.md` (stack and data rules) when you need detail.
Lesson types live in `src/types/curriculum.ts`; lesson data lives in `src/data/curriculum.ts`,
`src/data/curriculum_modules_5_7.ts` and `src/data/curriculum_exercises.ts` (the practice bank).

Never read, print or edit `.env`, `.env.local` or anything under `.aider*`.

## 0. Lesson checklist (do this for EVERY lesson)

1. Find the lesson's `week` / `day` / `session` and `subject`. Decide the language mode (section 2).
2. Find videos (section 1). Record the result honestly, even if none qualifies.
3. Find or build a simulator if the subject is maths or science (section 3).
4. Write the concept check from the video's content (section 5).
5. Wire the practice from the curriculum database (section 6). Maths also needs the A4 paper (section 7).
6. Confirm the unlock gate (section 4) applies to the lesson.
7. Add the lesson id to `MIGRATED` in `src/data/lessonStandards.test.ts`. That test enforces this file's rules (videos, simulator and gate flag, 3–5 concept checks, 10+ choice questions, one-page paper) for every listed lesson. Older lessons are not held to it until migrated.
8. Run `npm run typecheck && npm run lint && npm test`. Fix failures. Do not weaken tests to pass. (`npm run lint` already reports a few older errors in `LessonSession.tsx` and `parent/CurriculumExplorer.tsx`; do not add new ones.)

## 1. Video rules

Every lesson needs a video check before it is marked `ready`. Search for a **high-quality video under 15 minutes** in **both English and Vietnamese** (Vietnamese is skipped for English/literacy lessons, see section 2).

A video qualifies only if ALL of these hold:
- Runtime is **under 15:00** and at least 3:00. A longer video qualifies only with a `timestamp_range` clip under 15:00 that fully covers the concept.
- It is on a trusted educational channel. Start with the allowlist in `src/lib/videoCuration.ts` (`TRUSTED_CHANNELS`), plus the sources in the project description (ESA, NASA STEM, NOAA, Khan Academy, PBS LearningMedia, TED-Ed, Crash Course, Veritasium, MinutePhysics, Mark Rober). Add a new channel to the allowlist only after checking it yourself.
- It is topically accurate for NZ Year 7 / Vietnam Grade 6, in clear spoken language, age-appropriate, and embeddable (the YouTube oEmbed probe passes).
- It is a real teaching video, not a short, a playlist, a reaction video or a promo.
- For the Vietnamese version: a genuine Vietnamese-language lesson (a Vietnamese teacher or dub with human-quality audio or captions). Do not use an English video with auto-translated captions as the Vietnamese version.

Record the numbers you actually read (channel, views, duration) from the YouTube Data API (`YOUTUBE_API_KEY`) or the watch page. **Never guess or invent a URL, view count, duration or timestamp.** If no video qualifies in a language, leave that language's `url` as `null`, set `verified: false`, keep the exact `searchQuery`, write why in `verification`, and tell the user. A missing video is acceptable. A fake one is not.

`src/lib/videoCuration.ts` currently enforces a 3–10 minute window (`MAX_DURATION_SECONDS = 10 * 60`). Change it to `15 * 60` and update the matching text in `SPECIFICATION.md` section 1 when you first touch video curation. Add every new video you seed to `CURATED_METADATA` with its real numbers and a `fallbackVideoId` where one exists.

Every media entry needs: `platform`, `title`, `url`, `searchQuery`, `timestampRange` (`MM:SS - MM:SS`), `visualFocus` (the animation, experiment or diagram to watch) and `verification` (what you checked and when).

## 2. Language rules

- **Maths, science, computer science, engineering, space and energy lessons:** both an English version and a Vietnamese version. Fill every `*Vi` field (`titleVi`, `promptVi`, `optionsVi`, `explanationVi`, glossary `vi`, and so on) and set `videoUrlVi`. `localizeLesson` falls back to English for blanks, so check that nothing important is left untranslated.
- **English and literacy lessons** (`subject: "english"`: grammar, writing, reading, vocabulary): **English only. Do not create a Vietnamese version.** Leave out every `*Vi` field and leave `videoUrlVi` empty. Do not search for a Vietnamese video. This matches the existing English lessons (for example `w4-fri-lists`, where Vietnamese content was dropped on purpose). Keep the bilingual glossary tags only where they already exist in the app UI chrome.
- English lessons should still have an English video under 15 minutes and an interactive visual or simulator where one exists (for example the voice, apostrophe and PEEL simulators).
- Vietnamese text must be natural, with correct diacritics, and use standard Vietnamese school terminology from SGK Toán 6 / Khoa học tự nhiên 6 (not word-for-word translation). Math stays in KaTeX (`$...$`).

## 3. Simulator rules

Every **maths and science** lesson should have a simulator, wherever one reasonably exists. Prefer a simulator that matches the lesson's exact concept over a loosely related one. Two accepted forms:

1. **External simulator (hyperlink).** `simulator: { kind: "external", url, urlVi?, platform, name, tasks, verified }`. Preferred sources: PhET (use `urlVi` with the Vietnamese locale), GeoGebra, Desmos, Mathigon, NCTM Illuminations, Math Playground, NASA/ESA interactive tools, Scratch/Python Tutor for code. Open the link and check that it loads, runs without a login, and works on a tablet before setting `verified: true`. Write 2–4 concrete `tasks` the student must do in it ("Set the mass to 2 kg and record the speed at 3 s").
2. **Built-in simulator (HTML/JS).** Either a standalone self-contained page under `public/sims/` or `public/simulator/` (one `.html` file, no CDN dependency, reads `?lang=en|vi`, works offline), shown via `virtualLab` in an iframe, or a React component in `src/components/visuals/` registered in the `InteractiveVisual` union. Reuse existing ones first (`BedmasSimulator`, `SetsPlaceValueBuilder`, `NaturalNumberLine`, `FunctionSimulator`, `LoopTracerSimulator`, `public/simulator/space_station_lab.html`, `public/sims/energy-engineer.html`). Build new ones for maths when nothing external fits: number line, fractions bars, area and perimeter, angles, coordinates, ratio tables, divisibility and prime factor trees.
   - Built-in simulators must be keyboard and touch friendly (Pointer Events, large targets, 44px buttons) and must emit an engagement signal (section 4): after at least 5 distinct student actions (count a slider once on release, not per pixel), post `window.parent.postMessage({ type: "sim-engaged" }, window.location.origin)` exactly once. Use `public/sims/powers-of-ten.html` as the template (bilingual via `?lang=`, no external requests).
   - Plain HTML pages: no `eval`, no external scripts, no network calls, no storage that breaks in an iframe. Wrap any `localStorage` use in try/catch.

Always give `virtualLab.missions` or `simulator.tasks` so the student has something to do. Keep teacher-only `expected` results out of the student view. If no simulator exists for a topic, say so in the lesson's `teacherResources` note and in your report. Do not leave a "coming soon" card on a lesson marked `ready` without telling the user.

## 4. Unlock gate: video AND simulator before the concept check

The Concept Check stays locked until the student has:
- watched **at least 80% of the video** (existing behaviour: `VideoEmbed` with `watchThresholdPercent`, default 80, parent-adjustable to 50/80/100; seeking past the furthest watched point snaps back), AND
- **engaged with the simulator** (new, see below), for any lesson that has a simulator.

This gate is implemented in `src/lib/unlockGate.ts` (pure, unit-tested) and wired into `src/components/LessonSession.tsx` (the intro-stage button and its "To unlock" checklist). It applies to a lesson only when the lesson sets `requireSimulator: true`, so set that flag on every lesson you migrate that has a simulator. How it works:

- `simulatorEngaged` state sits next to `videoWatched` and is restored from the draft (`src/lib/lessonDraft.ts`). `canStartConceptCheck` requires video, simulator and resources together.
- A lesson with no simulator never gates on one. A lesson with no embeddable video never gates on video (existing `hasVideo` rule). Both absent means no gate.
- **What counts as "engaged":**
  - Built-in simulator (`virtualLab`): the page posts the `sim-engaged` message and `VirtualLabSection` accepts it only from its own iframe on the same origin. Opening the page alone is not enough.
  - External simulator (`simulator` with a real URL): `SimulatorCard` makes the student click "Open simulator" AND tick each of the 2–4 `tasks` (tick-to-unlock, same pattern as `requireResources`). A site we cannot instrument cannot be verified beyond that. This is a soft gate on a trusted family device, so say so in comments and do not pretend it is tamper-proof.
- The lock state is shown as a checklist of what is still missing above the button. Use `t()` strings from `src/lib/i18n.ts` (`lessonGate*`) for both languages.
- A lesson already completed once (`priorAttempt`) is never re-locked. The parent "Lesson Lock Override" in settings can still bypass it.
- `simulatorEngaged` is recorded on the local `LessonAttempt` and `SessionSummary`. **Not done yet:** mirroring it to Supabase (`/api/notify`, `supabaseSync.ts`, `/api/progress/*`, a `lesson_history.simulator_engaged` column via an `add column if not exists` migration in `supabase/`, parent analytics). Do this as its own change and keep it working when Supabase is not configured.
- Gate logic is covered by `src/lib/unlockGate.test.ts`. Extend it if you change the rules.

## 5. Concept check (based on the video)

- Write the concept check **from the video the student actually watches**, using its `timestampRange` and `visualFocus`. Questions should reward having watched: what the animation showed, the example used, the key step, the common mistake the narrator names.
- 3–5 items per lesson (existing test). Mix: 1 multiple choice, 1 true/false with a justification, 1 scenario (use `openChecks` for scenarios), then more multiple choice as needed.
- Each item gets: a clear `prompt`, 4 plausible `options` with `correctIndex`, an `explanation`, an optional `hint`, and a `teacherNote` naming the misconception a wrong answer reveals.
- If there are separate English and Vietnamese videos that differ in examples, write questions about the concept that both videos cover. Do not ask about an example that only one of them shows.
- Add flashcards (term and definition) for the lesson's core vocabulary.
- Questions must be answerable by a Year 7 student without the tutor chat. Never put the answer in the question text or the hint.

## 6. Practice (extracted from the curriculum database)

- Build practice from the curriculum bank in `src/data/curriculum_exercises.ts` using `src/lib/bankExercises.ts` (`getBankExercisesForLesson`, `splitBankExercises`, `MIN_PRACTICE_QUESTIONS = 10`). Use the bank's problems, hints and explanations as the source. Extend the bank (via `scripts/extract_vn_and_map.py` for new SGK material) rather than inventing unrelated questions.
- **Known bank defect:** many SGK bank items have a letter `answerKey` ("A"–"D") but no `options`, so the student sees no choices. Those cannot count as multiple-choice practice. For a maths lesson, turn the bank's problems into real choice questions with 4 options, `correctIndex`, `explanation`, `hint` and `wrongAnswerNote`, authored in the lesson's `practice.items` (see `w2-wed-powers-of-ten`). Check every answer by hand or with a script before committing. A wrong key is worse than no question.
- Practice items are graded multiple choice wherever possible (`options` + `correctIndex` + `explanation` + `wrongAnswerNote`). Use free-text items only when a choice question would give the answer away.
- Source material: Vietnam SGK Grade 6 (the repo has `Toán 6-tập 2-Song ngữ.pdf`) and the NZ "Start Up" / "Start Right" textbooks already in the bank. Only cite a textbook, page and exercise number that you verified in a real scan. Otherwise omit the citation (see `TextbookPractice`).
- Practice is the student's own work. Never include solutions in the prompt, and keep the `socratic_hint` guided, not a hidden answer. The tutor chat must never get the answers (see `SPECIFICATION.md` section 3).

### Maths lessons: at least 10 choice questions

Every maths lesson needs **at least 10 interactive multiple-choice practice questions** (4 options, one correct, with explanations). Order them: questions 1–3 foundation and terminology, 4–7 calculation or application, 8–10 real-world trade-off or misconception analysis. Fill from the bank first, then author the remainder, so the total reaches 10 or more. Add a vitest case: every maths lesson has `>= 10` auto-gradable multiple-choice items in practice (own items plus bank items that `splitBankExercises` pulls in).

## 7. Maths: one A4 printable question paper (Vietnam curriculum)

Every maths lesson also needs **one printable A4 question paper** based on the **Vietnam curriculum** (SGK Toán 6) for that lesson's topic.

- Exactly one page of A4 (210 × 297 mm), black and white friendly, using the existing print engine: `PrintableWorksheet.tsx` (`hidden print:block print:w-[210mm] print:min-h-[297mm]`), `WorksheetA4.tsx` for the on-screen preview, and the `@media print` rules in `src/app/globals.css`. All buttons and navigation are `print:hidden`.
- Layout follows a Vietnamese school paper (đề kiểm tra): header with school/app name, student name, date, topic and time allowed (15–20 minutes), a marks column on a **10-point scale**, then **Phần I: Trắc nghiệm** (4–6 short choice questions) and **Phần II: Tự luận** (3–5 written problems with dotted working lines, `graphBox` for geometry or graphs), and a parent grade and sign-off box at the bottom.
- Problems come from SGK Toán 6 exercises or the bank, matched to the lesson topic and ordered easy to hard. Math is KaTeX.
- Show the Vietnamese wording of each problem (`promptVi`) with the English wording beneath it. `PrintableWorksheet` and `WorksheetProblem` currently print one language, so extend them to print both when `promptVi` exists. If that is ambiguous for a lesson, keep Vietnamese first.
- Put the teacher answer and marking scheme in each problem's `answer` / `answerVi` field. `VietnamPaper` never prints them and the student view never shows them; the parent Curriculum Explorer can show them. (A separate teacher PDF as a `PrintableResource` with `audience: "teacher"` is also fine if you need one.)
- The paper has to fit one page. `lessonStandards.test.ts` caps its length as a rough guard, but you must also print it to PDF (for example with the Playwright MCP) and confirm it is exactly one page with nothing cut off. The print target is `<VietnamPaper mode="print">` (fixed 180 × 267 mm, overflow hidden, so anything too long is silently cut off).
- Data and rendering: put the paper in `practice.printableWorksheet` on a `kind: "textbook"` practice (type `Worksheet`, problems use `section: "mcq" | "written"`, `marks` adding up to `totalMarks` = 10, `options` for choice questions). `LessonSession` renders it with `src/components/VietnamPaper.tsx`. Its print button uses `<PrintWorksheetButton target="paper" />` so it prints alone and not together with the "More practice" sheet (`target="bank"`, see `globals.css`). `localizeLesson` leaves the paper bilingual on purpose.

## 8. Authoring format and where files go

- New lessons can be authored as one JSON file per language (`*.en.json`, `*.vi.json`), validated and merged by `src/lib/sourceLesson.ts` (format in `src/types/sourceLesson.ts`), or added directly to `src/data/`. English and literacy lessons have an `.en.json` only.
- Images go under `public/images/<lesson>/<en|vi>/`, simulators under `public/sims/` or `public/simulator/`, printable PDFs under `public/worksheets/<week>/<day>/`. Use descriptive filenames and real `alt` text.
- Lesson ids are unique and follow the existing pattern (`w5-fri-s2-...`). One lesson per week, day and session (`curriculum.test.ts` checks it).
- Every non-null video, media, simulator and practice URL must start with `https://`.
- Stay within the app's scope: NZ Curriculum Level 3–4 and Vietnam Grade 6, written for a Year 7 student (ages 11–13), encouraging tone.

## 9. Definition of done

A lesson is done only when:
- Video check is recorded for English and Vietnamese (or English only for English/literacy), each under 15 minutes, or honestly marked unverified with `url: null`.
- Maths and science lessons have a working simulator (or a stated reason there is none).
- The concept check is based on the video, with 3–5 items.
- Practice comes from the curriculum database. Maths has 10+ choice questions and a one-page A4 Vietnam-curriculum paper with a teacher answer key.
- The video + simulator unlock gate works, and the lesson opens correctly in both locales.
- `npm run typecheck`, `npm run lint` and `npm test` pass, and you opened the lesson in the running app (`npm run dev`) and checked the gate, the simulator, the quiz and the print preview.

In your final report, say what you could not verify (videos you could not confirm, simulators you could not load, translations you want a native speaker to review). Do not hide gaps.

## 10. Never

- Never invent URLs, view counts, durations, timestamps, textbook page numbers or exercise numbers.
- Never create a Vietnamese version of an English or literacy lesson.
- Never put answer keys, `teacherNote`, `expected` results or solutions in anything the student sees or the tutor chat receives.
- Never hard-delete student records (soft delete only, see `CONVENTIONS.md`).
- Never remove, skip or weaken tests or the unlock gate to make a lesson pass.
- Never reproduce copyrighted textbook pages or video transcripts verbatim. Write original questions in the style of the source.
- Never commit `.env*` files.
<!-- END:curriculum-rules -->

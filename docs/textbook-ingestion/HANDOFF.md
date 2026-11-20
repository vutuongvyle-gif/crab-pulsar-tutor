# Handoff — Toán 6 textbook ingestion (gap report + Integers pilot)

Audience: Claude Code and Codex working in this repo. Read `CLAUDE.md` / `AGENTS.md` first
(they hold the curriculum authoring rules, identical content). This file is the task brief.

## Goal
Use the bilingual textbooks "Toán 6 – Song ngữ" Tập 1 and Tập 2 to:
1. Produce a **section-by-section gap report** vs. the current maths curriculum (Weeks 1–10).
2. **Pilot one chapter (Integers, Tập 1 Ch II)** as new weeks after Week 10, built to the CLAUDE.md standard.

## Decisions already made by the owner (Serena) — do not re-ask
- Private family use only. Write **original** lessons/questions in the book's style and order. **Never copy book text, problems, or figures verbatim.**
- Level: follow the book at Grade 6 rigour, with NZ Level 4 context.
- Placement: **append as new weeks after Week 10**. Do not renumber or edit existing lessons/IDs (progress is keyed on IDs).
- Student: Steve (Year 7 NZ / Grade 6 VN dual curriculum).

## Source files (on the Mac)
- `/Users/vyle/Downloads/Toán 6-tập 1-Song ngữ.pdf`
- `/Users/vyle/Downloads/Toán 6-tập 2-Song ngữ.pdf` (a copy also sits in the repo root — **do not commit any book PDF**; add to `.gitignore`)
- Teacher's book already used for the practice bank: `/Users/vyle/Downloads/06-sgv-toan-6.pdf`
- Page offset (Tập 1): **PDF page = printed page + 2**. Check Tập 2 yourself.
- Known good test page: Tập 1 PDF p.70 (printed p.68). Reference image: `/Users/vyle/Downloads/toan6-ocr-work/t1-070.png`.

## Why OCR is needed (verified)
The PDFs' hidden text layer is **garbage** (broken Vietnamese diacritics/maths). Rendered page images are clean:
Vietnamese text, blue English translation, number lines, thermometer figures all legible. So: rasterize pages, OCR the images, never trust the PDF text layer.

## OCR plan (PaddleOCR is installed on the Mac; models cache in `~/.paddlex`)
1. Check what is installed (`pip list | grep -i paddle`, PaddleOCR version) and pick the best pipeline it offers for
   documents with maths (e.g. PP-StructureV3 / PaddleOCR-VL if available, else PaddleOCR with `lang="vi"`).
   Mac is Apple Silicon, CPU/MPS only — start with 3 pages, measure speed, then batch.
2. Rasterize with PyMuPDF or `pdftoppm` at ~200 dpi into a **work folder outside the repo**
   (`~/Downloads/toan6-ocr-work/`): `t1/p070.png` …
3. **Acceptance test before batching** on PDF p.70 of Tập 1: Vietnamese diacritics correct (ă â ê ô ơ ư đ + tones),
   negative numbers (−5, +3), number lines, and the English translation lines separated from the Vietnamese.
   Compare to `t1-070.png` by eye. If it fails, try the other pipeline/Marker (`pip install marker-pdf`) and report.
4. Output per page: `ocr/t1/p070.md` (text, in reading order) + `p070.json` (raw). Mark any low-confidence line `⚠`.
5. Where OCR is doubtful (maths symbols, figures), **look at the page image** and fix the note by hand. Image is ground truth.
6. Keep OCR output and images **out of git** (copyrighted, private). Commit only your own notes/report and the lessons you author.

## Textbook map (printed pages)
- **Tập 1** — Ch I Natural numbers §1–18 pp 4–61 (review 61). **Ch II Integers pp 66–98**: §1 Làm quen với số nguyên âm 66; §2 Tập hợp các số nguyên 69; §3 Thứ tự trong tập hợp số nguyên 71; §4 Cộng hai số nguyên cùng dấu 74; §5 Cộng hai số nguyên khác dấu 75; §6 Tính chất của phép cộng 77; §7 Phép trừ 81; §8 Quy tắc dấu ngoặc 83; §9 Quy tắc chuyển vế 85; §10 Nhân hai số nguyên khác dấu 88; §11 Nhân hai số nguyên cùng dấu 90; §12 Tính chất của phép nhân 93; §13 Bội và ước của số nguyên 96; Ôn tập chương II 98. Geometry Ch I line segments §1–10 pp 102–126.
- **Tập 2** — Fractions §1–17 pp 4–62 (review 62; end-of-year arithmetic review 65); Angles Ch II §1–9 pp 71–95 (review 95).

## Task A — Gap report → `docs/textbook-ingestion/gap-report.md`
For every book section (both volumes), one row: book § / title / pages · matching existing lesson id(s) or "none" ·
status (covered / partial / missing) · notes (what's missing, e.g. skills, vocabulary, example types).
Existing maths lessons (Weeks 1–10): w1 sets-natural-numbers, order-of-operations, review; w2 powers-of-ten, word-problems, review; w3 find-unknowns, word-problems, review; w4 multiples-factors, word-problems, review; w5 fill-digits, div-rule-application, review; w6 regular-hexagon, shape-properties, review; w7 parallelogram, quadrilateral-compare, review; w8 area-parallelogram-rhombus, area-trapezoid, review; w9 real-world, nz-practice, sgk-vietnam-practice-paper; Week 10 — read `src/data/curriculum.ts` for the actual ids. Verify against code, don't trust this list blindly.
End with a prioritised recommendation of which chapters to add next.

## Task B — Integers pilot (Weeks 11–13)
Planned map (adjust after reading the pages), Wed/Thu/Sun maths pattern like earlier weeks:
- Week 11: §1 negative numbers in context (temperature, floors, money), §2 the set ℤ, §3 ordering/number line + review
- Week 12: §4–5 adding integers, §6 properties, §7 subtraction, §8 brackets rule, §9 transposition rule + review
- Week 13: §10–11 multiplying integers, §12 properties, §13 multiples & divisors in ℤ + chapter review/paper
Dates: Week n Wednesday = 2026-10-07 + 7(n−1). Weeks run Mon–Sun, each lesson has a `date`.

Each lesson must meet `CLAUDE.md` definition of done, in particular:
- Video check EN + VI, 3–15 min, trusted channels; **never invent video IDs/durations** — `url: null`, `verified: false` if none found.
- Simulator (built-in HTML in `public/sims/`, bilingual `?lang=en|vi`, posts `sim-engaged`) with `requireSimulator: true`.
- Concept check 3–5 items based on the video; ≥10 four-option multiple-choice practice; VI text; hints; wrongAnswerNote.
- One A4 Vietnam-style paper per chapter-end lesson (`practice.printableWorksheet`, answers included, 10 marks, fits one page).
- Add lesson ids to `MIGRATED` in `src/data/lessonStandards.test.ts`; register in `LESSONS` and `WEEK_META`;
  update `src/data/curriculum.test.ts` (currently asserts 91 lessons / max week 10).
- Check every answer by computation (script it) — integer arithmetic errors are the main risk here.
- Beware: bank file `src/data/curriculum_exercises.ts` has items with letter `answerKey` but no `options`. Author real options.

## Verify
`npm run sync:agents` (only if CLAUDE.md changes), `npx tsc --noEmit`, `npx vitest run`, `npx eslint` on touched files.
macOS `node_modules` cannot run in the Cowork Linux VM — run tests on the Mac terminal.
Pre-existing lint errors (not yours): `LessonSession.tsx:188`, `parent/CurriculumExplorer.tsx`, `RobotCodeExplorer.tsx`.
Do not commit until the owner has reviewed; nothing from this work is committed yet.

## Known open items (outside this task)
- `simulatorEngaged` not yet mirrored to Supabase (`lesson_history.simulator_engaged`, `/api/notify`, `supabaseSync.ts`).
- Browser/print checks not done (gate UI, on-screen paper, one-page PDF).
- Vietnamese video for `w2-wed-powers-of-ten` (`f9OVigQwQeU`) runtime/views unverified.
- Old IXL video `vo8etPDJ4AE` still used by Week 2 Thu/Sun lessons.

## Working agreement
Plan first, state assumptions, keep changes minimal, report what was verified vs not. Stop and ask only for irreversible decisions.

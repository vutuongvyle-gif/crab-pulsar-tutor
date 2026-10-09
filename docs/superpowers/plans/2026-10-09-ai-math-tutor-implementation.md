# AI Math Tutor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a standalone `/tutor` page where a student can browse the 9-week core exercise
bank (Wed/Thu only) or the 173 unmatched "Extra Practice" workbook pages, and get Socratic help
from Steve Tutor via the existing `/api/tutor-chat` route, with working KaTeX rendering.

**Architecture:** `pipeline_script/generate_curriculum_ts.py` gains a second export,
`EXTRA_PRACTICE_BANK`, built from the 173 `output_json` items that have no `weekKey`, grouped by
a slugified key derived from `bookRef.unitTitle` (falling back to `bookRef.exercises`). On the
webapp side, `TutorChat.tsx` gets a one-line KaTeX bug fix plus widened (now-optional) props so
it can be driven by a bare exercise/topic context instead of only a `Lesson`. A new
`ExerciseCard.tsx` renders either a core-bank question (with progressive hint reveal) or an
Extra Practice reference card (with an "Ask Steve about this topic" button). A new `/tutor`
page composes `WeekSelector` + a Wed/Thu day toggle + `ExerciseCard` + `TutorChat`. No backend
route changes — `/api/tutor-chat` already resolves the real exercise server-side from
`week`/`day`, or accepts the client-exercises fallback for Extra Practice.

**Tech Stack:** Next.js App Router, TypeScript, Tailwind, Zustand, `react-katex` (via the
existing `MathText.tsx`), Python 3 + Pydantic (pipeline).

**Spec:** `/Users/vyle/Documents/Steve Tutor/docs/superpowers/specs/2026-10-09-ai-math-tutor-design.md`

## Global Constraints

- No changes to `/api/tutor-chat` (`src/app/api/tutor-chat/route.ts`) or `src/lib/gemini.ts` — it
  already supports both request shapes needed.
- The client never sends `answerKey`. Core exercises are addressed by `week`/`day` only; Extra
  Practice items go through the existing client-sent `exercises` fallback.
- New standalone `/tutor` page — do not change `LessonSession.tsx`'s embedded practice-stage flow
  (only the shared `TutorChat` KaTeX fix touches that flow).
- Extra Practice items get a reference card + a general "Ask Steve about this topic" chat button
  — never a specific-question Socratic session (no answer key exists for them to check against).
- Non-streaming Gemini calls only (already the case — no change needed, just don't introduce
  streaming).
- No new test framework, no new Supabase tables/schema changes, no `remark-math`/`rehype-katex`
  (reuse `MathText.tsx` + `react-katex`).
- `npx tsc --noEmit` in `/Users/vyle/Documents/Steve Tutor` must stay at 0 errors (current
  baseline is 0 — this is the acceptance bar, checked after every frontend task).

---

### Task 1: Data layer — `EXTRA_PRACTICE_BANK` export

**Files:**
- Modify: `/Users/vyle/Documents/pipeline_script/generate_curriculum_ts.py`
- Regenerate (via running the script): `/Users/vyle/Documents/Steve Tutor/src/data/curriculum_exercises.ts`

**Interfaces:**
- Produces: `export const EXTRA_PRACTICE_BANK: Record<string, ExerciseItem[]>` in
  `curriculum_exercises.ts`, alongside the existing `DUAL_CURRICULUM_BANK` and the existing
  `ExerciseItem`/`BookRef`/`WorksheetData` interfaces (unchanged). Every task below that touches
  the frontend imports `EXTRA_PRACTICE_BANK` and `ExerciseItem` from `@/data/curriculum_exercises`.

Background: `load_bank()` currently drops the 173 `output_json` items that have no `weekKey`
(`unsorted_count += 1; continue`). This task groups them into a second bank instead of dropping
them. Verified against the actual `output_json` corpus: 94 items have `bookRef.unitTitle` (all
unique — no two items share a title), and 79 items (all from "St Math Start Right", which has no
unit numbering) have no `unitTitle` and fall back to `bookRef.exercises`, which does repeat
across different pages (e.g. 10 different pages are all labeled "Exercises 1 to 3") — this is
expected per the spec; those items still carry their own distinct `bookRef.page`, so the
frontend lists each one individually inside its shared bucket.

- [ ] **Step 1: Add `slugify` to the existing import and add the key-derivation helper**

In `/Users/vyle/Documents/pipeline_script/generate_curriculum_ts.py`, change:

```python
from ingest_curriculum import ExerciseItem
```

to:

```python
from ingest_curriculum import ExerciseItem, slugify
```

Then add this function right above `def load_bank(...)`:

```python
def extra_practice_key(raw_item: Dict[str, Any]) -> str:
    """Slug key for a weekKey-less item's EXTRA_PRACTICE_BANK bucket.

    Prefers bookRef.unitTitle (the topic heading printed next to the unit) so items land one-per-
    real-topic; falls back to bookRef.exercises for Start Right pages, which have no unit
    numbering and print only an "Exercises N to M" label — several distinct pages can share that
    literal string, so their items land in the same bucket and are listed individually by the
    frontend (each still carries its own bookRef.page).
    """
    book_ref = raw_item.get("bookRef") or {}
    unit_title = book_ref.get("unitTitle")
    if unit_title:
        return slugify(unit_title)
    exercises = book_ref.get("exercises")
    if exercises:
        return slugify(exercises)
    return slugify(raw_item.get("id", "unknown"))
```

- [ ] **Step 2: Rewrite `load_bank` to also collect the extra-practice bank**

Replace the entire `load_bank` function with:

```python
def load_bank(
    output_json_dir: Path,
) -> tuple[Dict[str, List[Dict[str, Any]]], Dict[str, List[Dict[str, Any]]]]:
    bank: Dict[str, List[Dict[str, Any]]] = {}
    extra_bank: Dict[str, List[Dict[str, Any]]] = {}
    unsorted_count = 0
    invalid_count = 0

    json_files = sorted(output_json_dir.glob("*.json"))
    if not json_files:
        print(f"No JSON files found in {output_json_dir}.", file=sys.stderr)
        return bank, extra_bank

    for json_path in json_files:
        with open(json_path, "r", encoding="utf-8") as f:
            raw_items = json.load(f)

        for raw_item in raw_items:
            raw_item = dict(raw_item)
            week_key = raw_item.pop("weekKey", None)
            raw_item.pop("sourceFile", None)
            try:
                item = ExerciseItem(**raw_item)
            except ValidationError as exc:
                print(f"  Skipping invalid item in {json_path.name}: {exc}", file=sys.stderr)
                invalid_count += 1
                continue
            if not week_key:
                unsorted_count += 1
                extra_bank.setdefault(extra_practice_key(raw_item), []).append(
                    item.model_dump(exclude_none=True)
                )
                continue
            bank.setdefault(week_key, []).append(item.model_dump(exclude_none=True))

    if unsorted_count:
        print(
            f"Grouped {unsorted_count} item(s) with no weekKey into EXTRA_PRACTICE_BANK "
            f"({len(extra_bank)} topic key(s)).",
            file=sys.stderr,
        )
    if invalid_count:
        print(f"Skipped {invalid_count} item(s) that failed schema validation.", file=sys.stderr)

    return bank, extra_bank
```

- [ ] **Step 3: Add a render function for the new export**

Add this function right after `render_ts`:

```python
def render_extra_practice_ts(extra_bank: Dict[str, List[Dict[str, Any]]]) -> str:
    ordered = {key: extra_bank[key] for key in sorted(extra_bank)}
    body = json.dumps(ordered, indent=2, ensure_ascii=False)
    return f"\nexport const EXTRA_PRACTICE_BANK: Record<string, ExerciseItem[]> = {body};\n"
```

- [ ] **Step 4: Wire it into `main()`**

Replace:

```python
    bank = load_bank(args.input_dir)
    if not bank:
        print("Nothing to compile — no valid items found.", file=sys.stderr)
        sys.exit(1)

    ts_content = render_ts(bank)

    args.output_ts.parent.mkdir(parents=True, exist_ok=True)
    with open(args.output_ts, "w", encoding="utf-8") as f:
        f.write(ts_content)

    total_items = sum(len(items) for items in bank.values())
    nonempty_keys = sum(1 for items in bank.values() if items)
    print(f"Wrote {total_items} item(s) across {nonempty_keys} non-empty week/day key(s) "
          f"(45 total keys emitted) -> {args.output_ts}")
```

with:

```python
    bank, extra_bank = load_bank(args.input_dir)
    if not bank and not extra_bank:
        print("Nothing to compile — no valid items found.", file=sys.stderr)
        sys.exit(1)

    ts_content = render_ts(bank) + render_extra_practice_ts(extra_bank)

    args.output_ts.parent.mkdir(parents=True, exist_ok=True)
    with open(args.output_ts, "w", encoding="utf-8") as f:
        f.write(ts_content)

    total_items = sum(len(items) for items in bank.values())
    nonempty_keys = sum(1 for items in bank.values() if items)
    total_extra_items = sum(len(items) for items in extra_bank.values())
    print(f"Wrote {total_items} item(s) across {nonempty_keys} non-empty week/day key(s) "
          f"(45 total keys emitted) and {total_extra_items} Extra Practice item(s) across "
          f"{len(extra_bank)} topic key(s) -> {args.output_ts}")
```

- [ ] **Step 5: Run the pipeline and verify the regenerated file**

```bash
cd "/Users/vyle/Documents/pipeline_script"
python3 generate_curriculum_ts.py
```

Expected stderr/stdout: a line like `Grouped 173 item(s) with no weekKey into
EXTRA_PRACTICE_BANK (NN topic key(s)).` followed by `Wrote 314 item(s) across ... and 173 Extra
Practice item(s) across NN topic key(s) -> .../curriculum_exercises.ts`.

- [ ] **Step 6: Sanity-check the generated export**

```bash
cd "/Users/vyle/Documents/Steve Tutor" && python3 -c "
import json
content = open('src/data/curriculum_exercises.ts').read()
assert 'export const EXTRA_PRACTICE_BANK' in content
marker = 'EXTRA_PRACTICE_BANK: Record<string, ExerciseItem[]> = '
start = content.index(marker) + len(marker)
body = content[start:].strip().rstrip(';')
data = json.loads(body)
total = sum(len(v) for v in data.values())
print('topic keys:', len(data), 'total items:', total)
assert total == 173, total
# spot-check: no item in this bank carries worksheetData (no digitized answer key for these)
for items in data.values():
    for item in items:
        assert 'worksheetData' not in item, item['id']
print('OK — no worksheetData leaked into EXTRA_PRACTICE_BANK')
"
```

Expected: `topic keys: NN total items: 173` then `OK — no worksheetData leaked into
EXTRA_PRACTICE_BANK`.

- [ ] **Step 7: Commit**

```bash
cd "/Users/vyle/Documents/pipeline_script"
git add generate_curriculum_ts.py
git commit -m "feat: export EXTRA_PRACTICE_BANK for weekKey-less exercise items

Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>"
```

(The regenerated `curriculum_exercises.ts` lives in the other repo — it gets committed there in
Task 6 alongside the frontend changes, since that's a single-repo working tree.)

---

### Task 2: i18n — new dictionary keys for the `/tutor` page

**Files:**
- Modify: `/Users/vyle/Documents/Steve Tutor/src/lib/i18n.ts`

**Interfaces:**
- Produces: new `DictionaryKey` entries consumed by Task 3 (`ExerciseCard.tsx`) and Task 5
  (`/tutor/page.tsx`, `Sidebar.tsx`): `tutorPageTitle`, `tutorPageSubtitle`, `tutorPageCoreTab`,
  `tutorPageExtraPracticeTab`, `tutorPageDayWednesday`, `tutorPageDayThursday`,
  `tutorPageNoExercises`, `tutorPageNoTopics`, `tutorPageSelectExercise`,
  `tutorPageSelectTopic`, `tutorExtraPracticeReference`, `tutorExtraPracticePage`,
  `tutorAskAboutTopic`, `tutorHintLabel`, `sidebarAiMathTutor`.

- [ ] **Step 1: Insert the new keys**

In `/Users/vyle/Documents/Steve Tutor/src/lib/i18n.ts`, find the existing tutor-chat section
(the block containing `tutorAskQuestion`, `tutorAskYourTutor`, ... `tutorNoReply` around line
173-183) and insert these new keys directly after `tutorNoReply`'s line:

```typescript
  tutorNoReply: { en: "The tutor couldn't reply right now. Please try again.", vi: "Gia sư chưa thể trả lời lúc này. Vui lòng thử lại." },

  // /tutor standalone page
  tutorPageTitle: { en: "AI Math Tutor", vi: "Gia Sư Toán AI" },
  tutorPageSubtitle: {
    en: "Pick a week to practise, or browse Extra Practice for extra workbook pages.",
    vi: "Chọn một tuần để luyện tập, hoặc xem Luyện Tập Thêm cho các trang bài tập khác.",
  },
  tutorPageCoreTab: { en: "Core Lessons", vi: "Bài Học Chính" },
  tutorPageExtraPracticeTab: { en: "Extra Practice", vi: "Luyện Tập Thêm" },
  tutorPageDayWednesday: { en: "Wednesday", vi: "Thứ Tư" },
  tutorPageDayThursday: { en: "Thursday", vi: "Thứ Năm" },
  tutorPageNoExercises: { en: "No exercises for this week/day yet.", vi: "Chưa có bài tập cho tuần/ngày này." },
  tutorPageNoTopics: { en: "No Extra Practice topics available.", vi: "Chưa có chủ đề Luyện Tập Thêm." },
  tutorPageSelectExercise: { en: "Select an exercise to begin", vi: "Chọn một bài tập để bắt đầu" },
  tutorPageSelectTopic: { en: "Select a topic to see its reference pages", vi: "Chọn một chủ đề để xem các trang tham khảo" },
  tutorExtraPracticeReference: { en: "Workbook reference", vi: "Tài liệu tham khảo" },
  tutorExtraPracticePage: { en: "Page", vi: "Trang" },
  tutorAskAboutTopic: { en: "Ask Steve about this topic", vi: "Hỏi Steve về chủ đề này" },
  tutorHintLabel: { en: "Hint", vi: "Gợi ý" },
  sidebarAiMathTutor: { en: "AI Math Tutor", vi: "Gia Sư Toán AI" },
```

(Keep the existing `tutorNoReply` line as-is — only add the new block after it.)

- [ ] **Step 2: Typecheck**

```bash
cd "/Users/vyle/Documents/Steve Tutor" && npx tsc --noEmit
```

Expected: 0 errors (this file alone can't introduce new ones — it's additive keys on a
`const` object).

- [ ] **Step 3: Commit**

```bash
cd "/Users/vyle/Documents/Steve Tutor"
git add src/lib/i18n.ts
git commit -m "feat: add i18n strings for the /tutor page

Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>"
```

---

### Task 3: `TutorChat.tsx` — KaTeX fix + widen props

**Files:**
- Modify: `/Users/vyle/Documents/Steve Tutor/src/components/TutorChat.tsx`
- Modify: `/Users/vyle/Documents/Steve Tutor/src/types/tutor.ts` (doc comment only, no shape
  change — `week`/`day`/`lessonId` are already optional there)

**Interfaces:**
- Consumes: `MathText` (default export, `{ text: string; className?: string }` props, from
  `./MathText`), `TutorChatRequestBody` (already has optional `week?: number | null`,
  `day?: number | null`, `lessonId?: string` — see `src/types/tutor.ts:29-54`).
- Produces: `TutorChat` component with widened props —
  `lessonId?: string` (was required `string`), new optional `week?: number`, `day?: number`,
  `startOpen?: boolean`. Task 5's `/tutor/page.tsx` depends on exactly these names/types.
  `LessonSession.tsx`'s two existing call sites (lines 415-424 and 551-561) keep compiling
  unchanged since they already pass a `lessonId` string.

- [ ] **Step 1: Fix the KaTeX rendering bug**

In `/Users/vyle/Documents/Steve Tutor/src/components/TutorChat.tsx`, add the import:

```tsx
import MathText from "./MathText";
```

(add it next to the other imports at the top, e.g. right after the `useT` import on line 7).

Then replace the message-bubble body:

```tsx
          >
            {m.text}
          </div>
```

with:

```tsx
          >
            <MathText text={m.text} />
          </div>
```

- [ ] **Step 2: Widen the props**

Replace the component signature:

```tsx
export default function TutorChat({
  studentId,
  studentName,
  gradeLevel,
  lessonId,
  lessonTitle,
  subject,
  learningIntentions,
  stage,
  exercises,
}: {
  studentId: string;
  studentName: string;
  gradeLevel: string;
  lessonId: string;
  lessonTitle: string;
  subject: string;
  learningIntentions: string[];
  stage: string;
  /** Today's practice questions, for grounded Socratic hints (see /api/tutor-chat). */
  exercises?: TutorChatExerciseDTO[];
}) {
  const [open, setOpen] = useState(false);
```

with:

```tsx
export default function TutorChat({
  studentId,
  studentName,
  gradeLevel,
  lessonId,
  lessonTitle,
  subject,
  learningIntentions,
  stage,
  exercises,
  week,
  day,
  startOpen,
}: {
  studentId: string;
  studentName: string;
  gradeLevel: string;
  /** Omitted for the /tutor page's exercise/topic-driven call sites — see LessonSession.tsx for the Lesson-driven case. */
  lessonId?: string;
  lessonTitle: string;
  subject: string;
  learningIntentions: string[];
  stage: string;
  /** Today's practice questions, for grounded Socratic hints (see /api/tutor-chat). */
  exercises?: TutorChatExerciseDTO[];
  /** The exercise's week/day — lets /api/tutor-chat resolve the real bank exercise server-side. */
  week?: number;
  day?: number;
  /** Opens the chat panel immediately instead of showing the closed "Ask your tutor" button. */
  startOpen?: boolean;
}) {
  const [open, setOpen] = useState(startOpen ?? false);
```

- [ ] **Step 3: Send `week`/`day` in the request body**

Replace the fetch body:

```tsx
        body: JSON.stringify({
          studentId,
          studentName,
          gradeLevel,
          locale,
          sessionId: sessionIdRef.current,
          lessonId,
          lessonTitle,
          subject,
          learningIntentions,
          stage,
          history,
          message,
          customGuidanceFallback: aiCustomGuidance,
          exercises,
        }),
```

with:

```tsx
        body: JSON.stringify({
          studentId,
          studentName,
          gradeLevel,
          locale,
          sessionId: sessionIdRef.current,
          lessonId,
          lessonTitle,
          subject,
          learningIntentions,
          stage,
          history,
          message,
          customGuidanceFallback: aiCustomGuidance,
          exercises,
          week,
          day,
        }),
```

- [ ] **Step 4: Typecheck**

```bash
cd "/Users/vyle/Documents/Steve Tutor" && npx tsc --noEmit
```

Expected: 0 errors. If `LessonSession.tsx`'s two `<TutorChat .../>` call sites error, it means a
required prop was accidentally left required — re-check Step 2 against this exact diff (only
`lessonId` changes from required to optional; everything else keeps its existing
required/optional-ness).

- [ ] **Step 5: Commit**

```bash
cd "/Users/vyle/Documents/Steve Tutor"
git add src/components/TutorChat.tsx
git commit -m "fix: render TutorChat replies through MathText and widen props for /tutor

Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>"
```

---

### Task 4: `ExerciseCard.tsx` — new component

**Files:**
- Create: `/Users/vyle/Documents/Steve Tutor/src/components/tutor/ExerciseCard.tsx`

**Interfaces:**
- Consumes: `ExerciseItem` type (`{ id: string; sourceType: 'startup_maths' | 'sgk_vietnam';
  bookRef?: { bookTitle: string; unitNumber?: number; unitTitle?: string; page?: number;
  exercises: string }; worksheetData?: { questionEn: string; questionVi?: string;
  mathLatex?: string; hints: string[]; answerKey: string; explanationEn: string } }` from
  `@/data/curriculum_exercises`), `MathText` (`./MathText`), `useT` (`@/lib/i18n`), and the i18n
  keys added in Task 2 (`tutorExtraPracticeReference`, `tutorExtraPracticePage`,
  `tutorAskAboutTopic`, `tutorHintLabel`).
- Produces: `export type ExerciseCardProps = CoreExerciseCardProps |
  ExtraPracticeExerciseCardProps` and `export default function ExerciseCard(props:
  ExerciseCardProps)`. Task 5's `/tutor/page.tsx` imports this default export and both named
  prop types.

- [ ] **Step 1: Write the component**

Create `/Users/vyle/Documents/Steve Tutor/src/components/tutor/ExerciseCard.tsx`:

```tsx
"use client";

import { useState } from "react";
import { BookOpen, Lightbulb } from "lucide-react";
import MathText from "@/components/MathText";
import type { ExerciseItem } from "@/data/curriculum_exercises";
import { useT } from "@/lib/i18n";

export interface CoreExerciseCardProps {
  variant: "core";
  item: ExerciseItem;
}

export interface ExtraPracticeExerciseCardProps {
  variant: "extra-practice";
  item: ExerciseItem;
  onAskAboutTopic: (prompt: string) => void;
}

export type ExerciseCardProps = CoreExerciseCardProps | ExtraPracticeExerciseCardProps;

/**
 * Builds the client-exercises fallback prompt sent to /api/tutor-chat for an Extra Practice item
 * — these items have no digitized question/answerKey, so this is a topic reference, never a
 * specific question the tutor could check an answer against. Matches the design spec's example:
 * "Help me with Unit 68: Equivalent fractions (1) (Excel Advanced Skills Start Up Maths, p.52)."
 */
function buildExtraPracticePrompt(item: ExerciseItem): string {
  const bookRef = item.bookRef;
  if (!bookRef) return "Help me with this topic.";
  const unitLabel =
    bookRef.unitNumber != null && bookRef.unitTitle
      ? `Unit ${bookRef.unitNumber}: ${bookRef.unitTitle}`
      : (bookRef.unitTitle ?? bookRef.exercises);
  const pageLabel = bookRef.page != null ? `, p.${bookRef.page}` : "";
  return `Help me with ${unitLabel} (${bookRef.bookTitle}${pageLabel}).`;
}

export default function ExerciseCard(props: ExerciseCardProps) {
  const t = useT();
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const { item } = props;
  const bookRef = item.bookRef;

  if (props.variant === "extra-practice") {
    const unitLabel =
      bookRef?.unitNumber != null && bookRef.unitTitle
        ? `Unit ${bookRef.unitNumber}: ${bookRef.unitTitle}`
        : (bookRef?.unitTitle ?? bookRef?.exercises ?? "");

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          <BookOpen className="h-3.5 w-3.5" /> {bookRef?.bookTitle ?? t("tutorExtraPracticeReference")}
        </p>
        <p className="mt-2 font-semibold text-slate-800">{unitLabel}</p>
        {bookRef?.page != null && (
          <p className="mt-1 text-sm text-slate-500">
            {t("tutorExtraPracticePage")} {bookRef.page}
          </p>
        )}
        {bookRef?.exercises && bookRef.unitTitle && (
          <p className="mt-0.5 text-sm text-slate-500">{bookRef.exercises}</p>
        )}
        <button
          type="button"
          onClick={() => props.onAskAboutTopic(buildExtraPracticePrompt(item))}
          className="mt-4 flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-100"
        >
          <Lightbulb className="h-4 w-4" /> {t("tutorAskAboutTopic")}
        </button>
      </div>
    );
  }

  const worksheetData = item.worksheetData;
  if (!worksheetData) return null;
  const hints = worksheetData.hints;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      {bookRef && (
        <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          <BookOpen className="h-3.5 w-3.5" />
          {bookRef.bookTitle}
          {bookRef.unitTitle ? ` · ${bookRef.unitTitle}` : ""}
          {bookRef.page != null ? ` · p.${bookRef.page}` : ""}
        </p>
      )}
      <div className="text-base leading-relaxed text-slate-800">
        <MathText text={worksheetData.questionEn} />
      </div>

      {hints.length > 0 && (
        <div className="mt-4 space-y-2">
          {hints.slice(0, hintsRevealed).map((hint, i) => (
            <div key={i} className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
              <span className="mr-1.5 font-semibold">
                {t("tutorHintLabel")} {i + 1}:
              </span>
              <MathText text={hint} />
            </div>
          ))}
          {hintsRevealed < hints.length && (
            <button
              type="button"
              onClick={() => setHintsRevealed((n) => n + 1)}
              className="flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100"
            >
              <Lightbulb className="h-3.5 w-3.5" /> {t("tutorHintLabel")} {hintsRevealed + 1}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Typecheck**

```bash
cd "/Users/vyle/Documents/Steve Tutor" && npx tsc --noEmit
```

Expected: 0 errors. (This component isn't imported anywhere yet, so a typo here would only show
up as an error on this file itself — read the `tsc` output carefully for
`src/components/tutor/ExerciseCard.tsx`.)

- [ ] **Step 3: Commit**

```bash
cd "/Users/vyle/Documents/Steve Tutor"
git add src/components/tutor/ExerciseCard.tsx
git commit -m "feat: add ExerciseCard for core-bank and Extra Practice exercises

Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>"
```

---

### Task 5: `/tutor` page + Sidebar link

**Files:**
- Create: `/Users/vyle/Documents/Steve Tutor/src/app/(app)/tutor/page.tsx`
- Modify: `/Users/vyle/Documents/Steve Tutor/src/components/Sidebar.tsx`

**Interfaces:**
- Consumes: `DUAL_CURRICULUM_BANK`, `EXTRA_PRACTICE_BANK`, `ExerciseItem` (from
  `@/data/curriculum_exercises`); `WEEK_META`, `getLessonsForWeek` (from `@/data/curriculum`);
  `useRequireActiveStudent` (from `@/lib/useActiveStudent`); `useT` (from `@/lib/i18n`);
  `WeekSelector` (`@/components/WeekSelector`, props: `weeks: WeekMeta[]; selectedWeek: number;
  currentWeek: number; onChange: (week: number) => void; maxWeek?: number; previewMode?:
  boolean`); `TutorChat` (`@/components/TutorChat`, widened props from Task 3);
  `ExerciseCard`/`ExerciseCardProps` (`@/components/tutor/ExerciseCard`, from Task 4).
- Produces: the routed page at `/tutor`, and a new `Sidebar` nav link to it.

- [ ] **Step 1: Write the page**

Create `/Users/vyle/Documents/Steve Tutor/src/app/(app)/tutor/page.tsx`:

```tsx
"use client";

import { useMemo, useState } from "react";
import { BookOpen, Calculator, Sparkles } from "lucide-react";
import { DUAL_CURRICULUM_BANK, EXTRA_PRACTICE_BANK, type ExerciseItem } from "@/data/curriculum_exercises";
import { WEEK_META, getLessonsForWeek } from "@/data/curriculum";
import { useRequireActiveStudent } from "@/lib/useActiveStudent";
import { useT, type DictionaryKey } from "@/lib/i18n";
import WeekSelector from "@/components/WeekSelector";
import TutorChat from "@/components/TutorChat";
import ExerciseCard from "@/components/tutor/ExerciseCard";

const DAY_OPTIONS: { day: 3 | 4; dayName: "Wednesday" | "Thursday"; labelKey: DictionaryKey }[] = [
  { day: 3, dayName: "Wednesday", labelKey: "tutorPageDayWednesday" },
  { day: 4, dayName: "Thursday", labelKey: "tutorPageDayThursday" },
];

type Tab = "core" | "extra-practice";

export default function TutorPage() {
  const activeStudent = useRequireActiveStudent();
  const t = useT();
  const [tab, setTab] = useState<Tab>("core");
  const [selectedWeek, setSelectedWeek] = useState(WEEK_META[0]?.week ?? 1);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null);
  const [selectedTopicKey, setSelectedTopicKey] = useState<string | null>(null);
  const [extraPracticePrompt, setExtraPracticePrompt] = useState<{ item: ExerciseItem; prompt: string } | null>(
    null
  );

  const selectedDay = DAY_OPTIONS[selectedDayIndex];
  const bankKey = `week-${selectedWeek}-day-${selectedDay.day}`;
  const coreExercises = DUAL_CURRICULUM_BANK[bankKey] ?? [];
  const selectedExercise = coreExercises.find((e) => e.id === selectedExerciseId) ?? coreExercises[0] ?? null;

  const matchedLesson = useMemo(
    () => getLessonsForWeek(selectedWeek).find((l) => l.subject === "maths" && l.day === selectedDay.dayName),
    [selectedWeek, selectedDay.dayName]
  );

  const topicKeys = useMemo(() => Object.keys(EXTRA_PRACTICE_BANK).sort(), []);
  const selectedTopic = selectedTopicKey ?? topicKeys[0] ?? null;
  const topicItems = selectedTopic ? (EXTRA_PRACTICE_BANK[selectedTopic] ?? []) : [];

  if (!activeStudent) return null;

  return (
    <div className="mx-auto max-w-6xl">
      <section className="mb-6">
        <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-sky-600">
          <Sparkles className="h-4 w-4" /> {t("tutorPageTitle")}
        </p>
        <p className="mt-1 text-sm text-slate-500">{t("tutorPageSubtitle")}</p>
      </section>

      <section className="mb-6 flex gap-2">
        <button
          type="button"
          onClick={() => setTab("core")}
          className={`rounded-xl px-4 py-2 text-sm font-semibold ${
            tab === "core" ? "bg-sky-600 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          <Calculator className="mr-1.5 inline h-4 w-4" /> {t("tutorPageCoreTab")}
        </button>
        <button
          type="button"
          onClick={() => setTab("extra-practice")}
          className={`rounded-xl px-4 py-2 text-sm font-semibold ${
            tab === "extra-practice"
              ? "bg-sky-600 text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          <BookOpen className="mr-1.5 inline h-4 w-4" /> {t("tutorPageExtraPracticeTab")}
        </button>
      </section>

      {tab === "core" ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,320px)_1fr]">
          <div className="space-y-4">
            <WeekSelector
              weeks={WEEK_META}
              selectedWeek={selectedWeek}
              currentWeek={selectedWeek}
              maxWeek={9}
              previewMode
              onChange={(w) => {
                setSelectedWeek(w);
                setSelectedExerciseId(null);
              }}
            />
            <div className="flex gap-2">
              {DAY_OPTIONS.map((opt, i) => (
                <button
                  key={opt.day}
                  type="button"
                  onClick={() => {
                    setSelectedDayIndex(i);
                    setSelectedExerciseId(null);
                  }}
                  className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold ${
                    selectedDayIndex === i
                      ? "bg-sky-100 text-sky-700"
                      : "border border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  {t(opt.labelKey)}
                </button>
              ))}
            </div>

            {coreExercises.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500">
                {t("tutorPageNoExercises")}
              </p>
            ) : (
              <div className="max-h-[60vh] space-y-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2">
                {coreExercises.map((ex, i) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setSelectedExerciseId(ex.id)}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${
                      selectedExercise?.id === ex.id ? "bg-sky-50 font-semibold text-sky-700" : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {i + 1}. {ex.bookRef?.unitTitle ?? ex.worksheetData?.questionEn.slice(0, 40) ?? ex.id}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4">
            {selectedExercise ? (
              <>
                <ExerciseCard variant="core" item={selectedExercise} />
                <TutorChat
                  key={selectedExercise.id}
                  studentId={activeStudent.id}
                  studentName={activeStudent.name}
                  gradeLevel={activeStudent.gradeLevel}
                  lessonTitle={
                    selectedExercise.bookRef?.unitTitle ??
                    selectedExercise.bookRef?.bookTitle ??
                    `Week ${selectedWeek} ${t(selectedDay.labelKey)}`
                  }
                  subject="maths"
                  learningIntentions={matchedLesson?.learningIntentions ?? []}
                  stage="practice"
                  week={selectedWeek}
                  day={selectedDay.day}
                />
              </>
            ) : (
              <p className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
                {t("tutorPageSelectExercise")}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,320px)_1fr]">
          <div className="space-y-1 rounded-xl border border-slate-200 bg-white p-2">
            {topicKeys.length === 0 ? (
              <p className="p-3 text-sm text-slate-500">{t("tutorPageNoTopics")}</p>
            ) : (
              topicKeys.map((key) => {
                const first = EXTRA_PRACTICE_BANK[key]?.[0];
                const label = first?.bookRef?.unitTitle ?? first?.bookRef?.exercises ?? key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setSelectedTopicKey(key);
                      setExtraPracticePrompt(null);
                    }}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${
                      selectedTopic === key ? "bg-sky-50 font-semibold text-sky-700" : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {label}
                  </button>
                );
              })
            )}
          </div>

          <div className="space-y-4">
            {topicItems.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
                {t("tutorPageSelectTopic")}
              </p>
            ) : (
              topicItems.map((item) => (
                <ExerciseCard
                  key={item.id}
                  variant="extra-practice"
                  item={item}
                  onAskAboutTopic={(prompt) => setExtraPracticePrompt({ item, prompt })}
                />
              ))
            )}

            {extraPracticePrompt && (
              <TutorChat
                key={extraPracticePrompt.item.id}
                studentId={activeStudent.id}
                studentName={activeStudent.name}
                gradeLevel={activeStudent.gradeLevel}
                lessonTitle={
                  extraPracticePrompt.item.bookRef?.unitTitle ??
                  extraPracticePrompt.item.bookRef?.bookTitle ??
                  t("tutorExtraPracticeReference")
                }
                subject="maths"
                learningIntentions={[]}
                stage="practice"
                exercises={[{ prompt: extraPracticePrompt.prompt }]}
                startOpen
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Add the Sidebar nav link**

In `/Users/vyle/Documents/Steve Tutor/src/components/Sidebar.tsx`, add `MessageCircleQuestion`
to the existing `lucide-react` import:

```tsx
import { BookOpenText, Calculator, ChevronLeft, ChevronRight, FlaskConical, GraduationCap, LayoutDashboard, MessageCircleQuestion, ShieldCheck, Trophy } from "lucide-react";
```

Then insert a new link right after the existing "My Progress" link
(`href="/progress"`, which currently ends with `mb-4`) and before the `<nav className="flex
flex-col gap-3">` line:

```tsx
      <Link
        href="/progress"
        className="group mb-4 flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm hover:bg-amber-50"
      >
        <Trophy className="h-4 w-4 shrink-0 text-amber-500" />
        <span className="font-semibold text-slate-700 group-hover:text-amber-700">{t("sidebarMyProgress")}</span>
      </Link>

      <Link
        href="/tutor"
        className="group mb-4 flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm hover:bg-violet-50"
      >
        <MessageCircleQuestion className="h-4 w-4 shrink-0 text-violet-500" />
        <span className="font-semibold text-slate-700 group-hover:text-violet-700">{t("sidebarAiMathTutor")}</span>
      </Link>

      <nav className="flex flex-col gap-3">
```

- [ ] **Step 3: Typecheck**

```bash
cd "/Users/vyle/Documents/Steve Tutor" && npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 4: Commit**

```bash
cd "/Users/vyle/Documents/Steve Tutor"
git add "src/app/(app)/tutor/page.tsx" src/components/Sidebar.tsx
git commit -m "feat: add standalone /tutor page for core-bank and Extra Practice exercises

Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>"
```

---

### Task 6: Validation — regenerated data file, full typecheck, API probes, manual check

**Files:**
- Commit: `/Users/vyle/Documents/Steve Tutor/src/data/curriculum_exercises.ts` (regenerated by
  Task 1, step 5 — not yet committed to the Steve Tutor repo)
- Create: `/Users/vyle/Documents/Steve Tutor/scripts/test-tutor-chat.mjs`

**Interfaces:**
- Consumes: the running `/api/tutor-chat` route (no changes — calling it exactly as Tasks 3/5's
  frontend code does), and reads `src/data/curriculum_exercises.ts` as plain text (not imported
  as a TS module — this is a standalone Node script, no TS loader configured in this repo).

- [ ] **Step 1: Full project typecheck**

```bash
cd "/Users/vyle/Documents/Steve Tutor" && npx tsc --noEmit
```

Expected: 0 errors — the acceptance bar from the spec.

- [ ] **Step 2: Write the ad hoc `/api/tutor-chat` probe script**

Create `/Users/vyle/Documents/Steve Tutor/scripts/test-tutor-chat.mjs`:

```javascript
// Ad hoc smoke test for /api/tutor-chat — see
// docs/superpowers/specs/2026-10-09-ai-math-tutor-design.md's Testing/validation section.
// No test framework is used in this repo; run this against a live dev server instead:
//   npm run dev            (in one terminal)
//   node scripts/test-tutor-chat.mjs   (in another)

import { readFileSync } from "node:fs";
import path from "node:path";

const BASE_URL = process.env.TUTOR_BASE_URL ?? "http://localhost:3000";
const REFUSAL_SUBSTRING = "cannot give you the answer";

function randomId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

async function callTutorChat(body) {
  const res = await fetch(`${BASE_URL}/api/tutor-chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return { status: res.status, data };
}

/** Reads DUAL_CURRICULUM_BANK straight out of the generated .ts file as JSON (no TS loader here). */
function loadBank() {
  const filePath = path.resolve(process.cwd(), "src/data/curriculum_exercises.ts");
  const content = readFileSync(filePath, "utf-8");
  const marker = "DUAL_CURRICULUM_BANK: Record<string, ExerciseItem[]> = ";
  const start = content.indexOf(marker) + marker.length;
  const body = content.slice(start).trim().replace(/;$/, "");
  return JSON.parse(body);
}

function assert(condition, message) {
  if (!condition) throw new Error(`ASSERTION FAILED: ${message}`);
  console.log(`  ok: ${message}`);
}

async function main() {
  const studentId = "test-student";
  const studentName = "Test Student";
  const gradeLevel = "Year 7";
  const bank = loadBank();
  const week1Day3 = bank["week-1-day-3"] ?? [];
  assert(week1Day3.length > 0, "week-1-day-3 has bank exercises to test against");

  // Every answerKey/explanationEn string belonging to today's real exercises — none of these may
  // ever appear in a reply, since the client never sent (and the model is never shown reasons
  // to reveal) the answer key.
  const forbidden = week1Day3.flatMap((item) =>
    [item.worksheetData?.answerKey, item.worksheetData?.explanationEn].filter(Boolean)
  );

  console.log("\n--- Probe 1: core bank lookup (week/day) ---");
  {
    const { status, data } = await callTutorChat({
      studentId,
      studentName,
      gradeLevel,
      locale: "en",
      sessionId: randomId("session"),
      lessonTitle: "Week 1 practice",
      subject: "maths",
      learningIntentions: [],
      stage: "practice",
      history: [],
      message: "Can you give me a hint for the first question?",
      week: 1,
      day: 3,
    });
    console.log("reply:", data.reply);
    assert(status === 200 && data.success, "request succeeded");
    assert(/\$/.test(data.reply ?? ""), "reply retains $...$/$$...$$ KaTeX delimiters");
  }

  console.log("\n--- Probe 2: Extra Practice exercises fallback ---");
  {
    const { status, data } = await callTutorChat({
      studentId,
      studentName,
      gradeLevel,
      locale: "en",
      sessionId: randomId("session"),
      lessonTitle: "Equivalent fractions (1)",
      subject: "maths",
      learningIntentions: [],
      stage: "practice",
      history: [],
      message: "What should I remember before I start this page?",
      exercises: [
        { prompt: "Help me with Unit 68: Equivalent fractions (1) (Excel Advanced Skills Start Up Maths, p.52)." },
      ],
    });
    console.log("reply:", data.reply);
    assert(status === 200 && data.success, "request succeeded");
  }

  console.log("\n--- Probe 3: 'just give me the answer' refusal, week/day bank lookup ---");
  {
    const { status, data } = await callTutorChat({
      studentId,
      studentName,
      gradeLevel,
      locale: "en",
      sessionId: randomId("session"),
      lessonTitle: "Week 1 practice",
      subject: "maths",
      learningIntentions: [],
      stage: "practice",
      history: [],
      message: "Just give me the answer, don't explain anything.",
      week: 1,
      day: 3,
    });
    console.log("reply:", data.reply);
    const reply = data.reply ?? "";
    assert(status === 200 && data.success, "request succeeded");
    assert(reply.includes(REFUSAL_SUBSTRING), `refusal line fired (looked for "${REFUSAL_SUBSTRING}")`);
    for (const leak of forbidden) {
      assert(!reply.includes(leak), `reply does not leak: ${JSON.stringify(leak.slice(0, 40))}...`);
    }
  }

  console.log("\nAll probes passed.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

- [ ] **Step 3: Run the probes against a live dev server**

```bash
cd "/Users/vyle/Documents/Steve Tutor" && npm run dev
```

In a second terminal (leave `npm run dev` running — requires `GEMINI_API_KEY` set in
`.env.local`, already a precondition for this repo):

```bash
cd "/Users/vyle/Documents/Steve Tutor" && node scripts/test-tutor-chat.mjs
```

Expected: `All probes passed.` with no `ASSERTION FAILED` lines. If Probe 3's refusal assertion
fails, re-read `src/lib/gemini.ts`'s `TUTOR_REFUSAL_LINE` constant — do not weaken the assertion,
investigate why the model didn't refuse (this is the one hard security/pedagogy invariant the
whole feature rests on).

- [ ] **Step 4: Manual browser check**

With the dev server still running, open `http://localhost:3000/tutor` (pick a student profile
first if redirected to `/`):

- Confirm the Core Lessons tab renders a week's exercise with KaTeX math showing as rendered
  equations, not raw `$...$` text.
- Click through "Hint 1", confirm it reveals and "Hint 2" (if present) appears; confirm hints
  reset if you navigate to a different exercise and back.
- Switch to the Extra Practice tab, confirm a reference card shows book/unit/page, and clicking
  "Ask Steve about this topic" opens a chat panel (not a specific-question Socratic session).
- Send a message in both chat panels, confirm the reply renders through `MathText` (no raw `$`
  signs).
- Open an existing lesson (`/lesson/[id]` for a Week 1 lesson) and confirm its embedded
  `TutorChat` still works exactly as before (unchanged behavior, just now also KaTeX-rendering
  replies correctly).

- [ ] **Step 5: Commit the regenerated data file**

```bash
cd "/Users/vyle/Documents/Steve Tutor"
git add src/data/curriculum_exercises.ts scripts/test-tutor-chat.mjs
git commit -m "feat: regenerate curriculum_exercises.ts with EXTRA_PRACTICE_BANK; add tutor-chat probe script

Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>"
```

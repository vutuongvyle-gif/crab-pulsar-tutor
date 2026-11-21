# Crab Pulsar Tutor — Specification

**App Name:** Crab Pulsar Tutor
**Year / Cycle:** School Year 2026, starting Term 4 (October 2026)
**Slogan:** "Auckland Mind, Global Edge — Year 7 Dual-Curriculum Quest"
**Persona:** Steve Tutor (Crab Pulsar AI) — an encouraging, witty, intellectually stimulating STEM & English mentor.
**Target Learner:** Steve Huynh (Boy, Year 7, Auckland, New Zealand)
**Primary Language for Steve:** English, with bilingual (English / Vietnamese) tags for core academic terms.
**Core Objectives:** Dual-curriculum integration — NZ Curriculum Level 3/4 and Vietnam Grade 6 Maths/Science/Coding.

---

## 1. System Architecture & Tech Stack

- **Framework:** Next.js (App Router), React, Tailwind CSS, TypeScript.
- **Math Rendering:** KaTeX (`katex` + `react-katex`) for LaTeX rendering ($...$ and $$...$$).
- **Interactive Canvas & Scratchpad:** a custom HTML5 Canvas component (`src/components/Scratchpad.tsx`) for freehand pencil/mouse working, shown during Practice.
- **Interactive Graphs/Simulations:** `mafs` for interactive number lines and coordinate-plane visuals (e.g. the Sets & Natural Numbers lesson's number line), plus hand-built interactive SVGs (the BEDMAS operations staircase, the sentence-diagram) for lessons where a graph isn't the right shape. See `src/types/curriculum.ts`'s `InteractiveVisual` union and `src/components/visuals/`.
- **Video:** `src/components/VideoEmbed.tsx` drives the official YouTube IFrame API (not a plain `<iframe src>`) so playback can be measured and controlled. Each `VideoResource` carries both `videoUrlEn` and `videoUrlVi`; Steve switches between them with "🇬🇧 English Video" / "🇻🇳 Tiếng Việt Video" tabs, and progress (the furthest point actually reached) is tracked per language. See Section 5, Step 1 for the 80%-watched gate this enables.
- **Video curation:** `src/lib/videoCuration.ts` + `GET /api/curate-video?videoId=` validate a YouTube video against three rules — a trusted educational channel (Math Antics, Khan Academy, Don't Memorise, VTV7, HOCMAI, matched case-insensitively), >50,000 views, and a 3–15 minute runtime (raised from 10 to 15 minutes in Nov 2026). It prefers a live YouTube Data API v3 lookup when `YOUTUBE_API_KEY` is set; without one, it falls back to `CURATED_METADATA`, a small table of real numbers looked up by hand for the videos this app actually seeds (channel via YouTube's oEmbed endpoint, views/duration by reading each watch page — not guessed). `VideoEmbed` fetches this per language on mount and shows a green "✅ Verified Quality • High Views" tag next to the tab selector only when all three rules pass, plus a "⭐ {views} views" badge either way — real numbers, never fabricated, so an unverified-but-legitimate video (e.g. a solid Vietnamese teacher's channel under the view threshold) is shown honestly rather than hidden or faked. If the YT player's `onError` event fires (the embed is broken/disallowed), it swaps to that video's pre-vetted `fallbackVideoId` instantly and shows a small notice.
  - As of this writing, the three English videos are genuinely verified (Khan Academy ×2, Math Antics ×1, all >50k views, all 3–10 min at the time); the three Vietnamese videos are real, legitimate, topically-accurate lessons that are honestly *not* all independently verified by this allowlist (smaller channels / view counts) — the system reports that truthfully rather than mislabeling them.
- **Progressive Web App:** `src/app/manifest.ts` (Next's `MetadataRoute.Manifest` file convention → auto-served at `/manifest.webmanifest`) plus `icons`/`appleWebApp` metadata in `src/app/layout.tsx`. One manifest serves every installable surface (Android/Samsung tablet, ChromeOS, macOS, Windows) — there's no per-OS manifest in the spec, just fields each OS reads differently: a 512px **maskable** icon for Android/ChromeOS adaptive icons, `display_override` with `window-controls-overlay` for desktop window chrome, `orientation: "any"` for tablet rotation, and `appleWebApp` meta tags for macOS/iPadOS Safari (which ignores the manifest for "add to dock"). Icons live in `public/icons/`.
- **AI Core:** Google Gemini via the official `@google/genai` SDK. Model id is `gemini-flash-latest` — the spec'd `gemini-1.5-flash` has since been retired from the API; `-latest` is the maintained alias for "the current flash model" (resolves to `gemini-3.8-flash` at time of writing) so this doesn't need manual bumping. See Section 3 for the Socratic guardrail + persistent chat memory, and Section 4 for the tutor-memory greeting.
- **State Persistence (on-device):** Zustand (`persist` middleware) writing to the browser's `localStorage` — this is the source of truth the app actually reads from (dashboard, streaks, badges), so everything works fully offline with zero setup.
- **Database & Cloud Memory (optional):** Supabase Postgres (`@supabase/supabase-js`), configured via `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Schema in `supabase/schema.sql`:
  - `profiles` — one row per student: `xp`, `streak`, `badges`, `role` (`student`/`parent` — schema-complete for a future multi-user setup; actual access control is still the `PARENT_PIN` env var, not a Supabase-authenticated role).
  - `lesson_history` — one row per signed-off session: lesson id, date, subject/topic, quiz score, duration, plus telemetry for the Parent Dashboard's analytics tab (`is_on_schedule`, `video_watch_pct`, `visual_model_opened`, `parent_signed_off`).
  - `student_memory` — a short natural-language ledger of recent performance + weak topics, written after each sign-off.
  - `chat_messages` — every `TutorChat` turn (both Steve's question and the tutor's reply), grouped by a per-panel-open `session_id`. See Section 3.
  - If these env vars are absent, `src/lib/supabaseClient.ts` returns `null` and every write in `src/lib/supabaseSync.ts` / `src/lib/chatSync.ts` becomes a no-op — the app is fully functional without Supabase, and Supabase can be turned on at any time by adding credentials.
  - **Important:** if you already ran an earlier version of `supabase/schema.sql`, re-run the current version in the Supabase SQL Editor — it uses `add column if not exists` so it's safe to re-run, and the Parent Dashboard's analytics/chat-audit queries will fail (gracefully, with a visible error) against a table missing the newer columns.
- **Grounding Web Search:** `src/lib/tavily.ts` + standalone `POST /api/tutor-search` wrap the Tavily Search API (`TAVILY_API_KEY`, optional — a no-op "unavailable" result without it, same fallback pattern as `YOUTUBE_API_KEY`). `/api/tutor-chat` calls it best-effort for messages that look like a general conceptual/factual question (`looksLikeFactualQuestion` — e.g. "what is...", "why does...", excludes anything shaped like a reference to a specific practice/worksheet question so a search can never hand over an answer), and feeds up to 3 result snippets into Gemini's context, labeled for factual grounding only — never for computing or finishing Steve's current practice problem.
- **Notification Pipeline:** Telegram Bot API (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`) — sends a session-complete summary to Mom on parent sign-off.
- **Export Engine:** Print-friendly CSS (`@media print`) formatting the Vietnam-SGK-style practice onto a single A4 page.
- **Deployment Target:** Vercel. All API routes run on the default Node.js serverless runtime (the Gemini, Supabase, and Telegram SDKs all expect Node APIs) rather than Edge.

---

## 2. Dual-Curriculum Architecture & Schedule

Blends the **NZ Curriculum** (Level 3–4 / Year 7: visual models, proportional thinking, real-world context, estimation, open-ended problem solving) with the **Vietnam Grade 6 Curriculum** (rigorous arithmetic precision, set theory, divisibility, prime factorization, sign rules, formal geometry).

**Language policy:** 100% English instructional text, exercises, quizzes, and UI. Bilingual vocabulary tags — English (Vietnamese) — appear in parentheses for core maths/science terms, via `GlossaryTerm { en, vi, note? }`.

**Weekly timetable (7.5 hours total)** — seeded in `src/data/timetable.ts`:

| Day | Duration | Focus |
|---|---|---|
| Monday | 60 min | English Writing — Grammar Mechanics & Sentence Architecture |
| Tuesday | 60 min | English Writing — Paragraph Structure (PEEL) & Argumentation |
| Wednesday | 60 min | Maths — Core Concepts & SGK Vietnam Grade 6 Foundation |
| Thursday | 60 min | Maths — Real-world Word Problems & Equations (NZ Curriculum) |
| Friday | 90 min | Deep Maths & STEM — Advanced Problem Solving, Logic & Coding (Python) |
| Saturday AM | 60 min | English Writing — Extended Composition & Proofreading |
| Sunday PM | 60 min | Review & Prep — 30m Visual Maths Wrap-up + 30m Critical Reading |

The Maths curriculum modules (Sets & Natural Numbers, Exponents & Powers, Divisibility, Integers, Fractions, Geometry) are seeded in `src/data/curriculum.ts`.

---

## 3. Pedagogical Guardrails — Strict Socratic Tutoring

`TutorChat` (`src/components/TutorChat.tsx` + `/api/tutor-chat`) is available during the Introduction and Practice stages so Steve can ask questions in English or Vietnamese. Its system instruction (`src/lib/gemini.ts`) enforces:

- **Never** a direct final answer, a finished numerical solution, or completed code for a practice/worksheet problem — regardless of how the question is phrased or insisted upon.
- If Steve asks for the answer or an answer key, the model must reply (verbatim, translated naturally if asked in Vietnamese):
  > "I can help guide your thinking, but I cannot give you the answer! If you really need the full answer key, please let me know and I will ask Mom and Dad to review and provide it to you."
- Otherwise: guiding questions, smaller steps, an analogous simpler example, first-principles explanations — never finishing the exercise for him.
- General conceptual questions (e.g. "what does a prime number mean?") are answered normally — the no-answers rule is specifically about *his current practice problems*.

This is a strong system-prompt instruction, not a hard content filter — it's a best-effort guardrail appropriate for a trusted, single-family tutoring app, not a safety-critical system.

**Persistent, multi-device memory.** Every chat turn is mirrored into Supabase's `chat_messages` (best-effort, scheduled via Next's `after()` so it never adds latency to Steve's reply — see `src/lib/chatSync.ts`). When Steve opens a *fresh* `TutorChat` panel (no messages yet in that panel — e.g. a new session, or the same lesson reopened on a different device), the server pulls his last ~10 `chat_messages` rows plus the latest `student_memory` summaries and injects them into Gemini's context as background the model should quietly use for continuity — not something Steve said just now. Once a conversation is under way, the client's own accumulated history already carries that context, so there's no repeated DB round-trip per message. If Supabase isn't configured, the chat still works exactly as before — just without memory carried in from elsewhere.

---

## 4. Persistence & Learning Memory

On "Finish Session," the client records one **`LessonAttempt`** (lesson id, date, subject/topic, quiz score, flashcards reviewed, duration) to the Zustand store — independent of parent sign-off, since this tracks Steve's own learning record rather than the parent notification.

- **Progress Dashboard (`/progress`):** completed-lesson count, current day-streak, badges earned, XP, topics to revisit, and recent activity. Linked from the sidebar ("My Progress").
- **XP:** 10 per completed session + 2 per correct quiz answer + 1 per flashcard reviewed.
- **Streak:** consecutive calendar days (UTC) with at least one completed lesson.
- **Weak topics:** the most recent quiz score per topic, where accuracy is below 70%.
- **Badges:** derived from the attempt history — First Steps, Rising Star (5 lessons), Dedicated Learner (10 lessons), Quiz Whiz (100% on a quiz), 3-Day Streak, 7-Day Streak.
- **Tutor memory → Gemini:** before showing the Greeting (Section 5, Step 1), the client builds short performance notes from the last 3 attempts plus any weak topics and POSTs them to `/api/tutor-intro`, which asks Gemini for a short, encouraging note referencing that history (e.g. *"You did great on prime factors yesterday — let's build on that today!"*). If Gemini is unavailable or there's no prior history, the static greeting is shown alone.
- **Cloud mirror:** on successful parent sign-off, the same aggregates (XP, streak, badges, weak topics, performance notes) are sent to `/api/notify`, which best-effort mirrors them into Supabase (`profiles` upsert, `lesson_history` insert, `student_memory` insert) if configured — see Section 1.

---

## 5. Session Flow — 6 Steps

1. **Greeting & Video/Visual Hook (2 mins):**
   *"Are you ready to start learning today? Today is about \<Topic\>. We are going to walk through \<Learning Intentions\>. This video is about N minutes long for you to understand this point. Let me know (in English or Vietnamese) if you have any questions before the practice exercises."*
   Followed by the Gemini-generated personal note (Section 4) when prior history exists. Embeds a curated YouTube video (with "🇬🇧 English Video" / "🇻🇳 Tiếng Việt Video" tabs — both point at a genuinely matching video for that topic, not a placeholder id) + an interactive visual (Mafs number line, BEDMAS staircase, or sentence diagram — see Section 1) and the bilingual glossary. `TutorChat` is available here for pre-practice questions.
   - **80% watch gate:** the player polls playback position; reaching ≥80% of the furthest point in *either* language unlocks "Next Step: Flashcards & Quiz" (shown locked with a 🔒 otherwise). Dragging the scrubber ahead of that furthest point snaps back — Steve can rewind and re-watch freely, just not skip ahead unwatched. Lessons without a real video (the `coming-soon` placeholders) never gate on this.
2. **Flashcards & Rapid Quiz (5 mins):** flip cards (click or spacebar) + multiple-choice questions with instant feedback and explanations.
3. **Break (5 mins):** animated circular countdown timer with a hydration/eye-rest reminder.
4. **Practice & Scratchpad (25–30 mins):**
   - **Case A (textbook-referenced, e.g. Start Up / Start Right):** textbook name, page number, exercise number, free-text answer fields.
   - **Case B (Vietnam SGK Grade 6):** rendered on-screen *and* exportable via a "Print A4 Worksheet" button (`window.print()`), formatted for a single A4 page (`@media print`): header ("Crab Pulsar Tutor"), student name ("Steve Huynh"), date, topic, KaTeX problems, dotted working lines, and a parent grade/sign-off box. All navigation/buttons are `print:hidden`.
   - The `Scratchpad` canvas and `TutorChat` are both available alongside the exercises. The canvas uses Pointer Events (`touch-action: none`, pointer capture, pressure-sensitive line width) so it's comfortable with a finger, mouse, or stylus (Samsung S Pen, etc.) on a tablet.
5. **Parent Sign-off (3–5 mins):** modal prompting for the 4-digit `PARENT_PIN`.
6. **Telegram Alert & Cloud Sync:** on a valid PIN, `/api/notify` sends the Telegram summary to Mom and best-effort mirrors progress into Supabase (Section 4).

---

## 6. Seed Content (Week 1, Term 4 2026)

Fully populated, `status: "ready"`:
- **Monday** — English Writing: Sentence Architecture & Strong Verbs.
- **Wednesday** — Maths: Sets & Natural Numbers (SGK Vietnam Gr.6 + NZ place-value context), printable A4, with the interactive Mafs number line.
- **Thursday** — Maths: Real-world Word Problems & Order of Operations (BEDMAS).

Remaining days (Tuesday, Friday, Saturday, Sunday) are seeded as `status: "coming-soon"` placeholders.

---

## 7. Environment Configuration

See `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=""
NEXT_PUBLIC_SUPABASE_ANON_KEY=""
GEMINI_API_KEY=""
YOUTUBE_API_KEY=""
TAVILY_API_KEY=""
TELEGRAM_BOT_TOKEN=""
TELEGRAM_CHAT_ID=""
PARENT_PIN="1234"
```

`YOUTUBE_API_KEY` is optional (Section 1) — without it, video curation falls back to its curated metadata table instead of a live YouTube Data API v3 lookup.

`TAVILY_API_KEY` is optional (Section 1) — without it, `/api/tutor-search` and the tutor chat's grounding step both return an empty/no-op result and the tutor relies on Gemini's own knowledge instead.

Supabase vars are optional (Section 1/4). Run `supabase/schema.sql` once in the Supabase SQL Editor before setting them, if you choose to turn cloud sync on.

---

## 8. Routes, Onboarding & Parent Dashboard

Routing uses a Next.js route group: `src/app/(app)/` wraps every page that shows the sidebar shell (`student`, `lesson/[id]`, `progress`, `parent-dashboard`); the root `/` sits outside that group as a standalone, full-bleed page with no sidebar.

- **`/` — Landing / Onboarding:** a cosmic-themed page (deep slate background, glow accents) with the Crab Pulsar origin story, a creator credit, and a two-card entry portal: "Steve's Portal" (→ `/student`, showing his current streak/XP via `StudentPortalBadge`) and "Parent / Teacher Portal" (→ `/parent-dashboard`).
- **`/student`:** the original timetable/dashboard home (unchanged content, moved here from `/`).
- **`/parent-dashboard`:** client-rendered and PIN-gated — `ParentPinGate` posts to `POST /api/verify-pin` (validated against `PARENT_PIN`, the single source of truth; see `src/lib/parentAuth.ts`) and caches the PIN in `sessionStorage` (cleared on tab close) so the Analytics tab's requests and the Manual Sign-off / Telegram-test actions don't re-prompt. Direct navigation to the URL re-shows the gate (nothing is trusted client-side; every API route re-validates the PIN itself). Two tabs:
  - **Curriculum Explorer** (`src/components/parent/CurriculumExplorer.tsx`): browse every seeded lesson and preview everything at once — both video languages (plain `<iframe>`, no watch-gating), the interactive visual model, all flashcards (front + back shown together), every quiz question with its correct answer highlighted and explanation shown, and the practice exercise/printable A4 worksheet.
  - **Analytics & Telemetry** (`src/components/parent/AnalyticsDashboard.tsx`): KPI row (last-active timestamp with an on/off-schedule badge, average video-watch %, visual-model engagement %, latest quiz accuracy), a 7-day activity table, a Socratic AI Chat Audit (full transcripts from `chat_messages`, grouped by session, plus a Gemini-generated 2-sentence pedagogical roadblock summary — `generateRoadblockSummary` in `src/lib/gemini.ts`), a Telegram test-send button, and a Manual Sign-off control for any locally-recorded session not yet confirmed. Backed by `POST /api/parent/analytics` (Supabase-only data: chat audit has no local fallback) with local-device data (`useProgressStore`) as the fallback for KPIs/7-day table when Supabase isn't configured — same graceful-degradation pattern as the rest of the app.
- **Telemetry capture:** `LessonSession` now tracks the furthest video-watch percentage reached (`VideoEmbed`'s new `onProgressPercent` callback), whether the visual model was opened, and whether the lesson's scheduled day matched the real-world day it was completed on (`onSchedule`) — all three ride along in `SessionSummary` → `/api/notify` → `syncProgressToSupabase` into the new `lesson_history` columns.

---

## 9. Weekly Progress, Archive & AI Report Cards

- **Multi-week data model:** every `Lesson` now carries a `week: number`; `src/data/curriculum.ts`'s `WEEK_META` holds each week's `title`/`theme` (only Week 1 is seeded with real content — adding Week 2+ is just appending a `WEEK_META` entry and seeding 7 more `Lesson` objects with `week: 2`). `src/lib/weeks.ts` has the date-range and status math: `resolveCurrentWeek` picks the earliest not-yet-elapsed seeded week (falling back to the latest once a term's content runs out, or the earliest if `today` is before term start), and `computeDayStatus` classifies each day as `completed` / `today` / `catch-up` (past, not done, still clickable) / `upcoming` (future, locked) for the current week, or `completed` / `not-completed` (permanently) for a past week.
- **Weekly Progress Hub** (`src/components/WeeklyProgressHub.tsx`, on `/student`): the week's title/theme, a "`X / 7` Lessons Completed (`Y%`)" bar, the student's current streak + XP earned within that week's calendar range, and 7 day cards (`DayCard`, inline in the same file) styled per status — a glowing "Continue Today's Quest" CTA for today, amber "Catch-up" cards for missed-but-doable days, locked previews for upcoming days, and green reviewable cards for completed days.
- **Week Selector & Archive** (`src/components/WeekSelector.tsx`): a `< Week N (status) >` paginator — left arrow walks back to Week 1, right arrow is capped at the current week (future weeks aren't navigable until their content exists). Selecting a past week re-renders the same Hub with `isCurrentWeek={false}`, which is what flips every incomplete day to a permanent "not-completed" state instead of a locked-but-upcoming one.
- **Lesson Review** (`src/components/LessonReviewModal.tsx`): clicking any completed day card (current week or archived) opens a read-only review of that attempt — Steve's submitted free-text practice answers (`LessonAttempt.answers`, keyed by `TextAnswerItem.id`; worksheet-practice lessons show a note instead, since those are filled in by hand), a PNG snapshot of his Scratchpad at Finish Session (`LessonAttempt.scratchpadDataUrl` — `Scratchpad` now exposes a `getSnapshot()` imperative handle, returning `null` if nothing was drawn so blank canvases are never saved), and his full TutorChat transcript for that lesson (`GET /api/lesson-chat-history?lessonId=`, via `fetchChatHistoryForLesson` in `src/lib/chatSync.ts` — no PIN gate, since it's Steve's own data; gracefully empty if Supabase isn't configured). All three ride along through `SessionSummary` → `/api/notify` → the `lesson_history.answers` (jsonb) / `lesson_history.scratchpad_png` columns, with `useProgressStore`'s localStorage copy as the offline-first source of truth either way.
- **AI Weekly Report Card** (`src/components/WeeklyReportCard.tsx`, `POST /api/weekly-summary`): once at least one lesson is completed in the current week, Steve can generate a 3-part evaluation — a "Pulsar Badge of the Week," 1-2 sentences of key strengths, and one focus area for next week — from that week's completed-lesson data (client-computed from `useProgressStore`, so it works fully offline). `generateWeeklyReportCard` in `src/lib/gemini.ts` asks for a fixed `BADGE:`/`STRENGTHS:`/`FOCUS:` 3-line format (matching this file's existing plain-text-parsing style rather than JSON mode) with `thinkingConfig: { thinkingBudget: 0 }` — without disabling the default extended-thinking budget, a short fixed-format reply can get silently truncated after its first line. The result is cached in `useProgressStore.weeklyReportCards` (keyed by week) and best-effort mirrored into the new `weekly_evaluations` Supabase table (upserted on `(student_id, week_number)` so regenerating a week updates its row instead of duplicating it) via `src/lib/weeklySync.ts`.

---

## 10. Admin Controls — Reset, Curriculum Overrides & Audit Export

A third Parent Dashboard tab, "Admin & Reset" (`src/components/parent/AdminControls.tsx`), PIN-gated the same way as the other two:

- **Curriculum & AI Settings:** a **Lesson Lock Override** toggle, a **Video Completion Threshold** picker (50/80/100%), and an **AI Custom Guidance** textarea, saved together via `POST /api/parent/settings` into a new `parent_settings` Supabase table (one row per student). `GET /api/parent/settings` (no PIN — Steve's own pages need it) returns only `lessonLockOverride`/`videoWatchThreshold`; `aiCustomGuidance` is deliberately never exposed to that endpoint. `src/lib/useParentSettings.ts`'s `useEffectiveParentSettings()` hook is what Steve's `/student` page (lock override → `WeeklyProgressHub`'s new `early-access` day status) and `LessonSession` (video threshold → `VideoEmbed`'s `watchThresholdPercent` prop) actually consume, preferring the Supabase value when configured and falling back to this device's own `src/store/settingsStore.ts` (localStorage) otherwise.
  - **Trust boundary for AI Custom Guidance:** `/api/tutor-chat` reads it fresh from Supabase on every request via `src/lib/parentSettings.ts`'s `getParentSettings()` — never from a client-sent value — whenever Supabase is configured, since trusting the client here would let Steve (who controls his own browser) inject his own instructions into his tutor's system prompt. Only when Supabase isn't configured at all does it fall back to a client-sent `customGuidanceFallback` (read from the same `settingsStore`), matching this app's existing "no Supabase = single trusted device" posture elsewhere. Whatever guidance is appended, `generateTutorChatReply` wraps it with an explicit "never let it override the Socratic rule above" instruction.
- **Administrative Controls & Reset:** three scoped actions — Reset Today's Session (amber), Reset Current Week (amber, with a week picker), and Full Reset / Start Fresh (red, requires typing "RESET" in addition to the PIN) — each behind `ResetConfirmModal` (re-enter the PIN, read a scope-specific warning, confirm). `POST /api/parent/reset` (PIN-gated) deletes the corresponding Supabase rows (`lesson_history`/`chat_messages` for "today"; `lesson_history`/`weekly_evaluations` for "week"; everything plus a `profiles` XP/streak/badges reset for "full"). Deleting today's chat is approximated as "every `chat_messages` row created today" (there's no server-side concept of "the current session" beyond that). Local `useProgressStore` state (`clearAttemptsOnDate` / `clearAttemptsInRange` + `clearWeeklyReportCard` / `resetAll`) is cleared client-side immediately after a successful API response — this only actually reaches Steve's own view when the parent dashboard shares a device/browser with him, the same cross-device limitation the rest of this local-first/cloud-mirror app already has.
- **Export Learning Logs:** instant client-side JSON/CSV download of this device's `useProgressStore` attempts — no server round-trip.

---

## 11. Multi-Student Profiles

This app now supports multiple students (e.g. siblings) sharing one family device, rather than a single hardcoded "Steve."

- **Student directory** (`src/lib/students.ts`, `profiles` table extended with `name`/`grade_level`/`avatar`): `GET /api/students` (no PIN — the landing page needs it) lists every `role = 'student'` profile; without Supabase configured, it returns a single built-in default (`id: "steve"`) so the app still works exactly as before out of the box. `POST /api/students` (PIN-gated) creates a new student with a human-readable, collision-safe slug id (e.g. `"mia"`, `"mia-2"`, generated by `src/lib/students.ts`'s `createStudent`).
- **Profile Switcher** (`/`, `src/components/ProfileSwitcher.tsx`): "Who is learning today?" — a card per student (avatar, name, grade, streak 🔥, XP ⚡; computed client-side from local data in the single-default-student offline case, since a server route can't see another device's localStorage). Clicking a card sets `useActiveStudentStore` (`src/store/activeStudentStore.ts`, persisted) and navigates to `/student`.
- **Active-student guard**: `/student`, `/lesson/[id]`, and `/progress` all call `useRequireActiveStudent()` (`src/lib/useActiveStudent.ts`), which redirects to `/` if no student is active yet (e.g. a fresh browser, or a deep link opened before picking a profile).
- **Per-student local state**: `useProgressStore` (attempts, weekly report cards) and `useSettingsStore` (lock override, video threshold, AI guidance fallback) were both restructured from a single blob into `Record<studentId, ...>` maps, with a `version: 1` zustand `migrate` that buckets any pre-existing single-student localStorage data under `"steve"` (this app's original default id) so nothing is silently lost for existing installs.
- **Context isolation everywhere**: every per-student Supabase helper (`chatSync.ts`, `supabaseSync.ts`, `weeklySync.ts`, `parentSettings.ts`) and API route (`/api/tutor-chat`, `/api/notify`, `/api/weekly-summary`, `/api/parent/analytics`, `/api/parent/reset`, `/api/parent/settings`, `/api/lesson-chat-history`) now takes an explicit `studentId` rather than a hardcoded constant, and returns `400` if it's missing.
- **AI personalization**: `src/lib/gemini.ts`'s `buildSocraticSystemInstruction`, `generateTutorGreeting`, `generateRoadblockSummary`, and `generateWeeklyReportCard` all take `studentName`/`gradeLevel` (previously hardcoded to "Steve"/"Year 7 student") and inject the right student's name, grade level, and (via `fetchRecentChatContext`/`buildPerformanceNotes`, now `studentId`-scoped) their own `student_memory` into every Socratic prompt.
- **Parent Dashboard — "Manage Students" tab** (`src/components/parent/StudentManager.tsx`): the full student roster plus an add-student form (name, grade level, emoji avatar picker). A student-selector dropdown in the page header (shown once more than one student exists) scopes the **Analytics & Telemetry** and **Admin & Reset** tabs to whichever student is selected — so reset actions, settings, and telemetry always target one specific student, never "whichever device this happens to be."
- **A new trust-sensitive read path**: `POST /api/parent/settings/full` (PIN-gated) exists specifically so Admin Controls can read a student's current AI Custom Guidance text to populate its edit form — the public `GET /api/parent/settings` deliberately never returns that field (see Section 10's trust-boundary note), so this dedicated route is the only way a client ever sees it, and only after PIN validation.
- **Known scope decision:** the curriculum catalog itself (`LESSONS`/`WEEK_META`) is still shared across all students — there's no per-grade content generated for hypothetical siblings. Each student's dashboard shows *their own* progress against that shared catalog; it doesn't fork the lesson content per grade level.

---

## 12. Global Language Switcher (English / Tiếng Việt)

- **Floating toggle** (`src/components/LanguageSwitcher.tsx`, rendered once in the root layout so it's present on every page including the cosmic landing page and Parent Dashboard): a `fixed bottom-5 right-5 z-50` dark pill showing the active flag + label, backed by `src/store/localeStore.ts` (zustand + `persist`, same localStorage pattern as every other store in this app — so the server-rendered default ("en") always matches the client's first paint, with no hydration-mismatch guard needed, exactly like `progressStore`/`settingsStore` already work).
- **UI chrome dictionary** (`src/lib/i18n.ts`): a flat `DICTIONARY` of ~90 semantic keys (`useT()` → `t("hubTitle")`) covering the Sidebar, landing page, student dashboard, Weekly Progress Hub, Week Selector, the full lesson session (stage labels, buttons, quiz/flashcard chrome), Progress dashboard, TutorChat, and the two interactive visuals' own chrome (BEDMAS staircase, sentence diagram role labels) — translated into Vietnamese by hand, not machine-translated wholesale.
- **Lesson content resolution** (`src/lib/localizeLesson.ts`): rather than touch every rendering component, `localizeLesson(lesson, locale)` returns a transformed copy of a `Lesson` with every translatable field (title, learning intentions, visual-model description, quiz prompts/options/explanations, flashcards, practice/worksheet text) swapped to its `*Vi` variant — falling back to English wherever a translation isn't authored, so content degrades gracefully instead of showing blanks. This means `MultipleChoiceCard`, `FlashcardDeck`, `TextAnswerField`, and `WorksheetA4` needed **zero changes** — they just render whatever `Lesson` they're handed. `LessonSession`, `WeeklyProgressHub`'s day cards (via `/student`), and `Sidebar`'s nav all apply this transform before rendering.
  - **Fully translated:** the 3 lessons with real content (Monday sentence architecture, Wednesday sets & natural numbers, Thursday order of operations) — titles, learning intentions, visual-model descriptions, all quiz items, all flashcards, and all practice/worksheet text. The other 4 days are `coming-soon` placeholders with no real content to translate.
  - **Deliberately left English:** the Monday lesson's `SentenceDiagram` worked example ("The dog sprinted across the muddy park") — it's a worked example of *English* sentence structure, so translating it would defeat the lesson's own point. Its surrounding chrome (role labels, hint text) is still localized.
  - **Not localized (scope boundary):** the Parent Dashboard's Curriculum Explorer (an English-only admin/audit tool) and `WorksheetA4`'s print-header chrome (a physical-paperwork convention, left as-is).
- **Automatic video tab selection:** `VideoEmbed` takes a `preferredLang` prop (`LessonSession` passes the global `locale`) — on mount it initializes to whichever language has a video and matches the switcher, and a dedicated effect calls the existing `switchLang()` whenever `preferredLang` changes, so toggling the switcher while a lesson is open live-switches the video tab too (falling back to whichever language actually has a video if the preferred one doesn't).
- **AI locale injection** (`/api/tutor-chat`, `src/lib/gemini.ts`): `TutorChat` sends the active `locale` with every message. `buildSocraticSystemInstruction` adds an explicit `LANGUAGE:` directive — Vietnamese replies give clear explanations in Vietnamese with the relevant English STEM term parenthesized on first use (e.g. "tập hợp (set)"), confirmed live; English replies keep the existing natural NZ-curriculum Socratic tone. `generateTutorGreeting` (`/api/tutor-intro`) receives the same `locale` for consistency, so the AI-personalized lesson greeting matches whatever language the rest of the page is in.

---

## 13. Student Management & Profile Creator (Parent Dashboard)

- **Form, not a separate modal:** the Parent Dashboard's existing "Manage Students" tab (`src/components/parent/StudentManager.tsx`) already had the Add-Student form this asked for — Full Name, a Grade Level `<select>` (Year 5-10), and an emoji avatar picker — gated behind the PIN like every other dashboard tab, so no new modal was needed.
- **`POST`/`DELETE /api/parent/students`** (both PIN-gated, moved under the `/api/parent/` namespace alongside this app's other parent-only routes): `POST` creates a profile (`src/lib/students.ts`'s `createStudent` — generates a human-readable, collision-safe slug id) with `role: 'student'`, `xp: 0`, `streak: 0`. The old `POST /api/students` handler was removed in favour of this one; `GET /api/students` stays where it is and stays public (the landing page's Profile Switcher needs it with no PIN).
- **"Archive," not a hard delete:** `DELETE /api/parent/students` sets `profiles.archived = true` (new column) rather than removing the row — `lesson_history`/`chat_messages`/`weekly_evaluations`/`parent_settings` all reference `profiles.id`, so a real delete would either cascade-destroy or orphan that student's entire history. `getAllStudents()` now filters `archived = false`, so an archived profile simply stops appearing in the Profile Switcher and Parent Dashboard everywhere — reversible by flipping the column back in Supabase directly (no "restore" UI yet, by design — kept out of scope). `archiveStudent()` also refuses to archive the last remaining active student (returns a rejected `400`, not a `502`, since it's a business-rule rejection, not an upstream failure) so the app can never end up with zero selectable profiles.
- **Student cards in "Manage Students"** each get an inline Remove (🗑) action — a lightweight two-step confirm (no PIN re-entry, since the whole tab is already PIN-gated), disabled whenever it's the only remaining student or Supabase isn't configured.
- **Dynamic landing sync:** already satisfied by the existing architecture — `GET /api/students` is queried fresh on every `ProfileSwitcher` mount with no caching layer, so a newly created (or archived) student appears the next time `/` loads; no extra wiring was needed here.

---

## 14. Dual-Curriculum Practice Flow & Print Engine

- **"startup_maths" ≈ `practice.kind === "textbook"`, "sgk_vietnam" ≈ `practice.kind === "worksheet"`:** these labels map onto the `PracticeExercise` discriminated union this app already had (Section 1) rather than introducing a parallel tagging system — the two cases were already a clean split, just styled plainly.
- **Workbook banner (Case A / textbook):** `LessonSession`'s textbook-practice card is now an amber banner reading "📖 Workbook Practice: Open *{textbookName}* to Page *{pageNumber}* and complete *{exerciseNumber}*." — built from 3 small `i18n.ts` fragments (`workbookBannerOpen`/`workbookBannerToPage`/`workbookBannerComplete`) interpolated with the lesson's real data (e.g. Monday's reads "...Start Right Writing 7 to Page 12 and complete Exercise 2A."), not a hardcoded textbook name.
- **`src/components/PrintableWorksheet.tsx`** (new) is the actual print target for Case B worksheets — `hidden print:block print:w-[210mm] print:min-h-[297mm] print:p-8 bg-white text-black`, invisible on screen, only rendered by the browser's print engine. Header reads "Crab Pulsar Academy" (a distinct print-document brand from the live app's "Crab Pulsar Tutor"), with the actual active student's name and today's date, KaTeX problems via `MathText`, dotted-line handwriting workspace, and a parent grade/sign-off box. `WorksheetA4` (the existing on-screen preview, now also fixed to pass the real `activeStudent.name` instead of a hardcoded `"Steve Huynh"` default) got wrapped in its own `print:hidden` container so the two never both appear in printed output — one shows on screen, the other only when printing.
- **AI chat grounded in today's exercises:** `LessonSession` computes `exercisesForChat` (prompts only — textbook items' prompts, or worksheet problems' prompts; deliberately excludes `sampleAnswer`/`correctIndex`/`explanation`) and passes it to the Practice stage's `TutorChat` → `/api/tutor-chat` → `generateTutorChatReply`, which adds a context block explicitly telling Gemini these are given *without* the answer and to never state one. Verified live: asking "help me with question 2" (an ambiguous reference) correctly got a Socratic hint about that exact exercise, not a generic one.
- Student `name`/`gradeLevel`/`locale` were already obeyed by the chat (Sections 11-12); this section's new `exercises` context composes with that unchanged.
- **`/api/parent/students` field handling:** `createStudent` now explicitly sets `archived: false` on insert (rather than relying on the column default) given this app's repeated discovery of live-schema drift from `supabase/schema.sql`; `id` was already a generated text slug (never a UUID), and `archiveStudent`/`getAllStudents` already read/write `archived` correctly.

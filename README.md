# Crab Pulsar Tutor

A full-stack, bilingual (English and Vietnamese) AI tutoring platform built for a Year 7 student in Auckland, New Zealand, combining the New Zealand Curriculum (Level 3-4) with Vietnam Grade 6 (SGK Toan 6) maths, STEM, coding, and English writing.

The application runs offline-first in the browser with optional cloud mirroring to PostgreSQL (Supabase), Socratic AI guidance via Google Gemini, real-time web grounding via Tavily, video quality curation via YouTube Data API / oEmbed, and parent sign-off alerts via Telegram.

## Problem Statement

Teaching across two national curricula creates three practical engineering problems:

1. **Answer leakage in AI tutoring:** General-purpose chat models hand out final answers when prompted directly, undermining independent practice. The tutor needs server-side exercise resolution so answer keys never enter the client request path, paired with a strict Socratic guardrail and persistent misconception memory.
2. **Passive video skipping:** Students can scrub past instructional videos straight to quizzes. Progression needs measurable engagement gates across both video playback (YouTube IFrame API watch-threshold tracking) and interactive labs (`postMessage` engagement events).
3. **Unstructured multi-source curriculum content:** Exercises come from heterogeneous sources (NZ Start Up / Start Right workbooks, Vietnam SGK Grade 6 PDFs, and Oxford grammar units). Content needs an ingestion pipeline, typed curriculum schemas, automated quality tests, and single-page A4 print rendering for written work.

## System Architecture

```mermaid
flowchart LR
    subgraph Client["Next.js App Router Client (PWA)"]
        UI["Lesson Session & /tutor UI<br/>KaTeX, Canvas Scratchpad, Mafs"]
        Sim["9 Bilingual HTML Simulators<br/>+ 13 React Interactive Visuals"]
        Gate["Unlock Gate (unlockGate.ts)<br/>80% Video + Simulator Engaged"]
        Local["Zustand Persist<br/>(localStorage offline store)"]
        UI --> Gate
        Sim -- "postMessage(sim-engaged)" --> Gate
        UI <--> Local
    end

    subgraph API["Next.js Server API (22 Routes)"]
        Chat["/api/tutor-chat & /api/tutor/chat<br/>Server-side exercise lookup"]
        Curate["/api/curate-video<br/>Channel, views, 3-15m checks"]
        Admin["/api/parent/* & /api/notify<br/>Analytics, overrides, sign-off"]
        Weekly["/api/weekly-summary<br/>Report card synthesis"]
    end

    subgraph External["AI, Grounding & Cloud Services"]
        Gemini["Google Gemini (@google/genai)<br/>Socratic replies & report cards"]
        Tavily["Tavily Search API<br/>Factual grounding only"]
        YT["YouTube Data API / oEmbed"]
        Supa["Supabase PostgreSQL (6 tables)<br/>Optional cloud mirror & memory"]
        TG["Telegram Bot API<br/>Parent sign-off alerts"]
    end

    subgraph Offline["Offline Curriculum Pipeline"]
        PDF["NZ & VN Source Textbooks"] --> Py["scripts/extract_vn_and_map.py<br/>Gemini extraction + KaTeX"]
        Py --> Bank["src/data/curriculum_exercises.ts<br/>314 mapped + 173 extra items"]
    end

    UI --> Chat
    UI --> Curate
    UI --> Admin
    UI --> Weekly

    Chat --> Gemini
    Chat --> Tavily
    Chat -- "after() async write" --> Supa
    Curate --> YT
    Admin --> Supa
    Admin --> TG
    Weekly --> Gemini
    Bank -. "Imported at build" .-> Chat
```

## Tech Stack & Key Engineering Decisions

| Layer | Technology | Engineering Decision |
| --- | --- | --- |
| **Framework & UI** | Next.js 16 (App Router), React 19, TypeScript 6, Tailwind CSS 4, Lucide | App Router keeps server-side API keys, answer keys, and parent guidance out of the client bundle. Configured as an installable PWA (`src/app/manifest.ts`). |
| **AI & Grounding** | `@google/genai` (Gemini), Tavily Search API | Short fixed-format calls (greetings, roadblock summaries, weekly report cards) set `thinkingConfig: { thinkingBudget: 0 }` so internal reasoning tokens do not starve the output budget. Web search only runs when `looksLikeFactualQuestion()` passes and excludes specific exercise references to prevent answer leaks. |
| **State & Persistence** | Zustand (`persist`), Supabase PostgreSQL (`@supabase/supabase-js`) | Local-first architecture: the app runs with zero backend setup via `localStorage`. When Supabase credentials are present, 6 tables (`profiles`, `lesson_history`, `student_memory`, `chat_messages`, `weekly_evaluations`, `parent_settings`) mirror progress and carry tutor memory across devices. Writes in `/api/tutor-chat` run inside Next.js `after()` so DB latency never blocks replies. |
| **Math & Interactive Labs** | KaTeX (`react-katex`), `mafs`, HTML5 Canvas, standalone HTML/JS | Built-in simulators under `public/sims/` are single-file, zero-CDN, bilingual (`?lang=en\|vi`) pages that work offline and emit a same-origin `sim-engaged` message only after 5+ distinct student interactions. |
| **Print Engine** | CSS `@media print` (`VietnamPaper.tsx`, `WorksheetA4.tsx`) | Renders bilingual (Vietnamese + English) 10-point A4 exam papers (`180 x 267 mm` print box) while keeping teacher answer keys strictly out of student views and printouts. |
| **Testing & Quality Gates** | Vitest 5, TypeScript (`tsc --noEmit`), ESLint 9 | Curriculum data integrity and authoring standards are enforced as unit tests (`curriculum.test.ts`, `lessonStandards.test.ts`, `unlockGate.test.ts`), not manual checklists. |

### Guardrail & Data Integrity Highlights

- **Server-side answer isolation:** `/api/tutor-chat` resolves practice prompts directly from `DUAL_CURRICULUM_BANK` by `week` and `day` and strips `answerKey` and `explanationEn` before constructing the LLM context.
- **Persistent misconception memory:** Heuristic misconception extraction (`src/lib/studentMemory.ts`) upserts `(student_id, concept)` rows into `student_memory` asynchronously after each chat turn and prepends known gaps to the next session's system prompt.
- **Soft-delete data model:** Student profiles use text slugs (`id`) and soft-deletion (`archived = true`) to protect foreign-key references across `lesson_history`, `chat_messages`, and `weekly_evaluations`.
- **Two-factor learning unlock gate:** `src/lib/unlockGate.ts` keeps Concept Checks locked until the student hits the configurable video watch threshold (default 80%, with scrub-ahead snap-back) and completes simulator engagement, without re-locking previously completed lessons.

## Curriculum Inventory, Reports & Test Metrics

All figures below come directly from the repository's source files and test runs:

| Metric | Verified Value | Source |
| --- | --- | --- |
| Total seeded lessons | 91 lessons across 10 weeks | `src/data/curriculum.test.ts` |
| Lessons migrated to full automated standard | 18 lessons (EN/VI videos, simulator gate, 3-5 concept checks, 10+ 4-option MC items, A4 paper for maths) | `src/data/lessonStandards.test.ts` |
| Dual-curriculum exercise bank | 314 mapped exercises across 45 week-day slots + 173 extra NZ workbook references (487 total) | `src/data/curriculum_exercises.ts` |
| Interactive simulators & visuals | 9 standalone bilingual HTML simulators + 13 React visual components | `public/sims/`, `public/simulator/`, `src/components/visuals/` |
| Server API endpoints | 22 Next.js App Router routes | `src/app/api/` |
| Automated test suite | 15 test files, 110 passing tests, 0 TypeScript errors | `npm test`, `npm run typecheck` |

### Audit Report Highlights: English Grammar Alignment

A structured curriculum audit in [`docs/english-ingestion/match-report.md`](docs/english-ingestion/match-report.md) mapped all 27 English lessons (Weeks 1-9) against *Oxford English Grammar Course: Advanced* (B2-C1) to separate Year 7-appropriate grammar mechanics from adult register and writing-craft lessons:

- **Replace (6 lessons, 22.2%):** Direct grammar alignment rebuilt around matched textbook units (compound/complex sentences, active/passive voice, transitions, pronoun agreement, parallel structure).
- **Augment (10 lessons, 37.0%):** Kept writing-craft core while adding structured grammar mechanics and 10+ four-option practice items.
- **Keep (11 lessons, 40.7%):** Pure writing craft or review lessons with no matching grammar unit left unchanged.
- **Week 6 Pilot:** Implemented first (`w6-mon-verb-tense-consistency`, `w6-tue-compare-contrast`, `w6-sat-show-dont-tell`), replacing adult contexts (politics, advertising) with school, sport, and family scenarios and verifying compliance in `lessonStandards.test.ts`.

Additional planning and ingestion specs live in [`SPECIFICATION.md`](SPECIFICATION.md), [`CONVENTIONS.md`](CONVENTIONS.md), [`docs/textbook-ingestion/HANDOFF.md`](docs/textbook-ingestion/HANDOFF.md), and [`docs/superpowers/specs/2026-10-09-ai-math-tutor-design.md`](docs/superpowers/specs/2026-10-09-ai-math-tutor-design.md).

## Local Setup & Usage

### Prerequisites

- Node.js 20+ (tested on Node.js 22) and npm
- Optional: Python 3.12+ (only required if re-running `scripts/extract_vn_and_map.py`)

### 1. Install dependencies

```bash
git clone https://github.com/vutuongvyle-gif/crab-pulsar-tutor.git
cd crab-pulsar-tutor
npm ci
```

### 2. Configure environment variables (optional for offline mode)

Copy `.env.example` to `.env.local` and fill in only the integrations you want to enable:

```bash
cp .env.example .env.local
```

| Variable | Required? | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | For AI chat/reports | Socratic tutoring (`/api/tutor-chat`), greetings, and weekly report cards |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional | Cloud mirroring, multi-student profiles, and cross-device chat memory (run `supabase/schema.sql` once) |
| `YOUTUBE_API_KEY` | Optional | Live video curation checks (falls back to curated metadata table when unset) |
| `TAVILY_API_KEY` | Optional | Web grounding for general conceptual questions (no-op when unset) |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Optional | Parent sign-off alerts on session completion |
| `PARENT_PIN` | Optional | Parent dashboard and sign-off PIN (defaults to `1234` in `.env.example`) |

### 3. Run the development server

```bash
npm run dev
```

Open `http://localhost:3000`. Key routes:

- `/` - Weekly schedule and active lesson launcher
- `/lesson/[id]` - 6-step guided session (video + simulator gate, flashcards/quiz, break timer, practice + scratchpad, parent sign-off)
- `/tutor` - Standalone Socratic AI math tutor across the 487-item exercise bank
- `/progress` - Student XP, streaks, badges, and weak-topic tracker
- `/parent-dashboard` - PIN-gated analytics, chat audit, curriculum explorer, and student profile management

### 4. Verify tests and type safety

```bash
npm test
npm run typecheck
npm run lint
```

## Portfolio Showcase

A compact recruiter-facing summary and drop-in HTML/React project card snippet are available in [`PORTFOLIO_SHOWCASE.md`](PORTFOLIO_SHOWCASE.md).

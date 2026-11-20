# Paste into Claude Code (repo root) — remaining non-textbook items

Read `CLAUDE.md` first. Then finish these open items from the curriculum-standards work. Plan first, state assumptions,
keep changes minimal, verify each item, and do not commit until I review.

1. **Supabase telemetry for `simulatorEngaged`.** It is recorded locally on `LessonAttempt` (types in `src/types/progress.ts`,
   `src/types/session.ts`, draft in `src/lib/lessonDraft.ts`) but not mirrored. Add a `supabase/` migration for
   `lesson_history.simulator_engaged boolean`, and carry the field through `supabaseSync.ts`, `/api/notify`,
   `/api/progress/*` and any analytics views. Keep local-first behaviour: the app must still work with no Supabase.
   Add or extend tests.
2. **Browser and print verification** (this was never done). Run the dev server and check in a real browser:
   - `w2-wed-powers-of-ten`: concept check stays locked until video ≥80% AND the simulator is engaged; checklist UI and unlock work in EN and VI.
   - The built-in sim posts `sim-engaged` and `?lang=vi` renders.
   - `VietnamPaper` on screen, and "Print worksheet" with `target="paper"` prints exactly **one A4 page** (answers hidden on the student copy); `target="bank"` prints only the bank.
   Fix anything broken and report with evidence (screenshots or print-preview notes).
3. **Vietnamese video check.** Verify `f9OVigQwQeU` (VietJack) for runtime (<15 min), embeddability and quality. If it fails, find a better Vietnamese video from a reputable channel, or set `url: null, verified: false`. Never invent IDs or durations.
4. **Retire the old IXL video `vo8etPDJ4AE`** where it's used by Week 2 Thursday/Sunday lessons and `WEEK_META`: check each for a better video (EN + VI, <15 min).
5. **Migrate the remaining maths lessons (Weeks 1–10) to the CLAUDE.md standard**, one week at a time, adding ids to `MIGRATED` in `src/data/lessonStandards.test.ts` only when they truly pass: video check, simulator + `requireSimulator`, video-based concept check, ≥10 four-option MC (fix the bank defect: letter `answerKey` with no `options`), and the A4 Vietnam paper. Start with Week 1, then stop and report before continuing. Compute-check every answer by script.
6. **Optional, ask me first:** restructure curriculum into `content/year-XX/...` JSON with year-prefixed ids for Year 8–13 growth. Don't start without my go-ahead.

Verify with `npx tsc --noEmit`, `npx vitest run`, `npx eslint` on touched files (run on the Mac). Pre-existing lint errors
(`LessonSession.tsx:188`, `parent/CurriculumExplorer.tsx`, `RobotCodeExplorer.tsx`) aren't yours. Finish with a verified-vs-unverified summary.

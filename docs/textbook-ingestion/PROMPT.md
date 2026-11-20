# Paste this into Claude Code or Codex (run from the repo root)

Read `CLAUDE.md` (or `AGENTS.md` in Codex) and then `docs/textbook-ingestion/HANDOFF.md` in full. That file is your brief;
all owner decisions in it are final.

Work in this order and report after each step:

1. **OCR setup & acceptance test.** PaddleOCR is installed. Rasterize Tập 1 PDF page 70 from
   `/Users/vyle/Downloads/Toán 6-tập 1-Song ngữ.pdf` into `~/Downloads/toan6-ocr-work/`, run the best available
   PaddleOCR pipeline for Vietnamese + maths, and compare with `t1-070.png`. Show me the output and say whether
   diacritics, signs (−/+), and the VI/EN separation are correct. Don't batch until it passes; if it fails, try Marker and say which you chose.
2. **Batch OCR** Tập 1 Ch II (printed pp 66–98 → PDF 68–100) first, then the rest of both volumes. Save page markdown/JSON outside git.
   Flag low-confidence lines and fix them by looking at the page image.
3. **Gap report** → `docs/textbook-ingestion/gap-report.md` (format in HANDOFF, Task A). Verify existing lesson ids from `src/data/curriculum.ts`.
4. **Integers pilot** → Weeks 11–13 per HANDOFF Task B, to the CLAUDE.md definition of done. Original wording only; never copy book text or problems.
   Compute-check every answer with a script.
5. **Verify** with tsc, vitest, eslint on the Mac. Summarise what is verified vs unverified. Do not commit.

Rules: never commit book PDFs, page images, or OCR output; don't alter existing lesson ids or progress keys;
never invent video data (use `url: null, verified: false`).

# PDF Textbook to AI-Ready Markdown (Gemini Vision)

`scripts/pdf_to_markdown_vision.py` converts **any PDF textbook** — scanned or digital, **any subject** (Maths, Science, English, Coding, Space/Engineering), and **any grade** (Years 4, 5, 6, 7, or beyond) — into clean, verbatim Markdown with KaTeX math (`$...$`) and figure descriptions.

Because it sends actual PDF page slices to Gemini's multimodal Vision encoder (instead of relying on broken embedded OCR layers), it accurately reads:
- Vietnamese diacritics and bilingual (VN + EN) layouts
- Fractions, exponents, inequalities, and set notation in KaTeX (`$\frac{-3}{4}$`, `$a, b \in \mathbb{Z}, b \neq 0$`)
- Tables, worked examples, and numbered exercises without solving or inventing answers
- Diagrams, shaded shapes, and geometry figures (transcribed as `> [Figure ...]` descriptions)

---

## 1. Setup

```bash
pip install google-genai pypdf
export GEMINI_API_KEY="your-gemini-api-key"
```

---

## 2. Examples by Subject & Grade

### Bilingual Maths (e.g., Year 7 / Grade 6 SGK Toán 6)
```bash
# Test 5 pages first (fast, low cost)
python3 scripts/pdf_to_markdown_vision.py "Toán 6-tập 2-Song ngữ.pdf" \
  --pages 6-10 \
  --grade "Year 7 / Grade 6" \
  --subject math \
  --lang bilingual \
  --out ai-docs/toan6-tap2-ch3.md
```

### Year 4 / Year 5 Science (Vietnamese or Bilingual)
```bash
python3 scripts/pdf_to_markdown_vision.py "KHTN-5.pdf" \
  --pages 1-20 \
  --grade "Year 5" \
  --subject science \
  --lang vi \
  --out ai-docs/khtn-year5-ch1.md
```

### NZ English / Grammar / Writing Workbook (English only)
```bash
python3 scripts/pdf_to_markdown_vision.py "NZ_Year6_Grammar.pdf" \
  --grade "Year 6" \
  --subject english \
  --lang en \
  --resume \
  --out ai-docs/nz-year6-grammar.md
```

---

## 3. Useful Flags

| Flag | Default | Purpose |
| :--- | :--- | :--- |
| `--pages` | `all` | Page selection, e.g. `6-10` or `1-5,12-16` |
| `--chunk-size` | `4` | Pages per Gemini Vision call (`1–10`; `3–5` gives best accuracy) |
| `--subject` | `auto` | Subject tag (`math`, `science`, `english`, `coding`, etc.) |
| `--grade` | `""` | Year/Grade metadata (`"Year 4"`, `"Year 5"`, `"Year 6"`, `"Year 7"`) |
| `--lang` | `auto` | `auto` (keep page languages as-is), `en`, `vi`, or `bilingual` |
| `--model` | `gemini-2.5-flash` | Override Gemini model (e.g. `gemini-2.5-pro` for very noisy scans) |
| `--resume` | `false` | Resume a large book from saved chunk checkpoints (`<out>.chunks/`) |
| `--keep-chunks` | `false` | Keep per-chunk `.md` files after merging |
| `--dry-run` | `false` | Preview page slicing & chunk sizes without calling the API |

---

## 4. Privacy & Next Steps

- `ai-docs/` is listed in `.gitignore` so copyrighted textbooks and extracted Markdown stay **private on your machine** and are never pushed to GitHub.
- Once extracted to `ai-docs/<book>.md`, you can:
  1. Feed specific `[Page X]` sections to an AI agent to author Crab Pulsar Tutor lessons (10+ MCQs + 1-page A4 worksheet) and push them to your **private Supabase `curriculum_lessons`** table.
  2. Optionally run `book-to-skill` on the clean `.md` file to organize it into `SKILL.md` + `chapters/` + `glossary.md` + `cheatsheet.md`.

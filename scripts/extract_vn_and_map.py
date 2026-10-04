"""
Curriculum ingestion + 9-week master mapping pipeline.

Tasks:
  1. Extract exercises from Vietnamese source PDFs (missing weeks 4,5,7,8,9)
     using the Gemini API.
  2. Localize each exercise to natural Year 7 English, format math with KaTeX,
     and generate 2 Socratic hints + answerKey + explanationEn.
  3. Fix NZ page offsets for the 161 existing items in output_json/.
  4. Distribute all items evenly across week-1-day-1 .. week-9-day-5 and export
     a typed TypeScript file to ../tutor/src/data/curriculum_exercises.ts
     (with a local fallback in ./output_json/curriculum_exercises.ts).

Usage:
    export GEMINI_API_KEY=...
    python extract_vn_and_map.py [--skip-extract] [--skip-localize]
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import time
from dataclasses import dataclass, asdict
from pathlib import Path
from typing import Any, Iterable

# --------------------------------------------------------------------------- #
# Configuration
# --------------------------------------------------------------------------- #

ROOT = Path(__file__).resolve().parent
INPUT_DIR = ROOT / "input_docs"
OUTPUT_DIR = ROOT / "output_json"
TS_TARGET = ROOT.parent / "tutor" / "src" / "data" / "curriculum_exercises.ts"
TS_FALLBACK = OUTPUT_DIR / "curriculum_exercises.ts"

# Verified working model on our account. Do NOT use "gemini-2.0-flash" or
# "gemini-2.5-flash" and do NOT pass a "models/" prefix when calling
# client.models.generate_content.
MODEL_NAME = "gemini-3.8-flash"
GEMINI_MODEL = os.environ.get("GEMINI_MODEL", MODEL_NAME)
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "")

# Source PDFs to ingest for the missing weeks.
SOURCE_PDFS = [
    INPUT_DIR / "06-sgv-toan-6.pdf",
    INPUT_DIR / "Toán 6 - Khoá hè - Bản Học sinh (1).pdf",
]

# Weeks we still need to extract (already have 1,2,3,6).
MISSING_WEEKS = [4, 5, 7, 8, 9]

# Per-week topic + page range (1-indexed, inclusive) to slice out of each source
# PDF. We extract only the target pages per week topic to guard against context
# overflow instead of sending whole chapters.
#
# NOTE: "Toán 6 - Khoá hè - Bản Học sinh (1).pdf" covers Natural Numbers
# (pages 3-110) and Geometry (pages 111-159). There are NO negative integers or
# fractions in this volume, so the topics below match the actual text.
WEEK_CONFIG: dict[int, dict[str, Any]] = {
    4: {
        "topic": "Divisibility, Division with Remainder & Multiples/Factors",
        "pages": (72, 82),
    },
    5: {
        "topic": "Divisibility Rules for 2, 5, 3, 9",
        "pages": (83, 96),
    },
    7: {
        "topic": "Properties of Rectangle, Rhombus, Parallelogram & Trapezoid",
        "pages": (127, 138),
    },
    8: {
        "topic": "Perimeter & Area Calculations of Plane Shapes",
        "pages": (148, 156),
    },
    9: {
        "topic": "Applied Geometry Problems & Term Review",
        "pages": (156, 159),
    },
}

# NZ page-offset correction. NZ PDFs are 1-indexed in the printed book but the
# scanned/exported PDF adds a fixed front-matter offset. Adjust as needed.
NZ_PAGE_OFFSET = int(os.environ.get("NZ_PAGE_OFFSET", "-2"))

# sourceType values that identify NZ-sourced items (matched case-insensitively).
NZ_SOURCE_TYPES = {"nz_math", "nz", "nz_maths", "new_zealand"}

# 9 weeks x 5 days = 45 slots.
WEEKS = range(1, 10)
DAYS = range(1, 6)


# --------------------------------------------------------------------------- #
# Data model
# --------------------------------------------------------------------------- #

@dataclass
class WorksheetData:
    questionEn: str
    hints: list[str]
    answerKey: str
    explanationEn: str


@dataclass
class Exercise:
    id: str
    sourceType: str
    worksheetData: WorksheetData
    sourceFile: str
    weekKey: str

    def to_dict(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "sourceType": self.sourceType,
            "worksheetData": asdict(self.worksheetData),
            "sourceFile": self.sourceFile,
            "weekKey": self.weekKey,
        }

    @classmethod
    def from_dict(cls, d: dict[str, Any]) -> "Exercise":
        wd = d.get("worksheetData", {})
        return cls(
            id=d["id"],
            sourceType=d.get("sourceType", "unknown"),
            worksheetData=WorksheetData(
                questionEn=wd.get("questionEn", ""),
                hints=list(wd.get("hints", [])),
                answerKey=wd.get("answerKey", ""),
                explanationEn=wd.get("explanationEn", ""),
            ),
            sourceFile=d.get("sourceFile", ""),
            weekKey=d.get("weekKey", ""),
        )


# --------------------------------------------------------------------------- #
# Gemini client (lazy import so the script runs without the SDK for offline ops)
# --------------------------------------------------------------------------- #

_gemini_client = None


def _get_gemini():
    """Return a configured google-genai client (new SDK)."""
    global _gemini_client
    if _gemini_client is not None:
        return _gemini_client
    if not GEMINI_API_KEY:
        raise RuntimeError(
            "GEMINI_API_KEY is not set. Export it before running extraction."
        )
    try:
        from google import genai  # type: ignore
    except ImportError as exc:  # pragma: no cover
        raise RuntimeError(
            "google-genai is not installed. Run: pip install google-genai"
        ) from exc
    _gemini_client = genai.Client(api_key=GEMINI_API_KEY)
    return _gemini_client


def _extract_response_text(resp: Any) -> str:
    """Safely pull text out of a Gemini response.

    ``gemini-3.8-flash`` may emit non-text "thinking" parts (thought_signature).
    Prefer ``resp.text``; otherwise concatenate the text parts from the first
    candidate so we never feed thinking tokens into ``json.loads``.
    """
    raw_text = ""
    if getattr(resp, "text", None):
        raw_text = resp.text
    else:
        candidates = getattr(resp, "candidates", None) or []
        if candidates:
            content = getattr(candidates[0], "content", None)
            parts = getattr(content, "parts", None) or []
            text_parts = [
                p.text for p in parts if getattr(p, "text", None)
            ]
            raw_text = "\n".join(text_parts)
    return raw_text


def _gemini_json(prompt: str, *, retries: int = 3) -> Any:
    """Call Gemini and parse a JSON response, retrying on transient failures."""
    from google.genai import types  # type: ignore

    client = _get_gemini()
    last_err: Exception | None = None
    for attempt in range(1, retries + 1):
        try:
            config = types.GenerateContentConfig(
                response_mime_type="application/json",
                thinking_config=types.ThinkingConfig(thinking_budget=0),
                temperature=0.1,
            )
            resp = client.models.generate_content(
                model=GEMINI_MODEL,
                contents=prompt,
                config=config,
            )
            text = _extract_response_text(resp).strip()
            text = _strip_code_fence(text)
            return json.loads(text)
        except Exception as exc:  # noqa: BLE001
            last_err = exc
            print(f"  ! Gemini attempt {attempt}/{retries} failed: {exc}")
            time.sleep(2 * attempt)
    raise RuntimeError(f"Gemini call failed after {retries} attempts: {last_err}")


def _strip_code_fence(text: str) -> str:
    text = text.strip()
    if text.startswith("```"):
        text = re.sub(r"^```[a-zA-Z]*\n?", "", text)
        text = re.sub(r"\n?```$", "", text)
    return text.strip()


# --------------------------------------------------------------------------- #
# Task 1 + 2: Extract + localize
# --------------------------------------------------------------------------- #

EXTRACT_PROMPT = """\
You are extracting math exercises from a Vietnamese Grade 6 summer-course PDF.

Target week: Week {week} (of a 9-week course).
Topic: {topic}
Source file: {source_file}

Extract AT LEAST 8-10 distinct exercises that belong to Week {week}
(topic: {topic}). For each exercise return an object with these fields:

- "questionEn": the exercise localized into natural, idiomatic Auckland Year 7
  English. Keep the original difficulty and intent. Render ALL math with KaTeX:
  inline math as $...$ and display math as $$...$$. Use \\times, \\div, \\frac{{}}{{}},
  \\le, \\ge, etc. Do NOT use plain-text "x" for multiplication.
- "hints": exactly 2 Socratic hints (questions that guide, never reveal the answer).
- "answerKey": the final answer (letter for multiple choice, or the value).
- "explanationEn": a clear step-by-step worked solution in English, with KaTeX math.

Return a JSON array of objects. If no exercises are found for this week, return [].

PDF text content:
---
{pdf_text}
---
"""


def _read_pdf_text(
    path: Path, page_range: tuple[int, int] | None = None
) -> str:
    """Extract raw text from a PDF, optionally only a 1-indexed page range.

    Uses pypdf if available, else PyPDF2. When ``page_range`` is given, only
    those pages (inclusive) are read, which keeps each Gemini request small.
    """
    if not path.exists():
        raise FileNotFoundError(f"Missing source PDF: {path}")
    try:
        from pypdf import PdfReader  # type: ignore
    except ImportError:
        try:
            from PyPDF2 import PdfReader  # type: ignore
        except ImportError as exc:  # pragma: no cover
            raise RuntimeError(
                "Install a PDF reader: pip install pypdf"
            ) from exc
    reader = PdfReader(str(path))
    total = len(reader.pages)

    if page_range is None:
        start, end = 1, total
    else:
        start, end = page_range
    start = max(1, start)
    end = min(total, end)

    chunks: list[str] = []
    for page_num in range(start, end + 1):
        chunks.append(reader.pages[page_num - 1].extract_text() or "")
    return "\n".join(chunks)


# Cap PDF text sent to the model to stay within token limits.
MAX_PDF_CHARS = int(os.environ.get("MAX_PDF_CHARS", "400000"))


def extract_week(week: int, pdf_text: str, source_file: str) -> list[Exercise]:
    """Extract + localize all exercises for a single week."""
    cfg = WEEK_CONFIG.get(week, {})
    print(f"[extract] Week {week} from {source_file} "
          f"({len(pdf_text)} chars, pages {cfg.get('pages')}) ...")
    prompt = EXTRACT_PROMPT.format(
        week=week,
        topic=cfg.get("topic", ""),
        source_file=source_file,
        pdf_text=pdf_text[:MAX_PDF_CHARS],
    )
    raw = _gemini_json(prompt)
    if not isinstance(raw, list):
        print(f"  ! Unexpected response type for week {week}: {type(raw)}")
        return []

    exercises: list[Exercise] = []
    for idx, item in enumerate(raw, start=1):
        if not isinstance(item, dict):
            continue
        wd = WorksheetData(
            questionEn=item.get("questionEn", "").strip(),
            hints=[h.strip() for h in item.get("hints", []) if h.strip()][:2],
            answerKey=str(item.get("answerKey", "")).strip(),
            explanationEn=item.get("explanationEn", "").strip(),
        )
        if not wd.questionEn:
            continue
        exercises.append(
            Exercise(
                id=f"week-{week}-day-?-sgk_vietnam-{idx}",
                sourceType="sgk_vietnam",
                worksheetData=wd,
                sourceFile=source_file,
                weekKey=f"week-{week}",
            )
        )
    print(f"  -> extracted {len(exercises)} exercises for week {week}")
    return exercises


def run_extraction() -> list[Exercise]:
    """Task 1 + 2: extract missing weeks from the source PDFs.

    For each week we slice out only its 4-6 target pages (WEEK_PAGE_RANGES)
    rather than the whole chapter, then send that slice to Gemini.
    """
    all_exercises: list[Exercise] = []
    for pdf_path in SOURCE_PDFS:
        if not pdf_path.exists():
            print(f"[extract] SKIP missing PDF: {pdf_path}")
            continue
        print(f"[extract] Reading {pdf_path.name} ...")
        for week in MISSING_WEEKS:
            page_range = WEEK_CONFIG.get(week, {}).get("pages")
            try:
                pdf_text = _read_pdf_text(pdf_path, page_range)
            except Exception as exc:  # noqa: BLE001
                print(f"  ! Week {week} page read failed: {exc}")
                continue
            if not pdf_text.strip():
                print(f"  ! Week {week}: no text in pages {page_range}; skipping")
                continue
            try:
                week_exercises = extract_week(week, pdf_text, pdf_path.name)
            except Exception as exc:  # noqa: BLE001
                print(f"  ! Week {week} extraction failed: {exc}")
                continue
            # Write the artifact immediately so it is visible in output_json/
            # even if a later week fails or the run is interrupted.
            save_week_artifact(week, week_exercises)
            all_exercises.extend(week_exercises)
    return all_exercises


def save_week_artifact(week: int, exercises: list[Exercise]) -> Path:
    """Persist a single week's extracted exercises to output_json/ immediately."""
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    out = OUTPUT_DIR / f"week{week}_extracted.json"
    out.write_text(
        json.dumps([e.to_dict() for e in exercises], indent=2, ensure_ascii=False),
        encoding="utf-8",
    )
    print(f"[save] {out.name}: {len(exercises)} items")
    return out


def save_week_artifacts(exercises: Iterable[Exercise]) -> None:
    """Persist extracted exercises grouped by week into output_json/."""
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    by_week: dict[str, list[Exercise]] = {}
    for ex in exercises:
        by_week.setdefault(ex.weekKey, []).append(ex)
    for week_key, items in sorted(by_week.items()):
        out = OUTPUT_DIR / f"{week_key}_extracted.json"
        out.write_text(
            json.dumps([e.to_dict() for e in items], indent=2, ensure_ascii=False),
            encoding="utf-8",
        )
        print(f"[save] {out.name}: {len(items)} items")


# --------------------------------------------------------------------------- #
# Task 3: Fix NZ page offsets
# --------------------------------------------------------------------------- #

PAGE_RE = re.compile(r"((?:page|pg)[-_]?)(\d+)", re.IGNORECASE)


def _shift_page_in_filename(name: str, offset: int) -> str:
    def repl(m: re.Match[str]) -> str:
        return f"{m.group(1)}{int(m.group(2)) + offset}"

    return PAGE_RE.sub(repl, name)


def fix_nz_page_offsets() -> int:
    """Task 3: correct page numbers for NZ-sourced items in output_json/."""
    fixed = 0
    for path in sorted(OUTPUT_DIR.glob("*.json")):
        if path.name == "curriculum_exercises.ts":
            continue
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            continue
        if not isinstance(data, list):
            continue

        changed = False
        for item in data:
            if not isinstance(item, dict):
                continue
            if str(item.get("sourceType", "")).lower() not in NZ_SOURCE_TYPES:
                continue
            src = item.get("sourceFile", "")
            if not src:
                continue
            new_src = _shift_page_in_filename(src, NZ_PAGE_OFFSET)
            if new_src != src:
                item["sourceFile"] = new_src
                changed = True
                fixed += 1

        if changed:
            path.write_text(
                json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8"
            )
            print(f"[nz-fix] updated {path.name}")
    print(f"[nz-fix] corrected {fixed} NZ page references")
    return fixed


# --------------------------------------------------------------------------- #
# Task 4: Even distribution + TS export
# --------------------------------------------------------------------------- #

def load_all_exercises() -> list[Exercise]:
    """Load every exercise from output_json/*.json (excluding the TS export).

    Merges both the NZ page JSONs and the new week4-9 JSONs. Duplicate ids are
    de-duplicated, keeping the first occurrence.
    """
    items: list[Exercise] = []
    seen: set[str] = set()
    for path in sorted(OUTPUT_DIR.glob("*.json")):
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            continue
        if not isinstance(data, list):
            continue
        for d in data:
            if not isinstance(d, dict) or "worksheetData" not in d:
                continue
            ex = Exercise.from_dict(d)
            if ex.id in seen:
                continue
            seen.add(ex.id)
            items.append(ex)
    return items


def build_slots() -> list[str]:
    return [f"week-{w}-day-{d}" for w in WEEKS for d in DAYS]


def distribute_evenly(exercises: list[Exercise]) -> dict[str, list[Exercise]]:
    """Task 4: distribute items evenly across all 45 week/day slots."""
    slots = build_slots()
    buckets: dict[str, list[Exercise]] = {s: [] for s in slots}
    if not exercises:
        return buckets

    n = len(exercises)
    m = len(slots)
    # Round-robin keeps counts within +/-1 of each other.
    for i, ex in enumerate(exercises):
        slot = slots[i % m]
        buckets[slot].append(ex)

    # Re-key each exercise to its assigned slot.
    for slot, items in buckets.items():
        for idx, ex in enumerate(items, start=1):
            ex.weekKey = slot
            ex.id = f"{slot}-{ex.sourceType}-{idx}"

    counts = {s: len(v) for s, v in buckets.items()}
    print(f"[distribute] {n} items across {m} slots "
          f"(min={min(counts.values())}, max={max(counts.values())})")
    return buckets


def _ts_escape(s: str) -> str:
    return (
        s.replace("\\", "\\\\")
        .replace("`", "\\`")
        .replace("${", "\\${")
    )


def export_typescript(buckets: dict[str, list[Exercise]]) -> None:
    """Task 4: write the typed curriculum_exercises.ts file."""
    lines: list[str] = []
    lines.append("// AUTO-GENERATED by extract_vn_and_map.py. Do not edit by hand.")
    lines.append("")
    lines.append("export interface WorksheetData {")
    lines.append("  questionEn: string;")
    lines.append("  hints: string[];")
    lines.append("  answerKey: string;")
    lines.append("  explanationEn: string;")
    lines.append("}")
    lines.append("")
    lines.append("export interface CurriculumExercise {")
    lines.append("  id: string;")
    lines.append("  sourceType: string;")
    lines.append("  worksheetData: WorksheetData;")
    lines.append("  sourceFile: string;")
    lines.append("  weekKey: string;")
    lines.append("}")
    lines.append("")
    lines.append("export const curriculumExercises: CurriculumExercise[] = [")

    for slot in build_slots():
        for ex in buckets.get(slot, []):
            wd = ex.worksheetData
            hints = ", ".join(f"`{_ts_escape(h)}`" for h in wd.hints)
            lines.append("  {")
            lines.append(f"    id: `{_ts_escape(ex.id)}`,")
            lines.append(f"    sourceType: `{_ts_escape(ex.sourceType)}`,")
            lines.append("    worksheetData: {")
            lines.append(f"      questionEn: `{_ts_escape(wd.questionEn)}`,")
            lines.append(f"      hints: [{hints}],")
            lines.append(f"      answerKey: `{_ts_escape(wd.answerKey)}`,")
            lines.append(f"      explanationEn: `{_ts_escape(wd.explanationEn)}`,")
            lines.append("    },")
            lines.append(f"    sourceFile: `{_ts_escape(ex.sourceFile)}`,")
            lines.append(f"    weekKey: `{_ts_escape(ex.weekKey)}`,")
            lines.append("  },")

    lines.append("];")
    lines.append("")
    content = "\n".join(lines)

    TS_FALLBACK.parent.mkdir(parents=True, exist_ok=True)
    TS_FALLBACK.write_text(content, encoding="utf-8")
    print(f"[export] wrote fallback {TS_FALLBACK}")

    try:
        TS_TARGET.parent.mkdir(parents=True, exist_ok=True)
        TS_TARGET.write_text(content, encoding="utf-8")
        print(f"[export] wrote target {TS_TARGET}")
    except OSError as exc:
        print(f"[export] could not write target ({exc}); fallback retained")


# --------------------------------------------------------------------------- #
# Orchestration
# --------------------------------------------------------------------------- #

def report_progress(buckets: dict[str, list[Exercise]]) -> None:
    print("\n=== Progress per week ===")
    for w in WEEKS:
        total = sum(
            len(buckets.get(f"week-{w}-day-{d}", [])) for d in DAYS
        )
        print(f"  Week {w}: {total} exercises")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--skip-extract", action="store_true",
                        help="Skip Gemini extraction (tasks 1 & 2).")
    parser.add_argument("--skip-localize", action="store_true",
                        help="Alias for --skip-extract.")
    args = parser.parse_args()

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    if not (args.skip_extract or args.skip_localize):
        extracted = run_extraction()
        if not extracted:
            print(
                "[extract] WARNING: no exercises extracted. "
                "Check GEMINI_API_KEY and GEMINI_MODEL, then rerun."
            )
        save_week_artifacts(extracted)
    else:
        print("[extract] skipped")

    fix_nz_page_offsets()

    all_exercises = load_all_exercises()
    print(f"[load] {len(all_exercises)} total exercises")
    buckets = distribute_evenly(all_exercises)
    export_typescript(buckets)
    report_progress(buckets)
    return 0


if __name__ == "__main__":
    sys.exit(main())

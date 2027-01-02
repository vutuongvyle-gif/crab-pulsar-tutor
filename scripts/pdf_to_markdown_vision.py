#!/usr/bin/env python3
"""
Convert any PDF textbook (scanned or digital, any subject, any grade) into
clean, faithful, AI-ready Markdown with KaTeX math and figure descriptions
using Gemini's native multimodal PDF Vision reader.

Works for:
  - Maths (VN SGK Toan 4-6, NZ Start Up / Maths) -> KaTeX equations & exercises
  - Science (KHTN, NZ Science, Space/Engineering) -> tables, units, diagram notes
  - English / Literacy (Grammar, Reading, Writing) -> verbatim passages & tasks
  - Bilingual (VN + EN) or single-language textbooks

Usage:
    export GEMINI_API_KEY="your-key"
    python3 scripts/pdf_to_markdown_vision.py "path/to/textbook.pdf" \
        --pages 6-10 \
        --grade "Year 7 / Grade 6" \
        --subject math \
        --lang bilingual \
        --out ai-docs/toan6-ch3.md

    # Preview chunk plan without calling the API:
    python3 scripts/pdf_to_markdown_vision.py "path/to/textbook.pdf" --pages 6-10 --dry-run
"""

from __future__ import annotations

import argparse
import io
import os
import re
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


DEFAULT_MODEL = os.environ.get("GEMINI_VISION_MODEL", "gemini-2.5-flash")
DEFAULT_CHUNK_SIZE = 4


def parse_page_spec(spec: str | None, total_pages: int) -> list[int]:
    """Parse a 1-indexed page specification like '6-10' or '1-3,8,12-15'."""
    if not spec or spec.strip().lower() == "all":
        return list(range(1, total_pages + 1))

    pages: list[int] = []
    seen: set[int] = set()
    for part in spec.split(","):
        token = part.strip()
        if not token:
            continue
        if "-" in token:
            bounds = token.split("-", 1)
            try:
                start = int(bounds[0].strip())
                end = int(bounds[1].strip())
            except ValueError as exc:
                raise ValueError(f"Invalid page range: {token!r}") from exc
            if start > end:
                raise ValueError(f"Page range start > end: {token!r}")
            for p in range(max(1, start), min(total_pages, end) + 1):
                if p not in seen:
                    seen.add(p)
                    pages.append(p)
        else:
            try:
                p = int(token)
            except ValueError as exc:
                raise ValueError(f"Invalid page number: {token!r}") from exc
            if 1 <= p <= total_pages and p not in seen:
                seen.add(p)
                pages.append(p)

    if not pages:
        raise ValueError(
            f"Page selection {spec!r} matched 0 pages (PDF has {total_pages} pages)."
        )
    return pages


def chunk_pages(pages: list[int], chunk_size: int) -> list[list[int]]:
    """Group page numbers into fixed-size chunks."""
    size = max(1, min(chunk_size, 10))
    return [pages[i : i + size] for i in range(0, len(pages), size)]


def slice_pdf_bytes(reader: Any, page_numbers: list[int]) -> bytes:
    """Create an in-memory PDF containing only the requested 1-indexed pages."""
    from pypdf import PdfWriter  # type: ignore

    writer = PdfWriter()
    for p in page_numbers:
        writer.add_page(reader.pages[p - 1])
    buf = io.BytesIO()
    writer.write(buf)
    return buf.getvalue()


def build_prompt(
    page_numbers: list[int],
    *,
    subject: str,
    grade: str,
    lang: str,
    source_name: str,
) -> str:
    """Build a strict, verbatim, subject-agnostic vision transcription prompt."""
    page_list_str = ", ".join(str(p) for p in page_numbers)

    lang_rules = {
        "auto": (
            "Preserve the exact language(s) printed on each page (English, "
            "Vietnamese with accurate diacritics, or both). Do NOT translate "
            "into another language."
        ),
        "en": (
            "Transcribe in English, preserving exact wording, spelling, and "
            "punctuation as printed on the page. Do NOT add Vietnamese translations."
        ),
        "vi": (
            "Transcribe in Vietnamese with 100% accurate diacritics and standard "
            "Vietnamese textbook terminology."
        ),
        "bilingual": (
            "This is a bilingual textbook (Vietnamese + English). Keep both "
            "languages cleanly paired in reading order with 100% accurate "
            "Vietnamese diacritics and accurate English spelling. Fix obvious "
            "scan artifacts only when the printed image is clear."
        ),
    }[lang]

    subject_note = (
        f"Subject context: {subject}."
        if subject and subject != "auto"
        else "Subject context: auto-detect from the textbook pages."
    )
    grade_note = f"Grade/Year level: {grade}." if grade else ""

    return f"""\
You are transcribing pages from a school textbook PDF into clean, faithful, AI-ready Markdown.

Source file: {source_name}
PDF pages in this attached slice (in exact order): {page_list_str}
{subject_note}
{grade_note}

Strict rules (follow every rule carefully):
1. **Page markers:** Start each page with a level-2 heading using the exact PDF page number from the list above:
   `## [Page N]`
2. **Faithful verbatim transcription ("sát nội dung"):**
   - Transcribe ALL headings, definitions, rules, reading passages, worked examples, tables, and numbered exercises in natural reading order.
   - **Never invent, skip, summarize, or merge exercises.**
   - **Never solve student exercises** — transcribe the questions exactly as printed. (Only include solutions if a worked example/solution is printed on the page.)
3. **Language rule:**
   - {lang_rules}
4. **Math & Science formatting (KaTeX):**
   - Render ALL mathematical expressions, fractions, exponents, inequalities, sets, and scientific formulas in KaTeX-compatible LaTeX:
     - Inline math: `$...$` (e.g. `$\\frac{{-3}}{{4}}$`, `$a, b \\in \\mathbb{{Z}}, b \\neq 0$`, `$3 \\times 4 = 12$`)
     - Display equations: `$$...$$` on their own line
   - Use `\\times` and `\\div` instead of plain `x` or `/` where appropriate for math notation.
   - Do not wrap normal prose sentences in `$...$`.
5. **Tables:** Convert any printed table into a clean GitHub-Flavored Markdown table.
6. **Diagrams, shapes, graphs, and illustrations:**
   - Whenever a page includes a figure, shaded fraction shape, geometric diagram, chart, or illustration, insert a concise, factual blockquote description at the exact spot it appears:
     `> [Figure <label>: <clear, accurate description of what is drawn, labels, measurements, or shaded parts>]`
7. **Output format:** Return ONLY the clean Markdown content (no outer ```markdown code fence, no preamble or closing commentary).
"""


def _strip_outer_markdown_fence(text: str) -> str:
    cleaned = text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```[a-zA-Z0-9_-]*\n?", "", cleaned)
        cleaned = re.sub(r"\n?```$", "", cleaned)
    return cleaned.strip()


def _extract_response_text(resp: Any) -> str:
    if getattr(resp, "text", None):
        return resp.text
    candidates = getattr(resp, "candidates", None) or []
    if candidates:
        content = getattr(candidates[0], "content", None)
        parts = getattr(content, "parts", None) or []
        return "\n".join(p.text for p in parts if getattr(p, "text", None))
    return ""


def call_gemini_vision_pdf(
    pdf_bytes: bytes,
    prompt: str,
    *,
    model: str,
    api_key: str,
    retries: int = 3,
) -> str:
    """Send a PDF page slice directly to Gemini Vision and return Markdown."""
    try:
        from google import genai  # type: ignore
        from google.genai import types  # type: ignore
    except ImportError as exc:
        raise RuntimeError(
            "google-genai is not installed. Run: pip install google-genai"
        ) from exc

    client = genai.Client(api_key=api_key)
    pdf_part = types.Part.from_bytes(data=pdf_bytes, mime_type="application/pdf")

    last_err: Exception | None = None
    for attempt in range(1, retries + 1):
        try:
            config = types.GenerateContentConfig(
                temperature=0.0,
            )
            resp = client.models.generate_content(
                model=model,
                contents=[pdf_part, prompt],
                config=config,
            )
            text = _strip_outer_markdown_fence(_extract_response_text(resp))
            if not text:
                raise RuntimeError("Empty response returned by Gemini.")
            return text
        except Exception as exc:  # noqa: BLE001
            last_err = exc
            wait_s = 3 * attempt
            print(
                f"  ! Attempt {attempt}/{retries} failed ({exc}). Retrying in {wait_s}s...",
                file=sys.stderr,
            )
            time.sleep(wait_s)

    raise RuntimeError(f"Gemini Vision failed after {retries} attempts: {last_err}")


def build_frontmatter(
    *,
    source_name: str,
    grade: str,
    subject: str,
    lang: str,
    page_spec: str,
    extracted_pages: list[int],
    total_pages: int,
    model: str,
) -> str:
    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    lines = [
        "---",
        f'source_pdf: "{source_name}"',
        f'grade: "{grade or "unspecified"}"',
        f'subject: "{subject}"',
        f'language: "{lang}"',
        f'pages_requested: "{page_spec or "all"}"',
        f"pages_extracted_count: {len(extracted_pages)}",
        f"total_pdf_pages: {total_pages}",
        f'extractor: "pdf_to_markdown_vision.py ({model})"',
        f'extracted_at: "{now_iso}"',
        "---",
        "",
    ]
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description=(
            "Convert any scanned or digital PDF textbook (any subject, any grade) "
            "into faithful, AI-ready Markdown + KaTeX using Gemini Vision."
        )
    )
    parser.add_argument("pdf_path", help="Path to the input PDF textbook")
    parser.add_argument(
        "--out",
        help="Output Markdown file path (default: ai-docs/<pdf-stem>.md)",
    )
    parser.add_argument(
        "--pages",
        default="all",
        help="1-indexed page selection, e.g. '6-10' or '1-5,12-16' (default: all)",
    )
    parser.add_argument(
        "--chunk-size",
        type=int,
        default=DEFAULT_CHUNK_SIZE,
        help=f"Pages per Gemini Vision call (1-10, default: {DEFAULT_CHUNK_SIZE})",
    )
    parser.add_argument(
        "--subject",
        default="auto",
        help="Subject tag for metadata & prompt context (e.g. math, science, english, auto)",
    )
    parser.add_argument(
        "--grade",
        default="",
        help="Grade / Year level metadata (e.g. 'Year 5', 'Year 7 / Grade 6')",
    )
    parser.add_argument(
        "--lang",
        choices=["auto", "en", "vi", "bilingual"],
        default="auto",
        help="Language handling mode (default: auto)",
    )
    parser.add_argument(
        "--model",
        default=DEFAULT_MODEL,
        help=f"Gemini model ID (default: {DEFAULT_MODEL})",
    )
    parser.add_argument(
        "--resume",
        action="store_true",
        help="Reuse already completed chunk files in <out>.chunks/",
    )
    parser.add_argument(
        "--keep-chunks",
        action="store_true",
        help="Keep per-chunk Markdown files in <out>.chunks/ after merging",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Show page slicing & chunk plan without calling Gemini API",
    )

    args = parser.parse_args(argv)

    pdf_path = Path(args.pdf_path).expanduser().resolve()
    if not pdf_path.exists():
        print(f"Error: PDF not found: {pdf_path}", file=sys.stderr)
        return 1

    try:
        from pypdf import PdfReader  # type: ignore
    except ImportError:
        print("Error: pypdf is required. Run: pip install pypdf", file=sys.stderr)
        return 1

    reader = PdfReader(str(pdf_path))
    total_pages = len(reader.pages)
    try:
        selected_pages = parse_page_spec(args.pages, total_pages)
    except ValueError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1

    chunks = chunk_pages(selected_pages, args.chunk_size)
    out_path = (
        Path(args.out).expanduser().resolve()
        if args.out
        else (Path.cwd() / "ai-docs" / f"{pdf_path.stem}.md").resolve()
    )
    chunks_dir = out_path.parent / f"{out_path.stem}.chunks"

    print(f"PDF       : {pdf_path.name} ({total_pages} pages total)")
    print(f"Selected  : {len(selected_pages)} page(s) -> {len(chunks)} chunk(s) of up to {args.chunk_size}")
    print(f"Settings  : subject={args.subject} | grade={args.grade or 'unspecified'} | lang={args.lang} | model={args.model}")
    print(f"Output    : {out_path}")

    if args.dry_run:
        for idx, page_group in enumerate(chunks, start=1):
            slice_bytes = slice_pdf_bytes(reader, page_group)
            mb = len(slice_bytes) / (1024 * 1024)
            print(f"  [dry-run] Chunk {idx}/{len(chunks)}: pages {page_group[0]}-{page_group[-1]} ({len(page_group)} pages, {mb:.2f} MB)")
        return 0

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print(
            "Error: GEMINI_API_KEY environment variable is not set.\n"
            "Export it first: export GEMINI_API_KEY='your-key'",
            file=sys.stderr,
        )
        return 1

    out_path.parent.mkdir(parents=True, exist_ok=True)
    chunks_dir.mkdir(parents=True, exist_ok=True)

    rendered_chunks: list[str] = []
    for idx, page_group in enumerate(chunks, start=1):
        chunk_file = chunks_dir / f"chunk_{page_group[0]:04d}_{page_group[-1]:04d}.md"
        if args.resume and chunk_file.exists() and chunk_file.stat().st_size > 0:
            print(f"  [{idx}/{len(chunks)}] Reusing cached {chunk_file.name}")
            rendered_chunks.append(chunk_file.read_text(encoding="utf-8").strip())
            continue

        slice_bytes = slice_pdf_bytes(reader, page_group)
        mb = len(slice_bytes) / (1024 * 1024)
        print(
            f"  [{idx}/{len(chunks)}] Reading pages {page_group[0]}-{page_group[-1]} "
            f"({mb:.2f} MB) with {args.model}..."
        )
        prompt = build_prompt(
            page_group,
            subject=args.subject,
            grade=args.grade,
            lang=args.lang,
            source_name=pdf_path.name,
        )
        md = call_gemini_vision_pdf(
            slice_bytes,
            prompt,
            model=args.model,
            api_key=api_key,
        )
        chunk_file.write_text(md + "\n", encoding="utf-8")
        rendered_chunks.append(md)

    frontmatter = build_frontmatter(
        source_name=pdf_path.name,
        grade=args.grade,
        subject=args.subject,
        lang=args.lang,
        page_spec=args.pages,
        extracted_pages=selected_pages,
        total_pages=total_pages,
        model=args.model,
    )
    final_md = frontmatter + "\n\n---\n\n".join(rendered_chunks) + "\n"
    out_path.write_text(final_md, encoding="utf-8")

    if not args.keep_chunks:
        for f in chunks_dir.glob("chunk_*.md"):
            f.unlink(missing_ok=True)
        try:
            chunks_dir.rmdir()
        except OSError:
            pass

    print(f"Done! Wrote {len(final_md):,} chars to {out_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

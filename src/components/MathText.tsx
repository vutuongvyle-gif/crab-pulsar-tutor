import type { ReactNode } from "react";
import { InlineMath, BlockMath } from "react-katex";

type Segment = { type: "text" | "inline" | "block" | "codeblock" | "code"; content: string };

function splitByDelimiter(
  input: string,
  regex: RegExp,
  matchType: Exclude<Segment["type"], "text">
): Segment[] {
  const segments: Segment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  regex.lastIndex = 0;
  while ((match = regex.exec(input))) {
    if (match.index > lastIndex) {
      segments.push({ type: "text", content: input.slice(lastIndex, match.index) });
    }
    segments.push({ type: matchType, content: match[1] });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < input.length) {
    segments.push({ type: "text", content: input.slice(lastIndex) });
  }
  return segments;
}

/**
 * A backslash-escaped `\$` (e.g. currency like "\$4 each") must never be treated as a math
 * delimiter — without this, two currency amounts in the same string (`\$4 ... \$5`) would get
 * paired up as one bogus inline-math span. Delimiters only match a bare, unescaped `$`.
 */
function parseMath(input: string): Segment[] {
  // Code is split out first so a `$` inside a code sample is never mistaken for a math delimiter.
  const refine = (segments: Segment[], regex: RegExp, type: Exclude<Segment["type"], "text">) =>
    segments.flatMap((segment) => (segment.type === "text" ? splitByDelimiter(segment.content, regex, type) : [segment]));

  let segments: Segment[] = [{ type: "text", content: input }];
  segments = refine(segments, /```[a-zA-Z]*\n?([\s\S]*?)```/g, "codeblock");
  segments = refine(segments, /`([^`\n]+)`/g, "code");
  segments = refine(segments, /(?<!\\)\$\$([\s\S]+?)(?<!\\)\$\$/g, "block");
  return refine(segments, /(?<!\\)\$([^$\n]+?)(?<!\\)\$/g, "inline");
}

/* Light Python colouring — same palette as the Conditionals/Robot code windows. */
const TOKEN_RE =
  /(#.*$)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|\b(\d+(?:\.\d+)?)\b|\b(if|elif|else|and|or|not|for|in|while|def|return|True|False|None)\b|\b(print|range|len|input|int|str|float)\b/gm;

function highlightCode(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of code.matchAll(TOKEN_RE)) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [text, comment, str, num, keyword] = m;
    const cls = comment
      ? "italic text-slate-400"
      : str
        ? "font-semibold text-emerald-600"
        : num
          ? "font-bold text-amber-600"
          : keyword
            ? "font-bold text-purple-600"
            : "font-semibold text-rose-600";
    out.push(
      <span key={key++} className={cls}>
        {text}
      </span>
    );
    last = m.index + text.length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

/** Unescapes `\$` back to a literal `$` for display in plain-text segments. */
function unescapeCurrency(text: string): string {
  return text.replace(/\\\$/g, "$");
}

/** Renders a string that may contain inline ($...$) or block ($$...$$) KaTeX math. */
export default function MathText({ text, className }: { text: string; className?: string }) {
  const segments = parseMath(text);

  return (
    <span className={`break-words whitespace-normal ${className ?? ""}`}>
      {segments.map((segment, index) => {
        if (segment.type === "block") {
          return (
            <span
              key={index}
              className="my-1 block max-w-full overflow-x-auto overflow-y-hidden py-1 leading-relaxed"
            >
              <BlockMath math={segment.content} />
            </span>
          );
        }
        if (segment.type === "codeblock") {
          // A <span>, not <pre>/<div>, so this stays valid wherever MathText sits inside a <p>.
          return (
            <span
              key={index}
              className="my-2 block max-w-full overflow-x-auto whitespace-pre rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-sm leading-relaxed text-slate-600"
            >
              {highlightCode(segment.content.replace(/^\n+|\s+$/g, ""))}
            </span>
          );
        }
        if (segment.type === "code") {
          return (
            <code
              key={index}
              className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] font-semibold text-purple-700"
            >
              {segment.content}
            </code>
          );
        }
        if (segment.type === "inline") {
          return (
            <span key={index} className="mx-0.5 my-0.5 inline-block align-middle">
              <InlineMath math={segment.content} />
            </span>
          );
        }
        return <span key={index}>{unescapeCurrency(segment.content)}</span>;
      })}
    </span>
  );
}

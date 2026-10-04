import { InlineMath, BlockMath } from "react-katex";

type Segment = { type: "text" | "inline" | "block"; content: string };

function splitByDelimiter(
  input: string,
  regex: RegExp,
  matchType: "inline" | "block"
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

function parseMath(input: string): Segment[] {
  const blockSplit = splitByDelimiter(input, /\$\$([\s\S]+?)\$\$/g, "block");

  return blockSplit.flatMap((segment) =>
    segment.type === "text"
      ? splitByDelimiter(segment.content, /\$([^$\n]+?)\$/g, "inline")
      : [segment]
  );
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
        if (segment.type === "inline") {
          return (
            <span key={index} className="mx-0.5 my-0.5 inline-block align-middle">
              <InlineMath math={segment.content} />
            </span>
          );
        }
        return <span key={index}>{segment.content}</span>;
      })}
    </span>
  );
}

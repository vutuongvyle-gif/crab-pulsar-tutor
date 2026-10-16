/**
 * Self-check grading for bank exercises brought into the interactive Practice stage (see
 * LessonSession.tsx). Many bank `answerKey` values are full sentences or multi-part construction
 * steps (e.g. "Draw a line segment AB = 4cm...") that can't be matched reliably against free-text
 * input, so only a conservative subset of exercises is treated as auto-gradable at all.
 */

function stripMathWrappers(value: string): string {
  return value
    .replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/\$/g, "")
    .trim();
}

function isShortAnswer(value: string): boolean {
  if (/^[A-D]$/i.test(value)) return true;
  if (value.length === 0 || value.length > 15) return false;
  return /^-?\d+(\.\d+)?\s?[a-zA-Z°²³%^]{0,8}$/.test(value);
}

/**
 * True when `answerKey` is a single short numeric/unit value, an A-D multiple-choice letter, or a
 * handful of comma-separated short alternatives — the only shapes `answersMatch` below can grade
 * without false negatives. Excludes algebraic expressions, construction steps, and prose answers.
 */
export function isAutoGradable(answerKeyRaw: string): boolean {
  const clean = stripMathWrappers(answerKeyRaw);
  const alternatives = clean
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  if (alternatives.length === 0 || alternatives.length > 3) return false;
  return alternatives.every(isShortAnswer);
}

function normalize(value: string): string {
  return stripMathWrappers(value)
    .toLowerCase()
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/\s+/g, "");
}

function leadingNumber(value: string): string | null {
  const m = value.match(/^-?\d+(\.\d+)?/);
  return m ? m[0] : null;
}

/** Whether `given` (free-text student input) matches `expected` (the bank exercise's answerKey),
 *  tolerating whitespace/case/LaTeX-wrapper differences and a bare number against a value+unit
 *  answer key (e.g. student types "16" for answerKey "16 cm"). */
export function answersMatch(expected: string, given: string): boolean {
  const alternatives = stripMathWrappers(expected)
    .split(",")
    .map((part) => normalize(part))
    .filter(Boolean);
  const normalizedGiven = normalize(given);
  if (normalizedGiven.length === 0) return false;
  return alternatives.some((alt) => {
    if (alt === normalizedGiven) return true;
    const altNum = leadingNumber(alt);
    const givenNum = leadingNumber(normalizedGiven);
    return altNum !== null && givenNum !== null && altNum === givenNum;
  });
}

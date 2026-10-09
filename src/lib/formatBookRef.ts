import type { BookRef } from "@/data/curriculum_exercises";

/**
 * Renders a BookRef as `{bookTitle} • Unit {unitNumber}: {unitTitle} (p. {page})`,
 * omitting the unit and/or page segments when the source data doesn't have them
 * (e.g. "St Math Start Right" has no unit numbering).
 */
export function formatBookRefLabel(bookRef: BookRef): string {
  const unitLabel = bookRef.unitTitle
    ? bookRef.unitNumber != null
      ? `Unit ${bookRef.unitNumber}: ${bookRef.unitTitle}`
      : bookRef.unitTitle
    : null;
  const pageLabel = bookRef.page != null ? `(p. ${bookRef.page})` : null;

  return [bookRef.bookTitle, unitLabel, pageLabel].filter(Boolean).join(" • ");
}

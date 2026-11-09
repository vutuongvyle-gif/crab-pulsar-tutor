"use client";

import { Download, FileText, Printer } from "lucide-react";
import { translate } from "@/lib/i18n";
import type { PrintableResource } from "@/types/curriculum";
import type { Locale } from "@/store/localeStore";

const BUTTON =
  "inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300";

/**
 * "Printable practice" — PDF worksheets that open in a new tab. Pass `showTeacher` only from the
 * parent/teacher view: teacher-audience files (answer keys) are filtered out otherwise.
 */
export default function PrintableResources({
  resources,
  locale,
  showTeacher = false,
}: {
  resources: PrintableResource[];
  locale: Locale;
  showTeacher?: boolean;
}) {
  const visible = resources.filter((r) => showTeacher || r.audience === "student");
  if (visible.length === 0) return null;

  return (
    <section aria-labelledby="printables-heading" className="space-y-3">
      <div>
        <h2 id="printables-heading" className="flex items-center gap-2 font-semibold text-slate-800">
          <FileText className="h-4 w-4 text-sky-600" aria-hidden /> {translate("printablesTitle", locale)}
        </h2>
        {!showTeacher && <p className="mt-1 text-sm text-slate-600">{translate("printablesIntro", locale)}</p>}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {visible.map((r) => (
          <article
            key={r.href}
            className={`flex flex-col rounded-2xl border p-5 ${
              r.audience === "teacher" ? "border-violet-200 bg-violet-50/60" : "border-slate-200 bg-white"
            }`}
          >
            {r.audience === "teacher" && (
              <span className="mb-2 w-fit rounded-full bg-violet-200 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-violet-900">
                {translate("printablesTeacherOnly", locale)}
              </span>
            )}
            <h3 className="font-semibold text-slate-900">{r.title}</h3>
            <p className="mt-0.5 text-xs text-slate-600">
              PDF · A4 · {r.pages} {translate(r.pages === 1 ? "printablesPage" : "printablesPages", locale)} · {r.fileSizeKb} KB
            </p>
            {r.summary && <p className="mt-3 text-sm font-medium text-slate-800">{r.summary}</p>}
            {r.contents && r.contents.length > 0 && (
              <ul className="mt-2 space-y-0.5 text-sm text-slate-700">
                {r.contents.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={r.href}
                download
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${r.linkText}, ${r.fileSizeKb} KB`}
                className={`${BUTTON} bg-sky-600 text-white hover:bg-sky-700`}
              >
                <Download className="h-4 w-4" aria-hidden />
                {translate("printablesDownload", locale)}
                <span className="font-normal opacity-90">({r.fileSizeKb} KB)</span>
              </a>
              {r.printable && (
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={translate("printablesPrintHint", locale)}
                  aria-label={`${translate("printablesPrint", locale)} ${r.title} (${translate("printablesPrintHint", locale)})`}
                  className={`${BUTTON} border-2 border-slate-300 bg-white text-slate-800 hover:bg-slate-50`}
                >
                  <Printer className="h-4 w-4" aria-hidden />
                  {translate("printablesPrint", locale)}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

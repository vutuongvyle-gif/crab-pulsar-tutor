"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, FlaskConical, Maximize2, Rocket } from "lucide-react";
import MathText from "@/components/MathText";
import { translate } from "@/lib/i18n";
import { virtualLabUrl } from "@/lib/virtualLab";
import type { VirtualLab } from "@/types/curriculum";
import type { Locale } from "@/store/localeStore";

const MIN_HEIGHT = 900;
const FRAME_BORDERS = 2;

/**
 * Student-facing virtual lab: the self-contained HTML lab in an iframe (reloaded in the new
 * language when the Language Switcher changes), its missions (tasks only — the expected results
 * are teacher-only), and extension simulators. Expects an already-localized lab (localizeLesson).
 */
export default function VirtualLabSection({
  lab,
  locale,
  onEngaged,
}: {
  lab: VirtualLab;
  locale: Locale;
  /** Called once the lab reports real interaction (it posts `{ type: "sim-engaged" }` to its parent). */
  onEngaged?: () => void;
}) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(MIN_HEIGHT);
  const src = virtualLabUrl(lab, locale);

  // The lab is a same-origin page that tells us when the student has really used it. Only trust
  // messages that come from our own iframe, on our own origin.
  useEffect(() => {
    if (!onEngaged) return;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.source !== frameRef.current?.contentWindow) return;
      if (event.data && typeof event.data === "object" && event.data.type === "sim-engaged") onEngaged();
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onEngaged]);

  // The lab is same-origin, so the frame can grow to fit it instead of scrolling inside the page.
  // If its document can't be read for any reason, the frame just keeps MIN_HEIGHT and scrolls.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let observer: ResizeObserver | null = null;
    const fit = () => {
      const doc = frame.contentDocument;
      // + FRAME_BORDERS: the frame's own 1px borders, so content that exactly fits doesn't scroll.
      if (doc?.documentElement) setHeight(Math.max(MIN_HEIGHT, Math.ceil(doc.documentElement.scrollHeight) + FRAME_BORDERS));
    };
    const onLoad = () => {
      observer?.disconnect();
      try {
        fit();
        const win = frame.contentWindow as (Window & typeof globalThis) | null;
        const body = frame.contentDocument?.body;
        if (win?.ResizeObserver && body) {
          observer = new win.ResizeObserver(fit);
          observer.observe(body);
        }
      } catch {
        // Not readable (e.g. served from another origin): keep the fixed height.
      }
    };
    frame.addEventListener("load", onLoad);
    // The lab may already have loaded before this effect ran (e.g. from cache).
    if (frame.contentDocument?.readyState === "complete") onLoad();
    return () => {
      frame.removeEventListener("load", onLoad);
      observer?.disconnect();
    };
  }, []);

  return (
    <section aria-labelledby="virtual-lab-heading" className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 id="virtual-lab-heading" className="flex items-center gap-2 font-semibold text-slate-800">
            <FlaskConical className="h-4 w-4 text-sky-600" aria-hidden /> {translate("virtualLabTitle", locale)}
          </h2>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            <Maximize2 className="h-4 w-4" aria-hidden /> {translate("virtualLabFullScreen", locale)}
          </a>
        </div>
        <iframe
          ref={frameRef}
          src={src}
          title={translate("virtualLabTitle", locale)}
          style={{ height }}
          className="block w-full rounded-xl border border-slate-200 bg-slate-50"
        />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="mb-2 font-semibold text-slate-800">{translate("virtualLabMissions", locale)}</h3>
        <ol className="list-inside list-decimal space-y-1.5 text-sm text-slate-700">
          {lab.missions.map((m) => (
            <li key={m.id}>
              <MathText text={m.task} />
            </li>
          ))}
        </ol>
        {lab.assumptions && <p className="mt-3 text-xs text-slate-600">{lab.assumptions}</p>}
      </div>

      {lab.extensions.map((x) => (
        <div key={x.url} className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <p className="mb-1 flex items-center gap-2 font-semibold text-amber-900">
            <Rocket className="h-4 w-4" aria-hidden /> {translate("virtualLabExtension", locale)}
          </p>
          <a
            href={x.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-sky-800 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {x.name} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
          <p className="mt-1 text-sm text-amber-900">{x.note}</p>
        </div>
      ))}
    </section>
  );
}

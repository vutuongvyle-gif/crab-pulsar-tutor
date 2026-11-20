"use client";

import { useEffect, useState } from "react";
import { ExternalLink, FlaskConical } from "lucide-react";
import type { Simulator } from "@/types/curriculum";
import type { Locale } from "@/store/localeStore";

/**
 * External simulators link out (Vietnamese-locale URL when available); custom ones are still to be
 * built. When `onEngaged` is given, the student must open the simulator and tick every task as done
 * before it fires. We cannot see inside someone else's site, so this is a soft, honour-system check.
 */
export default function SimulatorCard({
  simulator,
  locale,
  onEngaged,
}: {
  simulator: Simulator;
  locale: Locale;
  onEngaged?: () => void;
}) {
  const href = locale === "vi" && simulator.urlVi ? simulator.urlVi : simulator.url;
  const isExternal = simulator.kind === "external" && Boolean(href);
  const [opened, setOpened] = useState(false);
  const [done, setDone] = useState<Set<number>>(new Set());
  const gated = Boolean(onEngaged) && isExternal;

  useEffect(() => {
    if (gated && opened && done.size >= simulator.tasks.length) onEngaged?.();
  }, [gated, opened, done, simulator.tasks.length, onEngaged]);

  function toggle(i: number) {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  return (
    <div className="rounded-2xl border border-violet-200 bg-violet-50/60 p-5">
      <p className="mb-1 flex items-center gap-2 font-semibold text-slate-800">
        <FlaskConical className="h-4 w-4 text-violet-600" /> {locale === "vi" ? "Mô phỏng" : "Simulator"}: {simulator.name}
      </p>
      <p className="mb-3 text-xs text-slate-500">{simulator.platform}</p>

      {simulator.tasks.length > 0 &&
        (gated ? (
          <ul className="mb-3 space-y-1.5 text-sm leading-relaxed text-slate-700">
            {simulator.tasks.map((task, i) => (
              <li key={task}>
                <label className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={done.has(i)}
                    disabled={!opened}
                    onChange={() => toggle(i)}
                  />
                  <span>
                    {task} <span className="text-xs text-slate-500">({locale === "vi" ? "Mình đã làm xong" : "I did this"})</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        ) : (
          <ol className="mb-3 list-inside list-decimal space-y-1 text-sm leading-relaxed text-slate-700">
            {simulator.tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ol>
        ))}

      {isExternal ? (
        <a
          href={href!}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpened(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
        >
          {locale === "vi" ? "Mở mô phỏng" : "Open simulator"} <ExternalLink className="h-4 w-4" />
        </a>
      ) : (
        <p className="inline-block rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-slate-500">
          {locale === "vi" ? "Mô phỏng sắp ra mắt" : "Simulator coming soon"}
        </p>
      )}
      {gated && !opened && (
        <p className="mt-2 text-xs text-slate-500">
          {locale === "vi"
            ? "Hãy mở mô phỏng trước, rồi đánh dấu các nhiệm vụ."
            : "Open the simulator first, then tick the tasks."}
        </p>
      )}
      {simulator.note && isExternal && <p className="mt-2 text-xs text-slate-500">{simulator.note}</p>}
    </div>
  );
}

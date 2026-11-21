import type { VirtualLab } from "@/types/curriculum";
import type { Locale } from "@/store/localeStore";

/** The lab's URL for `locale` — the self-contained lab reads `?lang=en|vi` on load. A `src` may
 *  already carry its own query (e.g. `?mode=mars`), so `lang` is appended with `&` then. */
export function virtualLabUrl(lab: VirtualLab, locale: Locale): string {
  return `${lab.src}${lab.src.includes("?") ? "&" : "?"}lang=${locale}`;
}

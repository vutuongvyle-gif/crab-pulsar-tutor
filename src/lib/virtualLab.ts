import type { VirtualLab } from "@/types/curriculum";
import type { Locale } from "@/store/localeStore";

/** The lab's URL for `locale` — the self-contained lab reads `?lang=en|vi` on load. */
export function virtualLabUrl(lab: VirtualLab, locale: Locale): string {
  return `${lab.src}?lang=${locale}`;
}

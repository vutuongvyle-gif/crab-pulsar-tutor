import type { MetadataRoute } from "next";

/**
 * A single manifest serves every installable platform — there's no per-device manifest in the
 * web app manifest spec. What differs across Samsung tablets / Chromebooks / macOS / Windows is
 * just which of these standard fields each OS actually reads:
 *  - `icons` (192/512 "any" + a 512 "maskable") covers Android/Chromebook adaptive icons.
 *  - `display_override` adds desktop window-chrome support (Windows/macOS/Chromebook) while
 *    `display: "standalone"` is the fallback everywhere else.
 *  - `orientation: "any"` lets a tablet rotate freely instead of locking to portrait.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Crab Pulsar Tutor",
    short_name: "Crab Pulsar",
    description: "Auckland Mind, Global Edge — Year 7 Dual-Curriculum Quest for Steve.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    display_override: ["window-controls-overlay", "standalone", "minimal-ui"],
    orientation: "any",
    background_color: "#f8fafc",
    theme_color: "#0284c7",
    lang: "en-NZ",
    categories: ["education", "kids"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

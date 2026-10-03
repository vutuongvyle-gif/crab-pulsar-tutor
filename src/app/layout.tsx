import type { Metadata, Viewport } from "next";
import "./globals.css";
import "katex/dist/katex.min.css";
import "mafs/core.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Crab Pulsar Tutor",
  description: "Auckland Mind, Global Edge — Year 7 Dual-Curriculum Quest for Steve, Year 7, Auckland NZ.",
  icons: {
    icon: [{ url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  // macOS/iPadOS Safari don't read the web manifest for "add to dock" — these meta tags are
  // what makes it behave like an installed app there instead of just a bookmark.
  appleWebApp: {
    capable: true,
    title: "Crab Pulsar Tutor",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#0284c7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <div className="mx-auto flex min-h-screen max-w-6xl">
          <Sidebar />
          <main className="min-w-0 flex-1 px-4 py-6 sm:px-8">{children}</main>
        </div>
      </body>
    </html>
  );
}

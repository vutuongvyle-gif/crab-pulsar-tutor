"use client";

import { useRef } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { useT } from "@/lib/i18n";
import type { LessonImage } from "@/types/curriculum";

/**
 * A responsive lesson diagram. Clicking (or Enter/Space on) it opens a full-size view in a native
 * <dialog> — Esc or the Close button dismisses it and focus returns to the picture.
 * Expects an already-localized image (see localizeLesson).
 */
export default function LessonFigure({ image, className }: { image: LessonImage; className?: string }) {
  const t = useT();
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <figure className={className}>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`${t("figureZoom")}: ${image.alt}`}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-200 bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
      >
        <Image src={image.src} alt={image.alt} width={800} height={460} unoptimized className="h-auto w-full max-w-full" />
        <span
          aria-hidden
          className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 text-slate-700 shadow transition group-hover:bg-sky-100 group-focus-visible:bg-sky-100"
        >
          <ZoomIn className="h-4 w-4" />
        </span>
      </button>
      <dialog
        ref={dialogRef}
        aria-label={image.alt}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        className="m-auto w-[min(96vw,1100px)] max-w-none rounded-2xl bg-white p-3 shadow-2xl backdrop:bg-slate-900/70"
      >
        <div className="mb-2 flex justify-end">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-800 hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
          >
            <X className="h-4 w-4" aria-hidden /> {t("figureClose")}
          </button>
        </div>
        <Image src={image.src} alt={image.alt} width={800} height={460} unoptimized className="h-auto w-full" />
      </dialog>
    </figure>
  );
}

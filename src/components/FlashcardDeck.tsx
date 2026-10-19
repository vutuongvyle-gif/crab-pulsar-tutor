"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
import MathText from "./MathText";
import { useT } from "@/lib/i18n";
import type { FlashcardItem } from "@/types/curriculum";

function FlashCard({
  item,
  flipped,
  onToggle,
}: {
  item: FlashcardItem;
  flipped: boolean;
  onToggle: () => void;
}) {
  const t = useT();
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label="Flashcard. Press space or click to flip."
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          onToggle();
        }
      }}
      className="group h-56 w-full cursor-pointer select-none outline-none [perspective:1200px]"
    >
      <div
        className={`relative h-full w-full rounded-2xl shadow-md transition-transform duration-500 [transform-style:preserve-3d] group-focus-visible:ring-2 group-focus-visible:ring-sky-400 ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-6 text-center [backface-visibility:hidden]">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">{t("flashcardFront")}</span>
          <div className="text-lg font-semibold text-slate-800">
            <MathText text={item.front} />
          </div>
          <span className="mt-2 flex items-center gap-1 text-xs text-slate-400">
            <RotateCw className="h-3.5 w-3.5" /> {t("flashcardFlipHint")}
          </span>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl border border-sky-300 bg-sky-50 p-6 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="text-xs font-semibold uppercase tracking-wide text-sky-500">{t("flashcardBack")}</span>
          <div className="text-base font-medium text-sky-900">
            <MathText text={item.back} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FlashcardDeck({
  cards,
  onReviewed,
  initialIndex = 0,
  onIndexChange,
}: {
  cards: FlashcardItem[];
  onReviewed?: (id: string) => void;
  /** Card to resume on after a disconnect. */
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
}) {
  const [index, setIndex] = useState(initialIndex < cards.length ? initialIndex : 0);
  const [flipped, setFlipped] = useState(false);
  const t = useT();

  if (cards.length === 0) {
    return <p className="text-sm text-slate-500">{t("flashcardNoneForLesson")}</p>;
  }

  function go(delta: number) {
    const next = (index + delta + cards.length) % cards.length;
    setFlipped(false);
    setIndex(next);
    onIndexChange?.(next);
  }

  function toggle() {
    const next = !flipped;
    setFlipped(next);
    if (next) onReviewed?.(cards[index].id);
  }

  return (
    <div>
      <FlashCard item={cards[index]} flipped={flipped} onToggle={toggle} />
      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => go(-1)}
          className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          <ChevronLeft className="h-4 w-4" /> {t("flashcardPrevious")}
        </button>
        <span className="text-sm text-slate-500">
          {t("flashcardCardOf")} {index + 1} {t("quizOf")} {cards.length}
        </span>
        <button
          type="button"
          onClick={() => go(1)}
          className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          {t("flashcardNext")} <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

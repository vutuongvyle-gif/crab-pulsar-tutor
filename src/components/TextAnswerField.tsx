"use client";

import MathText from "./MathText";
import type { TextAnswerItem } from "@/types/curriculum";

export default function TextAnswerField({
  item,
  index,
  value,
  onChange,
}: {
  item: TextAnswerItem;
  index: number;
  value: string;
  onChange: (value: string) => void;
}) {
  const inputId = `answer-${item.id}`;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-slate-800">
        <span className="mr-1.5 text-slate-400">{index + 1}.</span>
        <MathText text={item.prompt} />
      </label>
      {item.multiline ? (
        <textarea
          id={inputId}
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={item.placeholder}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
        />
      ) : (
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={item.placeholder}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
        />
      )}
    </div>
  );
}

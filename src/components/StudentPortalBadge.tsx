"use client";

import { Flame, Zap } from "lucide-react";
import { useProgressStore } from "@/store/progressStore";
import { computeStreak, computeXP } from "@/lib/progress";

export default function StudentPortalBadge() {
  const attempts = useProgressStore((s) => s.attempts);
  const streak = computeStreak(attempts);
  const xp = computeXP(attempts);

  return (
    <div className="mt-3 flex items-center gap-3 text-sm font-medium text-amber-200">
      <span className="flex items-center gap-1">
        <Flame className="h-4 w-4 text-orange-400" /> {streak} day{streak === 1 ? "" : "s"}
      </span>
      <span className="text-slate-500">·</span>
      <span className="flex items-center gap-1">
        <Zap className="h-4 w-4 text-amber-300" /> {xp.toLocaleString("en-NZ")} XP
      </span>
    </div>
  );
}

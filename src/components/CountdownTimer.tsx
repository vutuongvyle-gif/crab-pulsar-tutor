"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Coffee } from "lucide-react";

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export default function CountdownTimer({
  minutes = 5,
  onComplete,
}: {
  minutes?: number;
  onComplete?: () => void;
}) {
  const totalSeconds = minutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [running, setRunning] = useState(true);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [running, secondsLeft]);

  useEffect(() => {
    if (secondsLeft === 0 && !completedRef.current) {
      completedRef.current = true;
      onComplete?.();
    }
  }, [secondsLeft, onComplete]);

  const progress = 1 - secondsLeft / totalSeconds;
  const circumference = 2 * Math.PI * 54;

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-sky-600">
        <Coffee className="h-4 w-4" /> Break Time
      </div>
      <div className="relative h-32 w-32">
        <svg viewBox="0 0 120 120" className="h-32 w-32 -rotate-90">
          <circle cx="60" cy="60" r="54" strokeWidth="10" className="fill-none stroke-slate-100" />
          <circle
            cx="60"
            cy="60"
            r="54"
            strokeWidth="10"
            strokeLinecap="round"
            className="fill-none stroke-sky-500 transition-all duration-1000 ease-linear"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold tabular-nums text-slate-800">
          {formatTime(secondsLeft)}
        </div>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          disabled={secondsLeft === 0}
          className="flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
        >
          {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {running ? "Pause" : "Resume"}
        </button>
        <button
          type="button"
          onClick={() => {
            completedRef.current = false;
            setSecondsLeft(totalSeconds);
            setRunning(true);
          }}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
        >
          <RotateCcw className="h-4 w-4" /> Reset
        </button>
      </div>
      {secondsLeft > 0 ? (
        <p className="text-sm font-medium text-sky-700">💧 Drink some water and rest your eyes for a moment!</p>
      ) : (
        <p className="text-sm font-medium text-green-600">Break&apos;s over — let&apos;s get back to it! 💪</p>
      )}
    </div>
  );
}

"use client";

import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { Eraser, PenLine } from "lucide-react";

const STROKE_COLORS = ["#0f172a", "#2563eb", "#dc2626", "#16a34a"];

export interface ScratchpadHandle {
  /** A PNG data URL snapshot of the canvas, or null if nothing has been drawn. */
  getSnapshot: () => string | null;
}

const Scratchpad = forwardRef<ScratchpadHandle>(function Scratchpad(_props, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const hasDrawn = useRef(false);
  const [color, setColor] = useState(STROKE_COLORS[0]);

  useImperativeHandle(ref, () => ({
    getSnapshot: () => (hasDrawn.current ? (canvasRef.current?.toDataURL("image/png") ?? null) : null),
  }));

  function getContext() {
    const canvas = canvasRef.current;
    return canvas?.getContext("2d") ?? null;
  }

  function pointFromEvent(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    canvasRef.current?.setPointerCapture(e.pointerId);
    drawing.current = true;
    lastPoint.current = pointFromEvent(e);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const ctx = getContext();
    const point = pointFromEvent(e);
    if (!ctx || !lastPoint.current) return;

    // Stylus input (Samsung S Pen, Apple Pencil, etc.) reports real pressure; mouse/touch report
    // 0, so fall back to a comfortable fixed width for those.
    const pressure = e.pressure > 0 ? e.pressure : 0.5;
    hasDrawn.current = true;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2 + pressure * 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    lastPoint.current = point;
  }

  function handlePointerUp() {
    drawing.current = false;
    lastPoint.current = null;
  }

  function handleClear() {
    const canvas = canvasRef.current;
    const ctx = getContext();
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasDrawn.current = false;
  }

  return (
    <div className="print:hidden rounded-2xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="flex items-center gap-2 font-semibold text-slate-800">
          <PenLine className="h-4 w-4 text-sky-600" /> Scratchpad
        </p>
        <div className="flex items-center gap-2">
          {STROKE_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Use ${c} pen`}
              onClick={() => setColor(c)}
              className={`flex h-9 w-9 items-center justify-center rounded-full border-2 ${color === c ? "border-slate-500" : "border-transparent"}`}
            >
              <span className="h-5 w-5 rounded-full" style={{ backgroundColor: c }} />
            </button>
          ))}
          <button
            type="button"
            onClick={handleClear}
            className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <Eraser className="h-3.5 w-3.5" /> Clear
          </button>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        width={760}
        height={260}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="w-full touch-none rounded-xl border border-dashed border-slate-300 bg-slate-50"
      />
      <p className="mt-2 text-xs text-slate-400">
        Use your mouse, finger, or stylus to jot down working — a snapshot is saved with this session so it can be
        reviewed later in the Weekly Archive.
      </p>
    </div>
  );
});

export default Scratchpad;

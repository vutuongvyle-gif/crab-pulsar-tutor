"use client";

import { useState } from "react";
import { useT } from "@/lib/i18n";
import type { BedmasStaircaseVisual } from "@/types/curriculum";

const STEP_COLORS = [
  { fill: "#fef3c7", stroke: "#d97706", text: "#92400e" }, // Brackets — amber
  { fill: "#ede9fe", stroke: "#7c3aed", text: "#5b21b6" }, // Exponents — violet
  { fill: "#e0f2fe", stroke: "#0284c7", text: "#075985" }, // × ÷ — sky
  { fill: "#d1fae5", stroke: "#059669", text: "#065f46" }, // + − — emerald
];

const STEP_WIDTH = 170;
const STEP_HEIGHT = 56;
const STEP_X_OFFSET = 36;
const STEP_Y_OFFSET = 44;

export default function OperationsStaircase({ visual }: { visual: BedmasStaircaseVisual }) {
  const [activeStep, setActiveStep] = useState(0);
  const { steps, expression } = visual;
  const t = useT();

  const svgWidth = STEP_X_OFFSET * (steps.length - 1) + STEP_WIDTH + 20;
  const svgHeight = STEP_Y_OFFSET * (steps.length - 1) + STEP_HEIGHT + 20;

  return (
    <div>
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="w-full"
        style={{ maxWidth: 560 }}
        role="img"
        aria-label="BEDMAS operations staircase"
      >
        {steps.map((step, i) => {
          const x = 10 + i * STEP_X_OFFSET;
          const y = 10 + i * STEP_Y_OFFSET;
          const colors = STEP_COLORS[i % STEP_COLORS.length];
          const active = i === activeStep;

          return (
            <g
              key={step.label}
              onClick={() => setActiveStep(i)}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-pressed={active}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveStep(i);
                }
              }}
            >
              <rect
                x={x}
                y={y}
                width={STEP_WIDTH}
                height={STEP_HEIGHT}
                rx={12}
                fill={colors.fill}
                stroke={colors.stroke}
                strokeWidth={active ? 3 : 1.5}
              />
              <text x={x + 14} y={y + 23} fontSize={12} fontWeight={700} fill={colors.text}>
                {i + 1}. {step.label}
              </text>
              <text x={x + 14} y={y + 42} fontSize={15} fontWeight={700} fill={colors.text}>
                {step.symbol}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm">
        <p className="font-semibold text-slate-700">{t("bedmasWorkedExample")} {expression}</p>
        <p className="mt-1 text-slate-600">
          {t("bedmasStep")} {activeStep + 1} — {steps[activeStep].note} →{" "}
          <span className="font-semibold">{steps[activeStep].expressionAfter}</span>
        </p>
      </div>
      <p className="mt-1 text-xs text-slate-400">{t("bedmasClickHint")}</p>
    </div>
  );
}

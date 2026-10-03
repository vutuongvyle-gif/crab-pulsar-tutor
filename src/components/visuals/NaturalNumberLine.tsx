"use client";

import { Coordinates, Mafs, Point, Text, Theme } from "mafs";

export default function NaturalNumberLine({
  max,
  highlighted,
  caption,
}: {
  max: number;
  highlighted: number[];
  caption?: string;
}) {
  const highlightedSet = new Set(highlighted);
  const ticks = Array.from({ length: max + 1 }, (_, i) => i);

  return (
    <div>
      <Mafs height={140} viewBox={{ x: [-0.5, max + 0.5], y: [-1.2, 1.2] }} pan={false} zoom={false}>
        <Coordinates.Cartesian xAxis={{ lines: 1, labels: false }} yAxis={false} subdivisions={false} />
        {ticks.map((n) => (
          <Point key={n} x={n} y={0} color={highlightedSet.has(n) ? Theme.blue : Theme.foreground} />
        ))}
        {ticks.map((n) => (
          <Text key={`label-${n}`} x={n} y={0} attach="s" attachDistance={14} size={14}>
            {String(n)}
          </Text>
        ))}
      </Mafs>
      {caption && <p className="mt-2 text-center text-xs text-slate-500">{caption}</p>}
    </div>
  );
}

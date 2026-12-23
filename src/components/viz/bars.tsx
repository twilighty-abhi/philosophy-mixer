"use client";

import { C, Frame } from "./shared";

export type BarGroup = { label: string; values: number[] };

/** Grouped bar chart for small tables of percentages. Values are 0 to 100. */
export function GroupedBars({
  title,
  caption,
  series,
  groups,
  unit = "%",
  max = 100,
}: {
  title: string;
  caption?: string;
  series: string[];
  groups: BarGroup[];
  unit?: string;
  max?: number;
}) {
  const W = 640;
  const H = 250;
  const PAD = { l: 40, r: 10, t: 14, b: 40 };
  const colours = [C.a, C.b, C.good];
  const gw = (W - PAD.l - PAD.r) / groups.length;
  const bw = Math.min(54, (gw - 28) / series.length);
  const y = (v: number) => PAD.t + (1 - v / max) * (H - PAD.t - PAD.b);
  const summary = groups.map((g) => `${g.label}: ${g.values.map((v, i) => `${series[i]} ${v}${unit}`).join(", ")}`).join(". ");
  return (
    <Frame title={title} caption={caption}>
      <div className="flex flex-wrap gap-4 text-sm">
        {series.map((s, i) => (
          <span key={s} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: colours[i] }} />
            {s}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label={summary}>
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g * max)} y2={y(g * max)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g * max) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {Math.round(g * max)}
              {unit}
            </text>
          </g>
        ))}
        {groups.map((g, gi) => {
          const cx = PAD.l + gw * gi + gw / 2;
          const x0 = cx - (bw * series.length) / 2;
          return (
            <g key={g.label}>
              {g.values.map((v, i) => (
                <g key={i}>
                  <rect x={x0 + i * bw + 2} y={y(v)} width={bw - 4} height={H - PAD.b - y(v)} fill={colours[i]} rx="3" />
                  <text x={x0 + i * bw + bw / 2} y={y(v) - 5} textAnchor="middle" fontSize="12" fill="currentColor">
                    {v}
                    {unit}
                  </text>
                </g>
              ))}
              <text x={cx} y={H - 16} textAnchor="middle" fontSize="12" fill="currentColor">
                {g.label}
              </text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}

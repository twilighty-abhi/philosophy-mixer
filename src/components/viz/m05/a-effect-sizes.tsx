"use client";

import { C, Frame } from "../shared";

type Row = { label: string; value: number; group?: string };

/**
 * Horizontal bars for effect sizes (such as d) that can be negative. Values come from the lesson's
 * settings, which must use numbers from the research brief.
 */
export function EmotionEffectSizes({
  title,
  caption,
  rows,
  min = -0.4,
  max = 0.6,
  unit = "d",
}: {
  title: string;
  caption?: string;
  rows: Row[];
  min?: number;
  max?: number;
  unit?: string;
}) {
  const W = 640;
  const L = 250;
  const R = 50;
  const rowH = 34;
  const top = 26;
  const H = top + rows.length * rowH + 10;
  const x = (v: number) => L + ((v - min) / (max - min)) * (W - L - R);
  const ticks: number[] = [];
  for (let t = Math.ceil(min * 10) / 10; t <= max + 1e-9; t += 0.2) ticks.push(Math.round(t * 10) / 10);
  const fmt = (v: number) => (v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2));
  const summary = rows.map((r) => `${r.label}: ${unit} = ${r.value.toFixed(2)}`).join("; ");

  return (
    <Frame title={title} caption={caption}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={summary}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={top - 6} y2={H - 6} stroke={t === 0 ? C.soft : C.grid} strokeWidth={t === 0 ? 1.5 : 1} />
            <text x={x(t)} y={top - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {t === 0 ? "0" : t.toFixed(1)}
            </text>
          </g>
        ))}
        {rows.map((r, i) => {
          const y = top + i * rowH + 6;
          const sub = !!r.group;
          const x0 = x(Math.min(0, r.value));
          const w = Math.abs(x(r.value) - x(0));
          return (
            <g key={r.label}>
              <text x={sub ? 22 : 6} y={y + 15} fontSize={sub ? 12 : 13} fill={sub ? C.soft : "currentColor"} fontWeight={sub ? 400 : 600}>
                {r.label}
              </text>
              <rect x={x0} y={y} width={Math.max(w, 1.5)} height={rowH - 12} rx="3" fill={r.value < 0 ? C.bad : sub ? C.b : C.a} opacity={sub ? 0.85 : 1} />
              <text
                x={r.value < 0 ? x(r.value) - 6 : x(r.value) + 6}
                y={y + 15}
                textAnchor={r.value < 0 ? "end" : "start"}
                fontSize="12"
                fill="currentColor"
              >
                {fmt(r.value)}
              </text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}

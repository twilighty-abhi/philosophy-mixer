"use client";

import { C, Frame } from "../shared";

// Horizontal range bars for published results reported as ranges (for example "4% to 18%").
type Row = { label: string; lo: number; hi: number; detail?: string };

const DEFAULT_ROWS: Row[] = [
  { label: "How much a person desires others in general", lo: 4, hi: 18, detail: "the \"actor\" part" },
  { label: "How much a person is desired by others in general", lo: 7, hi: 27, detail: "the \"partner\" part" },
  { label: "Unique chemistry between two particular people", lo: 0, hi: 0, detail: "the \"relationship\" part" },
];

export function AttractionPredictabilityRanges({
  title = "How much of romantic desire could 100+ self-report measures predict? (Joel, Eastwick and Finkel 2017)",
  caption = "Ranges of variance predicted by machine-learning models across two speed-dating studies. The models predicted a modest share of each person's general tendencies and none of the pair-specific part.",
  rows = DEFAULT_ROWS,
  max = 30,
}: {
  title?: string;
  caption?: string;
  rows?: Row[];
  max?: number;
}) {
  const W = 640;
  const rowH = 62;
  const PAD = { l: 16, r: 24, t: 10, b: 30 };
  const H = PAD.t + rows.length * rowH + PAD.b;
  const x = (v: number) => PAD.l + (v / max) * (W - PAD.l - PAD.r);
  const ticks = Array.from({ length: Math.floor(max / 5) + 1 }, (_, i) => i * 5);
  return (
    <Frame title={title} caption={caption}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={rows.map((r) => `${r.label}: ${r.hi === 0 ? "none predicted" : `${r.lo}% to ${r.hi}% predicted`}`).join(". ")}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <text x={x(t)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {t}%
            </text>
          </g>
        ))}
        {rows.map((r, i) => {
          const top = PAD.t + i * rowH;
          const none = r.hi === 0;
          return (
            <g key={r.label}>
              <text x={PAD.l} y={top + 16} fontSize="13" fill="currentColor">
                {r.label}
                {r.detail && (
                  <tspan fill={C.soft} fontSize="11">
                    {" "}
                    ({r.detail})
                  </tspan>
                )}
              </text>
              {none ? (
                <>
                  <circle cx={x(0)} cy={top + 36} r={6} fill={C.bad} />
                  <text x={x(0) + 14} y={top + 40} fontSize="12" fill={C.bad}>
                    none predicted
                  </text>
                </>
              ) : (
                <>
                  <rect x={x(r.lo)} y={top + 28} width={Math.max(4, x(r.hi) - x(r.lo))} height={16} rx={8} fill={C.a} opacity={0.75} />
                  <text x={x(r.hi) + 8} y={top + 40} fontSize="12" fill="currentColor">
                    {r.lo}% to {r.hi}%
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}

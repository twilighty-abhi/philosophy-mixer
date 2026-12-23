"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// A comparison chart of the core features in the short descriptions of three eating
// disorders. It is a simplified summary of diagnostic descriptions, not a checklist.

const DX = ["Anorexia nervosa", "Bulimia nervosa", "Binge-eating disorder"] as const;
const SHORT = ["AN", "BN", "BED"];

const FEATURES: { label: string; has: [boolean, boolean, boolean] }[] = [
  { label: "Restricting food, leading to low body weight", has: [true, false, false] },
  { label: "Intense fear of gaining weight", has: [true, false, false] },
  { label: "Repeated episodes of binge eating", has: [false, true, true] },
  { label: "Regular compensating behaviours after binges", has: [false, true, false] },
];

const PAIRS: { label: string; cols: [number, number] }[] = [
  { label: "Anorexia vs bulimia", cols: [0, 1] },
  { label: "Bulimia vs binge-eating disorder", cols: [1, 2] },
  { label: "Anorexia vs binge-eating disorder", cols: [0, 2] },
];

const W = 640;
const ROW = 46;
const TOP = 44;
const LABEL_W = 340;
const COL_W = (W - LABEL_W - 10) / 3;
const H = TOP + ROW * FEATURES.length + 8;

export function EatingDisorderFeatures() {
  const [pair, setPair] = useState(1);
  const [a, b] = PAIRS[pair].cols;
  const differing = FEATURES.filter((f) => f.has[a] !== f.has[b]).map((f) => f.label.toLowerCase());

  return (
    <Frame
      title="What tells the three main eating disorders apart"
      caption="A simplified summary of the core features in diagnostic descriptions, not a checklist and not a way to diagnose anyone. A filled dot means the feature is part of the core description; a hollow ring means it is not part of that core description (which is not the same as saying it never happens). Many people fit none of the three neatly and are diagnosed with 'other specified feeding or eating disorder', and people can move between diagnoses over time."
    >
      <div className="flex flex-wrap gap-2">
        {PAIRS.map((p, i) => (
          <Pill key={p.label} active={pair === i} onClick={() => setPair(i)}>
            {p.label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Comparing ${DX[a]} with ${DX[b]}. They differ on: ${differing.join("; ")}.`}
      >
        {DX.map((d, i) => {
          const cx = LABEL_W + COL_W * i + COL_W / 2;
          const on = i === a || i === b;
          return (
            <g key={d}>
              {on && <rect x={cx - COL_W / 2 + 4} y={6} width={COL_W - 8} height={H - 10} rx="8" fill={C.grid} />}
              <text x={cx} y={30} textAnchor="middle" fontSize="13" fontWeight={on ? 700 : 400} fill={on ? "currentColor" : C.soft}>
                {SHORT[i]}
              </text>
            </g>
          );
        })}
        {FEATURES.map((f, r) => {
          const cy = TOP + ROW * r + ROW / 2;
          const differs = f.has[a] !== f.has[b];
          return (
            <g key={f.label}>
              <line x1={0} x2={W} y1={TOP + ROW * r} y2={TOP + ROW * r} stroke={C.grid} />
              <text x={4} y={cy + 4} fontSize="12" fill={differs ? "currentColor" : C.soft} fontWeight={differs ? 700 : 400}>
                {f.label}
              </text>
              {differs && <circle cx={LABEL_W - 10} cy={cy} r="4" fill={C.b} />}
              {f.has.map((h, i) => {
                const cx = LABEL_W + COL_W * i + COL_W / 2;
                const on = i === a || i === b;
                return h ? (
                  <circle key={i} cx={cx} cy={cy} r="9" fill={on ? C.a : C.soft} />
                ) : (
                  <circle key={i} cx={cx} cy={cy} r="8" fill="none" stroke={on ? C.a : C.soft} strokeWidth="2" />
                );
              })}
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-sm">
        <span className="font-semibold">{DX[a]}</span> and <span className="font-semibold">{DX[b]}</span> differ on:{" "}
        {differing.join("; ")}.
        {pair === 1 && <span className="text-muted"> Both involve binges, so regular compensating behaviours are what separate them.</span>}
      </p>
    </Frame>
  );
}

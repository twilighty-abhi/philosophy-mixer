"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const COLS = 40;
const ROWS = 25;
const CELL = 7;
const GW = COLS * CELL;
const GH = ROWS * CELL;

function Grid({ x0, n, colour, label }: { x0: number; n: number; colour: string; label: string }) {
  const dots = [];
  for (let i = 0; i < COLS * ROWS; i++) {
    const cx = x0 + (i % COLS) * CELL + CELL / 2;
    const cy = 22 + Math.floor(i / COLS) * CELL + CELL / 2;
    dots.push(<circle key={i} cx={cx} cy={cy} r={2.6} fill={i < n ? colour : C.grid} />);
  }
  return (
    <g>
      <text x={x0} y={14} fontSize="12" fill="currentColor">
        {label}
      </text>
      {dots}
    </g>
  );
}

/** Relative versus absolute risk: the same treatment effect described two ways, on two groups of 1,000 people. */
export function RiskFormats({
  title = "Try it: a 20% cut in risk, but 20% of what?",
  caption,
  baseline = 5,
  treated = 4,
}: {
  title?: string;
  caption?: string;
  baseline?: number;
  treated?: number;
}) {
  const [b, setB] = useState(baseline);
  const [t, setT] = useState(treated);
  const tt = Math.min(t, b);
  const abs = b - tt;
  const rel = b > 0 ? (abs / b) * 100 : 0;

  const presets = [
    { label: "5 in 1,000 down to 4", b: 5, t: 4 },
    { label: "100 in 1,000 down to 80", b: 100, t: 80 },
  ];

  return (
    <Frame
      title={title}
      caption={
        caption ??
        "Arithmetic, not data. Each dot is one person; coloured dots are people who get the illness. Both presets are a 20% relative cut. In absolute terms one saves 1 person in 1,000 and the other saves 20."
      }
    >
      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <Pill
            key={p.label}
            active={b === p.b && tt === p.t}
            onClick={() => {
              setB(p.b);
              setT(p.t);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Ill without treatment (per 1,000)" value={b} min={1} max={200} step={1} onChange={(v) => { setB(v); if (t > v) setT(v); }} />
        <Slider label="Ill with treatment (per 1,000)" value={tt} min={0} max={b} step={1} onChange={setT} />
      </div>
      <svg
        viewBox={`0 0 ${GW * 2 + 40} ${GH + 30}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`Two groups of 1,000. Without treatment ${b} fall ill; with treatment ${tt}. That is a relative risk reduction of ${rel.toFixed(0)}% and an absolute reduction of ${abs} in 1,000.`}
      >
        <Grid x0={0} n={b} colour={C.b} label={`No treatment: ${b} in 1,000`} />
        <Grid x0={GW + 40} n={tt} colour={C.a} label={`Treatment: ${tt} in 1,000`} />
      </svg>
      <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
        <div className="rounded-lg border border-line p-3">
          <div className="text-muted">The headline (relative risk)</div>
          <div className="mt-1 text-base">
            &ldquo;Treatment cuts your risk by <strong className="tabular-nums">{rel.toFixed(0)}%</strong>&rdquo;
          </div>
        </div>
        <div className="rounded-lg border border-line p-3">
          <div className="text-muted">The same fact (absolute risk)</div>
          <div className="mt-1 text-base">
            &ldquo;<strong className="tabular-nums">{abs}</strong> fewer {abs === 1 ? "person" : "people"} in 1,000 fall ill&rdquo;
          </div>
        </div>
      </div>
    </Frame>
  );
}

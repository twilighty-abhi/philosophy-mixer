"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// Only the end points are real: recorded incidence of autism diagnoses in UK primary care rose
// by 787% between 1998 and 2018 (Russell and colleagues 2022), so 2018 is 8.87 times 1998.
// The smooth curve between them, and the split into "true incidence" and "share of autistic
// people who get diagnosed", are an illustrative model. The data cannot tell the two apart.

const RISE = 8.87;
const Y0 = 1998;
const Y1 = 2018;
const W = 640;
const H = 270;
const PAD = { l: 44, r: 14, t: 14, b: 34 };
const YMAX = 9.5;

const PRESETS: { label: string; truePct: number }[] = [
  { label: "All better recognition", truePct: 0 },
  { label: "Some of each", truePct: 100 },
  { label: "All a true rise", truePct: 787 },
];

export function AutismRecordedRise() {
  const [truePct, setTruePct] = useState(0);
  const trueMult = 1 + truePct / 100;
  const detectMult = RISE / trueMult;

  const x = (yr: number) => PAD.l + ((yr - Y0) / (Y1 - Y0)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / YMAX) * (H - PAD.t - PAD.b);
  const curve = (mult: number) =>
    Array.from({ length: 41 }, (_, i) => {
      const f = i / 40;
      return `${x(Y0 + f * (Y1 - Y0))},${y(Math.pow(mult, f))}`;
    }).join(" ");

  const fmt = (m: number) => `${m.toFixed(2)} times`;

  return (
    <Frame
      title="Try it: the same rise, explained two ways"
      caption="Only the end points are real data: recorded diagnoses in UK primary care rose 787% from 1998 to 2018 (Russell and colleagues 2022). The curve shape and the split between the two causes are an illustrative model. Every setting of the slider fits the recorded data equally well, which is why the data alone cannot say how much of the rise is real."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill key={p.label} active={truePct === p.truePct} onClick={() => setTruePct(p.truePct)}>
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3">
        <Slider
          label="Assumed true rise in autism"
          value={truePct}
          min={0}
          max={787}
          step={1}
          onChange={setTruePct}
          format={(v) => `${v}%`}
        />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Recorded diagnoses rise 8.87 times from 1998 to 2018. With an assumed true rise of ${truePct}%, true incidence multiplies by ${trueMult.toFixed(2)} and the share diagnosed by ${detectMult.toFixed(2)}.`}
      >
        {[0, 1, 3, 5, 7, 9].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}x
            </text>
          </g>
        ))}
        {[1998, 2003, 2008, 2013, 2018].map((yr) => (
          <text key={yr} x={x(yr)} y={H - 12} textAnchor={yr === Y0 ? "start" : yr === Y1 ? "end" : "middle"} fontSize="11" fill={C.soft}>
            {yr}
          </text>
        ))}
        <polyline fill="none" stroke={C.good} strokeWidth="2" strokeDasharray="2 4" points={curve(detectMult)} />
        <polyline fill="none" stroke={C.b} strokeWidth="2" strokeDasharray="7 5" points={curve(trueMult)} />
        <polyline fill="none" stroke={C.a} strokeWidth="3" points={curve(RISE)} />
        <circle cx={x(Y0)} cy={y(1)} r="5" fill={C.a} />
        <circle cx={x(Y1)} cy={y(RISE)} r="5" fill={C.a} />
        <text x={x(Y1) - 10} y={y(RISE) - 10} textAnchor="end" fontSize="12" fill="currentColor">
          +787% recorded (real)
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.a }} /> Recorded diagnoses: {fmt(RISE)}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.b }} /> True incidence (model): {fmt(trueMult)}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.good }} /> Share of autistic people diagnosed (model): {fmt(detectMult)}
        </span>
      </div>
      <p className="mt-2 text-sm text-muted">
        {trueMult.toFixed(2)} x {detectMult.toFixed(2)} = {RISE.toFixed(2)}. Recorded diagnoses are the product of how many people are autistic and how many of them get noticed and diagnosed.
      </p>
    </Frame>
  );
}

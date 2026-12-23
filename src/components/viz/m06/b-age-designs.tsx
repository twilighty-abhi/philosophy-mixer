"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

// Illustrative simulation, not real data. One invented "true" ageing curve for an ability,
// plus two biases: newer generations score higher (a cohort effect, which distorts
// cross-sectional snapshots) and people improve with repeated testing (a practice effect,
// which distorts longitudinal follow-ups).
const W = 640;
const H = 270;
const PAD = { l: 48, r: 16, t: 14, b: 34 };
const A0 = 30;
const A1 = 80;
const YMIN = -50;
const YMAX = 15;

const ageEffect = (a: number) => -0.1 * (a - 20) - 0.004 * (a - 20) ** 2;
const trueChange = (a: number) => ageEffect(a) - ageEffect(A0);
// Snapshot in 2020: a person aged a was born in 2020 - a.
const crossChange = (a: number, cohort: number) => trueChange(a) + (cohort * ((2020 - a) - (2020 - A0))) / 10;
// Follow people born in 1960 from age 30, tested every 10 years.
const longChange = (a: number, practice: number) => trueChange(a) + practice * Math.sqrt((a - A0) / 10);

export function AgeDesigns() {
  const [cohort, setCohort] = useState(3);
  const [practice, setPractice] = useState(3);
  const x = (a: number) => PAD.l + ((a - A0) / (A1 - A0)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + ((YMAX - Math.max(YMIN, Math.min(YMAX, v))) / (YMAX - YMIN)) * (H - PAD.t - PAD.b);
  const ages: number[] = [];
  for (let a = A0; a <= A1; a += 1) ages.push(a);
  const waves = [30, 40, 50, 60, 70];
  const line = (f: (a: number) => number, pts: number[]) => pts.map((a) => `${x(a)},${y(f(a))}`).join(" ");

  const t70 = trueChange(70);
  const c70 = crossChange(70, cohort);
  const l70 = longChange(70, practice);

  return (
    <Frame
      title="Try it: two ways to study ageing, two ways to be fooled"
      caption="An illustrative simulation, not real data. The grey line is an invented true ageing curve. The cross-sectional snapshot compares people of different ages in one year, so it mixes age with generation. The longitudinal line follows one generation, so repeated testing hides some decline."
    >
      <div className="space-y-2">
        <Slider label="Each newer generation scores higher by" value={cohort} min={0} max={6} step={0.5} onChange={setCohort} format={(v) => `${v} pts`} />
        <Slider label="Gain from having taken the test before" value={practice} min={0} max={6} step={0.5} onChange={setPractice} format={(v) => `${v} pts`} />
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.soft }} />
          True change with age
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.b }} />
          Cross-sectional snapshot (2020)
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.a }} />
          Longitudinal (one generation, retested)
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Change in score since age 30. By age 70 the true change is ${t70.toFixed(1)} points, the cross-sectional snapshot shows ${c70.toFixed(1)} and the longitudinal study shows ${l70.toFixed(1)}.`}
      >
        {[-50, -40, -30, -20, -10, 0, 10].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={g === 0 ? C.soft : C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g > 0 ? `+${g}` : g}
            </text>
          </g>
        ))}
        {[30, 40, 50, 60, 70, 80].map((a) => (
          <text key={a} x={x(a)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
            age {a}
          </text>
        ))}
        <polyline fill="none" stroke={C.soft} strokeWidth="2.5" points={line(trueChange, ages)} />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={line((a) => crossChange(a, cohort), ages)} />
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={line((a) => longChange(a, practice), waves)} />
        {waves.map((a) => (
          <circle key={a} cx={x(a)} cy={y(longChange(a, practice))} r="4" fill={C.a} />
        ))}
      </svg>
      <p className="mt-1 text-sm" aria-live="polite">
        Change by age 70: true <strong className="tabular-nums">{t70.toFixed(1)}</strong>, snapshot{" "}
        <strong className="tabular-nums" style={{ color: C.b }}>
          {c70.toFixed(1)}
        </strong>
        , follow-up{" "}
        <strong className="tabular-nums" style={{ color: C.a }}>
          {l70.toFixed(1)}
        </strong>{" "}
        points.
        <span className="text-muted"> Set both sliders to 0 and the three lines agree.</span>
      </p>
    </Frame>
  );
}

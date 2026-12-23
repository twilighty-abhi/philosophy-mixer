"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Schematic shapes only. Neither curve is plotted from data: they show the two
// descriptions of the critical period given in the lesson, so the learner can
// compare where the decline starts and how it behaves.
const W = 640;
const H = 250;
const PAD = { l: 44, r: 14, t: 16, b: 40 };
const AGE_MAX = 40;
const x = (a: number) => PAD.l + (a / AGE_MAX) * (W - PAD.l - PAD.r);
const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);

function path(f: (a: number) => number, from: number, to: number) {
  const pts: string[] = [];
  for (let a = from; a <= to + 1e-9; a += 0.25) pts.push(`${x(a).toFixed(1)},${y(f(a)).toFixed(1)}`);
  return pts.join(" ");
}

const MODELS = {
  jn: {
    label: "Johnson and Newport (1989)",
    text: "46 people who arrived in the US between ages 3 and 39. Scores fell steadily as age of arrival rose through childhood up to puberty. After that, scores were low, very variable, and no longer related to age of arrival.",
    axis: "Age on arrival in the US",
  },
  hk: {
    label: "Hartshorne, Tenenbaum and Pinker (2018)",
    text: "669,498 people took an online grammar quiz. Their model estimated that grammar-learning ability is preserved until about 17.4 years, then declines steadily. The authors call this a sharply defined critical period that ends much later than once assumed.",
    axis: "Age when learning began",
  },
};

export function CriticalPeriodShapes() {
  const [m, setM] = useState<keyof typeof MODELS>("jn");
  const model = MODELS[m];
  const puberty = 14;
  const jn = (a: number) => (a <= puberty ? 0.95 - ((Math.max(a, 3) - 3) / (puberty - 3)) * 0.45 : 0.45);
  const hk = (a: number) => (a <= 17.4 ? 0.95 : 0.95 - (a - 17.4) * 0.018);
  // Fixed scatter to show "low and variable" after puberty in the first description.
  const scatter = [16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38].map((a, i) => [a, 0.45 + [0.12, -0.1, 0.05, -0.15, 0.14, -0.04, 0.09, -0.12, 0.02, 0.15, -0.08, -0.02][i]]);

  return (
    <Frame
      title="Two descriptions of the critical period"
      caption="A schematic drawing, not data. The heights are not real scores. It shows the shape each study describes, so you can see where the decline begins and what happens after it."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(MODELS) as (keyof typeof MODELS)[]).map((k) => (
          <Pill key={k} active={m === k} onClick={() => setM(k)}>
            {MODELS[k].label}
          </Pill>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`Schematic of ${model.label}. ${model.text}`}>
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        <line x1={PAD.l} x2={PAD.l} y1={y(0)} y2={y(1)} stroke={C.grid} />
        <text x={PAD.l - 8} y={y(0.95) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
          high
        </text>
        <text x={PAD.l - 8} y={y(0.1) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
          low
        </text>
        {[0, 10, 20, 30, 40].map((a) => (
          <text key={a} x={x(a)} y={H - 22} textAnchor="middle" fontSize="11" fill={C.soft}>
            {a}
          </text>
        ))}
        <text x={(W + PAD.l) / 2} y={H - 4} textAnchor="middle" fontSize="12" fill="currentColor">
          {model.axis}
        </text>
        {m === "jn" ? (
          <g>
            <polyline fill="none" stroke={C.a} strokeWidth="3" points={path(jn, 3, puberty)} />
            {scatter.map(([a, v], i) => (
              <circle key={i} cx={x(a)} cy={y(v)} r="4" fill={C.a} opacity="0.7" />
            ))}
            <line x1={x(puberty)} x2={x(puberty)} y1={y(0)} y2={y(1)} stroke={C.b} strokeDasharray="4 4" />
            <text x={x(puberty) + 6} y={y(0.98)} fontSize="12" fill={C.b}>
              around puberty
            </text>
          </g>
        ) : (
          <g>
            <polyline fill="none" stroke={C.a} strokeWidth="3" points={path(hk, 0, AGE_MAX)} />
            <line x1={x(17.4)} x2={x(17.4)} y1={y(0)} y2={y(1)} stroke={C.b} strokeDasharray="4 4" />
            <text x={x(17.4) + 6} y={y(0.2)} fontSize="12" fill={C.b}>
              about 17.4 years
            </text>
          </g>
        )}
      </svg>
      <p className="mt-2 text-sm">{model.text}</p>
    </Frame>
  );
}

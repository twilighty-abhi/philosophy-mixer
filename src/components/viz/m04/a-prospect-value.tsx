"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// Prospect theory's value function: v(x) = x^a for gains and -lambda * (-x)^a for losses.
// Plotted relative to the value of a $1,000 gain, so the gain side always tops out at 1.

const W = 640;
const H = 330;
const PAD = { l: 52, r: 16, t: 14, b: 34 };
const XMAX = 1000;
const YMIN = -3.2;
const YMAX = 1.2;

const PRESETS = [
  { key: "linear", label: "Just counting money", a: 1, l: 1 },
  { key: "tk1992", label: "1992 estimates (0.88, 2.25)", a: 0.88, l: 2.25 },
  { key: "meta", label: "Meta-analysis mean loss aversion (1.955)", a: 0.88, l: 1.955 },
];

export function ProspectValue() {
  const [a, setA] = useState(0.88);
  const [lambda, setLambda] = useState(2.25);

  const v = (x: number) => (x >= 0 ? Math.pow(x, a) : -lambda * Math.pow(-x, a));
  const norm = Math.pow(XMAX, a);
  const px = (x: number) => PAD.l + ((x + XMAX) / (2 * XMAX)) * (W - PAD.l - PAD.r);
  const py = (y: number) => PAD.t + ((YMAX - y) / (YMAX - YMIN)) * (H - PAD.t - PAD.b);

  const pts: string[] = [];
  for (let x = -XMAX; x <= XMAX; x += 10) {
    const y = Math.max(YMIN, v(x) / norm);
    pts.push(`${px(x).toFixed(1)},${py(y).toFixed(1)}`);
  }
  const linear = `${px(-XMAX)},${py(-1)} ${px(XMAX)},${py(1)}`;

  const gain100 = v(100) / norm;
  const loss100 = v(-100) / norm;
  const breakEven = 100 * Math.pow(lambda, 1 / a);
  const preset = PRESETS.find((p) => Math.abs(p.a - a) < 1e-6 && Math.abs(p.l - lambda) < 1e-6)?.key;

  return (
    <Frame
      title="The value function: how gains and losses feel"
      caption="A model, not data. The curve uses prospect theory's standard form. The 1992 estimates (curvature 0.88, loss aversion 2.25) come from one group of participants; a 2024 meta-analysis of 607 estimates put average loss aversion at 1.955. Values are scaled so that gaining $1,000 equals 1."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill
            key={p.key}
            active={preset === p.key}
            onClick={() => {
              setA(p.a);
              setLambda(p.l);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-1">
        <Slider label="Loss aversion (λ)" value={lambda} min={1} max={3} step={0.005} onChange={setLambda} format={(x) => x.toFixed(2)} />
        <Slider label="Curvature (α)" value={a} min={0.4} max={1} step={0.01} onChange={setA} format={(x) => x.toFixed(2)} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`S-shaped value function with loss aversion ${lambda.toFixed(2)} and curvature ${a.toFixed(2)}. Losing $100 feels ${lambda.toFixed(2)} times as bad as gaining $100 feels good.`}
      >
        {[-3, -2, -1, 0, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={py(g)} y2={py(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={py(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        {[-1000, -500, 0, 500, 1000].map((x) => (
          <text key={x} x={px(x)} y={H - 12} textAnchor={x === -1000 ? "start" : x === 1000 ? "end" : "middle"} fontSize="11" fill={C.soft}>
            {x === 0 ? "reference point" : `${x < 0 ? "−" : "+"}$${Math.abs(x)}`}
          </text>
        ))}
        <line x1={px(0)} x2={px(0)} y1={PAD.t} y2={H - PAD.b} stroke="currentColor" strokeOpacity={0.35} />
        <line x1={PAD.l} x2={W - PAD.r} y1={py(0)} y2={py(0)} stroke="currentColor" strokeOpacity={0.35} />
        <polyline points={linear} fill="none" stroke={C.soft} strokeDasharray="5 5" />
        <polyline points={pts.join(" ")} fill="none" stroke={C.a} strokeWidth="2.5" />
        <line x1={px(100)} x2={px(100)} y1={py(0)} y2={py(gain100)} stroke={C.good} strokeWidth="5" />
        <line x1={px(-100)} x2={px(-100)} y1={py(0)} y2={py(loss100)} stroke={C.bad} strokeWidth="5" />
        <text x={px(100) + 8} y={py(gain100) - 4} fontSize="11" fill={C.good}>
          +$100
        </text>
        <text x={px(-100) - 8} y={py(loss100) + 14} textAnchor="end" fontSize="11" fill={C.bad}>
          −$100
        </text>
        <text x={px(-950)} y={py(-1) - 6} fontSize="11" fill={C.soft}>
          dashed: value = money
        </text>
      </svg>
      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
        <p>
          Losing $100 feels <strong className="tabular-nums">{(Math.abs(loss100) / gain100).toFixed(2)}</strong> times as bad as gaining $100 feels good.
        </p>
        <p>
          A 50/50 bet that risks losing $100 needs a possible win of about <strong className="tabular-nums">${Math.round(breakEven)}</strong> before it feels
          acceptable.
        </p>
      </div>
    </Frame>
  );
}

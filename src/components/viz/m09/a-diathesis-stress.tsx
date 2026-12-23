"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

// Illustrative model, not fitted to data. Risk rises when vulnerability and stress add up past
// a threshold (here, vulnerability + stress >= 11 on two 0-10 scales). Two people face the
// same stressful event but bring different vulnerabilities to it.

const W = 640;
const H = 300;
const PAD = { l: 48, r: 16, t: 14, b: 44 };
const T = 11;

export function DiathesisStress() {
  const [stress, setStress] = useState(6);
  const [va, setVa] = useState(7);
  const [vb, setVb] = useState(2);

  const x = (s: number) => PAD.l + (s / 10) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / 10) * (H - PAD.t - PAD.b);
  const over = (v: number) => v + stress >= T;

  // Region where v + s >= T, inside the 0-10 square.
  const region = [
    [T - 10, 10],
    [10, 10],
    [10, T - 10],
  ]
    .map(([s, v]) => `${x(s)},${y(v)}`)
    .join(" ");

  const people = [
    { id: "Person 1", v: va, colour: C.bad },
    { id: "Person 2", v: vb, colour: C.a },
  ];

  return (
    <Frame
      title="Try it: same event, different outcomes"
      caption="An illustrative model, not real data. It shows the logic of diathesis-stress: a vulnerability on its own, or a stressor on its own, may not be enough; risk rises when they combine. Real risk is a probability built from many small factors, not a sharp line."
    >
      <div className="grid gap-2">
        <Slider label="Stress from the event (shared)" value={stress} min={0} max={10} step={0.5} onChange={setStress} format={(v) => v.toFixed(1)} />
        <Slider label="Person 1 vulnerability" value={va} min={0} max={10} step={0.5} onChange={setVa} format={(v) => v.toFixed(1)} />
        <Slider label="Person 2 vulnerability" value={vb} min={0} max={10} step={0.5} onChange={setVb} format={(v) => v.toFixed(1)} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Stress ${stress} for both people. Person 1, vulnerability ${va}: ${over(va) ? "in the high-risk zone" : "below the threshold"}. Person 2, vulnerability ${vb}: ${over(vb) ? "in the high-risk zone" : "below the threshold"}.`}
      >
        <polygon points={region} fill={C.bad} opacity={0.1} />
        <line x1={x(T - 10)} y1={y(10)} x2={x(10)} y2={y(T - 10)} stroke={C.bad} strokeDasharray="5 4" strokeWidth="1.5" />
        <text x={x(9.8)} y={y(9.3)} textAnchor="end" fontSize="12" fill={C.bad}>
          high-risk zone
        </text>
        {[0, 2, 4, 6, 8, 10].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
            <text x={x(g)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" fontSize="12" fill={C.soft}>
          Stress (the trigger)
        </text>
        <text x={14} y={(PAD.t + H - PAD.b) / 2} textAnchor="middle" fontSize="12" fill={C.soft} transform={`rotate(-90 14 ${(PAD.t + H - PAD.b) / 2})`}>
          Vulnerability (the diathesis)
        </text>
        <line x1={x(stress)} x2={x(stress)} y1={PAD.t} y2={H - PAD.b} stroke="currentColor" opacity={0.35} />
        {people.map((p) => (
          <g key={p.id}>
            <circle cx={x(stress)} cy={y(p.v)} r={8} fill={over(p.v) ? p.colour : "var(--card)"} stroke={p.colour} strokeWidth="2.5" />
            <text x={x(stress) + (stress > 7 ? -14 : 14)} y={y(p.v) + 4} textAnchor={stress > 7 ? "end" : "start"} fontSize="12" fill="currentColor">
              {p.id}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
        {people.map((p) => (
          <p key={p.id}>
            <strong style={{ color: p.colour }}>{p.id}:</strong> {over(p.v) ? "in the high-risk zone" : "below the threshold"}
          </p>
        ))}
      </div>
    </Frame>
  );
}

"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, pct } from "../shared";

// Conceptual sketch of Steinberg's dual-systems account, not fitted to any data.
// Reward sensitivity rises and falls around puberty; cognitive control rises slowly.
// Peers add to reward sensitivity, more in adolescents and youths than in adults
// (the direction found by Gardner and Steinberg 2005, not their numbers).
const AGES = { min: 10, max: 30 };
const W = 640;
const H = 250;
const PAD = { l: 44, r: 14, t: 14, b: 34 };

const clamp = (v: number) => Math.min(1, Math.max(0.05, v));
const reward = (a: number, peers: boolean) =>
  0.25 + 0.65 * Math.exp(-(((a - 16) / 4) ** 2)) + (peers ? 0.3 * Math.exp(-(((a - 17) / 4) ** 2)) : 0);
const control = (a: number) => 0.2 + 0.75 / (1 + Math.exp(-(a - 20) / 3));
const risk = (a: number, peers: boolean) => clamp(0.3 + 0.8 * (reward(a, peers) - control(a)));

export function TeenRiskModel() {
  const [age, setAge] = useState(16);
  const [peers, setPeers] = useState(false);
  const x = (a: number) => PAD.l + ((a - AGES.min) / (AGES.max - AGES.min)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - Math.min(v, 1.2) / 1.2) * (H - PAD.t - PAD.b);

  const ages: number[] = [];
  for (let a = AGES.min; a <= AGES.max + 1e-9; a += 0.25) ages.push(a);
  const line = (f: (a: number) => number) => ages.map((a) => `${x(a)},${y(f(a))}`).join(" ");
  const curves = {
    reward: line((a) => reward(a, peers)),
    control: line(control),
    risk: line((a) => risk(a, peers)),
    riskAlone: line((a) => risk(a, false)),
  };

  const r = risk(age, peers);
  const rAlone = risk(age, false);
  const rPeers = risk(age, true);

  return (
    <Frame
      title="Try it: the dual-systems idea as a sketch"
      caption="A conceptual model of Steinberg's dual-systems account, not real data, and the account itself is disputed. The curve shapes are invented to show the logic: risk is highest where reward sensitivity has risen but control has not yet caught up, and peers widen that gap most in the teens and early twenties."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={!peers} onClick={() => setPeers(false)}>
          Alone
        </Pill>
        <Pill active={peers} onClick={() => setPeers(true)}>
          With two friends watching
        </Pill>
      </div>
      <div className="mt-3">
        <Slider label="Age" value={age} min={AGES.min} max={AGES.max} step={1} onChange={setAge} format={(v) => `${v}`} />
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.b }} />
          Reward sensitivity
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.good }} />
          Cognitive control
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.a }} />
          Risk-taking (model)
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Sketch of the dual-systems model ${peers ? "with friends watching" : "alone"}. At age ${age}, modelled risk-taking is ${pct(r)} of the scale, compared with ${pct(rAlone)} alone and ${pct(rPeers)} with friends.`}
      >
        {[0, 0.4, 0.8, 1.2].map((g) => (
          <line key={g} x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
        ))}
        <text x={PAD.l - 8} y={y(0) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
          low
        </text>
        <text x={PAD.l - 8} y={y(1.2) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
          high
        </text>
        {[10, 14, 18, 22, 26, 30].map((a) => (
          <text key={a} x={x(a)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
            {a}
          </text>
        ))}
        <rect x={x(10)} y={PAD.t} width={x(24) - x(10)} height={H - PAD.t - PAD.b} fill={C.grid} opacity={0.35} />
        <text x={x(17)} y={PAD.t + 12} textAnchor="middle" fontSize="11" fill={C.soft}>
          adolescence as the Lancet commission defines it (10 to 24)
        </text>
        <polyline fill="none" stroke={C.b} strokeWidth="2" points={curves.reward} />
        <polyline fill="none" stroke={C.good} strokeWidth="2" points={curves.control} />
        {peers && <polyline fill="none" stroke={C.a} strokeWidth="1.5" strokeDasharray="4 4" opacity={0.6} points={curves.riskAlone} />}
        <polyline fill="none" stroke={C.a} strokeWidth="3" points={curves.risk} />
        <line x1={x(age)} x2={x(age)} y1={PAD.t} y2={H - PAD.b} stroke="currentColor" strokeDasharray="3 3" opacity={0.5} />
        <circle cx={x(age)} cy={y(r)} r="5" fill={C.a} />
      </svg>
      <p className="mt-1 text-sm" aria-live="polite">
        Age {age}: modelled risk-taking <strong className="tabular-nums">{pct(r)}</strong>
        {peers ? (
          <span className="text-muted">
            {" "}
            (alone it would be {pct(rAlone)}; friends add {pct(Math.max(0, rPeers - rAlone))})
          </span>
        ) : (
          <span className="text-muted"> · switch on friends to see how much they add at this age</span>
        )}
      </p>
    </Frame>
  );
}

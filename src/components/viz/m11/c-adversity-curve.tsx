"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const W = 600;
const H = 250;
const PAD = { l: 46, r: 16, t: 16, b: 40 };

// Schematic curves only. x is lifetime adversity from none (0) to a lot (1);
// y is later distress from low (0) to high (1).
const MODELS: Record<string, { label: string; colour: string; f: (a: number) => number; text: string }> = {
  slogan: {
    label: "The slogan: more is better",
    colour: C.b,
    f: (a) => 0.75 - 0.5 * a,
    text: "If \"what does not kill me makes me stronger\" were a law, distress would keep falling as adversity rises. That is not what the data show.",
  },
  harm: {
    label: "Simple harm: more is worse",
    colour: C.bad,
    f: (a) => 0.25 + 0.5 * a,
    text: "If adversity only harmed, people with no adversity at all would do best. That is not what Seery and colleagues found either.",
  },
  seery: {
    label: "Seery and colleagues (2010)",
    colour: C.a,
    f: (a) => 0.3 + 1.6 * (a - 0.35) * (a - 0.35),
    text: "A U shape: people with some adversity reported lower distress and impairment, fewer posttraumatic symptoms and higher life satisfaction than those with none or with a lot.",
  },
};

export function AdversityCurve() {
  const [model, setModel] = useState("seery");
  const [adv, setAdv] = useState(0.35);
  const m = MODELS[model];
  const x = (v: number) => PAD.l + v * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const xs = Array.from({ length: 51 }, (_, i) => i / 50);
  const level = (v: number) => (v < 0.15 ? "none" : v < 0.6 ? "some" : "a lot of");

  return (
    <Frame
      title="Does adversity make you stronger? Three possible shapes"
      caption="Schematic shapes, not the study's data points. The U shape is the pattern the abstract of Seery, Holman and Silver (2010) reports in a US national sample followed for several years. It is one observational study, with self-reported adversity, and no direct replication was found."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(MODELS).map(([k, v]) => (
          <Pill key={k} active={model === k} onClick={() => setModel(k)}>
            {v.label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${m.label}. With ${level(adv)} lifetime adversity, later distress on this schematic is ${m.f(adv) < 0.4 ? "low" : m.f(adv) < 0.6 ? "middling" : "high"}.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.soft} />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke={C.soft} />
        <text x={PAD.l} y={H - 20} fontSize="11" fill={C.soft}>
          none
        </text>
        <text x={W - PAD.r} y={H - 20} textAnchor="end" fontSize="11" fill={C.soft}>
          a lot
        </text>
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          lifetime adversity
        </text>
        <text x={PAD.l - 6} y={PAD.t + 8} textAnchor="end" fontSize="11" fill={C.soft}>
          high
        </text>
        <text x={PAD.l - 6} y={H - PAD.b} textAnchor="end" fontSize="11" fill={C.soft}>
          low
        </text>
        <text x={12} y={(PAD.t + H - PAD.b) / 2} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 12 ${(PAD.t + H - PAD.b) / 2})`}>
          later distress
        </text>
        <polyline fill="none" stroke={m.colour} strokeWidth={3} points={xs.map((v) => `${x(v)},${y(m.f(v))}`).join(" ")} />
        <line x1={x(adv)} x2={x(adv)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} strokeDasharray="4 4" />
        <circle cx={x(adv)} cy={y(m.f(adv))} r={7} fill={m.colour} />
      </svg>
      <Slider label="Lifetime adversity" value={adv} min={0} max={1} step={0.05} onChange={setAdv} format={(v) => level(v)} />
      <p className="mt-2 text-sm" aria-live="polite">
        {m.text}
      </p>
    </Frame>
  );
}

"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Curve shapes are schematic, not fitted to data. The percentages are the average
// prevalence of each trajectory across 54 studies (Galatzer-Levy and colleagues 2018).
const T = [
  {
    id: "resilience",
    label: "Resilience",
    pct: 65.7,
    colour: C.good,
    desc: "Stable, healthy functioning. There may be a brief rise in distress just after the event, which fades. This was the most common pattern.",
    f: (t: number) => 0.12 + 0.18 * Math.exp(-((t - 0.1) ** 2) / 0.006) * (t > 0 ? 1 : 0),
  },
  {
    id: "recovery",
    label: "Recovery",
    pct: 20.8,
    colour: C.a,
    desc: "Marked symptoms after the event that ease gradually over months, returning towards earlier levels.",
    f: (t: number) => (t <= 0 ? 0.14 : 0.14 + 0.62 * Math.exp(-t / 0.28)),
  },
  {
    id: "chronic",
    label: "Chronic symptoms",
    pct: 10.6,
    colour: C.bad,
    desc: "High symptoms after the event that stay high over time.",
    f: (t: number) => (t <= 0 ? 0.16 : 0.16 + 0.6 * (1 - Math.exp(-t / 0.03))),
  },
  {
    id: "delayed",
    label: "Delayed onset",
    pct: 8.9,
    colour: C.b,
    desc: "Moderate symptoms at first that worsen later, rather than straight after the event.",
    f: (t: number) => (t <= 0 ? 0.14 : 0.14 + 0.18 * (1 - Math.exp(-t / 0.05)) + 0.4 / (1 + Math.exp(-(t - 0.55) / 0.08))),
  },
];

const W = 640;
const H = 240;
const PAD = { l: 40, r: 16, t: 14, b: 34 };
const T0 = -0.15;
const T1 = 1;
const x = (t: number) => PAD.l + ((t - T0) / (T1 - T0)) * (W - PAD.l - PAD.r);
const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);

function path(f: (t: number) => number) {
  const pts: string[] = [];
  for (let t = T0; t <= T1 + 1e-9; t += 0.005) pts.push(`${pts.length ? "L" : "M"}${x(t).toFixed(1)},${y(f(t)).toFixed(1)}`);
  return pts.join(" ");
}

export function TraumaOutcomeTrajectories() {
  const [pick, setPick] = useState("resilience");
  const cur = T.find((d) => d.id === pick) ?? T[0];

  return (
    <Frame
      title="Four common paths after a potentially traumatic event"
      caption="The curve shapes are schematic, not real data. The percentages are real: the average share of people on each path across 54 studies (Galatzer-Levy and colleagues 2018). They were averaged separately, so they add up to more than 100%, and they differ a lot between populations."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a trajectory">
        {T.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setPick(d.id)}
            aria-pressed={pick === d.id}
            className="rounded-full border px-3 py-1 text-sm"
            style={{ borderColor: d.colour, background: pick === d.id ? d.colour : undefined, color: pick === d.id ? "#fff" : undefined }}
          >
            {d.label} · {d.pct}%
          </button>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Schematic symptom levels over time for four trajectories. Highlighted: ${cur.label}, averaging ${cur.pct}% across 54 studies.`}
      >
        {[0, 0.5, 1].map((g) => (
          <line key={g} x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
        ))}
        <text x={PAD.l - 6} y={y(0.92)} textAnchor="end" fontSize="11" fill={C.soft}>
          high
        </text>
        <text x={PAD.l - 6} y={y(0.06)} textAnchor="end" fontSize="11" fill={C.soft}>
          low
        </text>
        <text x={14} y={(PAD.t + H - PAD.b) / 2} fontSize="11" fill={C.soft} transform={`rotate(-90 14 ${(PAD.t + H - PAD.b) / 2})`} textAnchor="middle">
          symptoms
        </text>
        <line x1={x(0)} x2={x(0)} y1={PAD.t} y2={H - PAD.b} stroke="currentColor" strokeDasharray="4 4" opacity={0.5} />
        <text x={x(0)} y={H - 12} textAnchor="middle" fontSize="11" fill="currentColor">
          event
        </text>
        <text x={x(0.35)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
          months later
        </text>
        <text x={x(0.9)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
          years later
        </text>
        {T.map((d) => (
          <path
            key={d.id}
            d={path(d.f)}
            fill="none"
            stroke={d.colour}
            strokeWidth={d.id === pick ? 3.5 : 1.5}
            opacity={d.id === pick ? 1 : 0.3}
            style={{ transition: "all 300ms" }}
          />
        ))}
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-[1fr_14rem]">
        <p className="text-sm" aria-live="polite">
          <strong style={{ color: cur.colour }}>{cur.label}.</strong> {cur.desc}
        </p>
        <div className="space-y-1 text-xs">
          {T.map((d) => (
            <div key={d.id} className="flex items-center gap-2">
              <span className="w-24 shrink-0">{d.label}</span>
              <span className="h-2 rounded-sm" style={{ width: `${d.pct * 0.9}%`, background: d.colour }} />
              <span className="tabular-nums">{d.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, phi, pct } from "../shared";

const W = 640;
const H = 220;
const PAD = { l: 20, r: 20, t: 14, b: 30 };
const XMIN = -3.5;
const XMAX = 4.5;

const PRESETS = [
  { key: "int", d: 0.66, label: "Change in intention: d = 0.66" },
  { key: "beh", d: 0.36, label: "Change in behaviour: d = 0.36" },
];

function density(x: number) {
  return Math.exp(-(x * x) / 2) / Math.sqrt(2 * Math.PI);
}

export function IntentionGap() {
  const [d, setD] = useState(0.66);
  const [key, setKey] = useState("int");
  const x = (v: number) => PAD.l + ((v - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
  const y = (p: number) => H - PAD.b - (p / 0.42) * (H - PAD.t - PAD.b);
  const xs = Array.from({ length: 161 }, (_, i) => XMIN + (i / 160) * (XMAX - XMIN));
  const path = (shift: number) => xs.map((v, i) => `${i ? "L" : "M"}${x(v)},${y(density(v - shift))}`).join(" ");
  const u3 = phi(d);
  const above = Math.round(u3 * 100);

  return (
    <Frame
      title="How big is the intention-action gap?"
      caption="A plain-language conversion, approximate. It assumes scores in both groups follow the same bell curve. The two effect sizes are the averages from Webb and Sheeran's 2006 meta-analysis of 47 experiments: interventions shifted intentions by d = 0.66, but behaviour by only d = 0.36."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill
            key={p.key}
            active={key === p.key}
            onClick={() => {
              setKey(p.key);
              setD(p.d);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-2">
        <Slider
          label="Or set any effect size d"
          value={d}
          min={0}
          max={1.5}
          step={0.01}
          onChange={(v) => {
            setD(v);
            setKey("custom");
          }}
          format={(v) => v.toFixed(2)}
        />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Two bell curves shifted by d = ${d.toFixed(2)}. About ${above} of 100 people in the intervention group score above the average person in the comparison group.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.soft} />
        <path d={`${path(0)} L${x(XMAX)},${y(0)} L${x(XMIN)},${y(0)} Z`} fill={C.b} fillOpacity={0.18} stroke={C.b} strokeWidth="2" />
        <path d={`${path(d)} L${x(XMAX)},${y(0)} L${x(XMIN)},${y(0)} Z`} fill={C.a} fillOpacity={0.18} stroke={C.a} strokeWidth="2" style={{ transition: "d 300ms" }} />
        <line x1={x(0)} x2={x(0)} y1={PAD.t} y2={H - PAD.b} stroke={C.b} strokeDasharray="4 4" />
        <text x={x(0) - 6} y={PAD.t + 10} textAnchor="end" fontSize="11" fill={C.b}>
          comparison group average
        </text>
        <text x={x(d) + 6} y={PAD.t + 26} fontSize="11" fill={C.a}>
          intervention group
        </text>
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize="11" fill={C.soft}>
          lower ← score → higher
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <svg viewBox="0 0 200 40" className="h-14 w-72" role="img" aria-label={`${above} of 100 people shaded`}>
          {Array.from({ length: 100 }, (_, i) => (
            <rect key={i} x={(i % 25) * 8} y={Math.floor(i / 25) * 10} width={6} height={8} rx={1} fill={i < above ? C.a : C.grid} />
          ))}
        </svg>
        <p className="text-sm">
          About <strong className="tabular-nums">{above} in 100</strong> people who got the intervention end up above the average person who did not
          <span className="text-muted"> (50 in 100 would mean no effect; {pct(u3)})</span>.
        </p>
      </div>
    </Frame>
  );
}

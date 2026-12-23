"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

const W = 640;
const H = 230;
const PAD = { l: 20, r: 20, t: 14, b: 34 };
const XMIN = 30;
const XMAX = 75;
const VIS = 56; // what vision says, in mm (illustrative)
const TOUCH = 49; // what touch says, in mm (illustrative)

const g = (x: number, m: number, s: number) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));

export function CueCombination() {
  const [sv, setSv] = useState(2);
  const [st, setSt] = useState(4);

  const rv = 1 / (sv * sv);
  const rt = 1 / (st * st);
  const wv = rv / (rv + rt);
  const m = wv * VIS + (1 - wv) * TOUCH;
  const sc = Math.sqrt(1 / (rv + rt));

  const x = (v: number) => PAD.l + ((v - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
  const top = g(0, 0, Math.min(sv, st, sc)) * 1.08;
  const y = (v: number) => PAD.t + (1 - v / top) * (H - PAD.t - PAD.b);
  const curve = (mu: number, s: number) => {
    const pts: string[] = [];
    for (let v = XMIN; v <= XMAX + 1e-9; v += 0.25) pts.push(`${x(v).toFixed(1)},${y(g(v, mu, s)).toFixed(1)}`);
    return pts.join(" ");
  };

  return (
    <Frame
      title="Try it: how the brain weighs two senses"
      caption="A model, not real data. You see and feel a ridge, and the two senses disagree slightly. Each curve shows how uncertain one estimate is (wider means less reliable). The ideal combination weights each sense by its reliability, lands between them, and is more precise than either sense alone. Ernst and Banks (2002) found human judgements behaved very like this ideal."
    >
      <div className="flex flex-col gap-2">
        <Slider label="Visual blur (noise)" value={sv} min={1} max={10} step={0.5} onChange={setSv} format={(v) => v.toFixed(1)} />
        <Slider label="Touch noise" value={st} min={1} max={10} step={0.5} onChange={setSt} format={(v) => v.toFixed(1)} />
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} /> Vision says {VIS} mm
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} /> Touch says {TOUCH} mm
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.good }} /> Combined: {m.toFixed(1)} mm
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Vision gets ${Math.round(wv * 100)}% of the weight and touch ${Math.round((1 - wv) * 100)}%. The combined estimate is ${m.toFixed(1)} millimetres and is narrower than either sense alone.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        {[30, 40, 50, 60, 70].map((v) => (
          <text key={v} x={x(v)} y={H - 12} fontSize="11" fill={C.soft} textAnchor="middle">
            {v} mm
          </text>
        ))}
        <polyline points={curve(VIS, sv)} fill="none" stroke={C.a} strokeWidth="2.5" />
        <polyline points={curve(TOUCH, st)} fill="none" stroke={C.b} strokeWidth="2.5" />
        <polyline points={curve(m, sc)} fill={C.good} fillOpacity="0.15" stroke={C.good} strokeWidth="3" />
        <line x1={x(m)} x2={x(m)} y1={y(0)} y2={y(g(0, 0, sc))} stroke={C.good} strokeDasharray="4 3" />
      </svg>
      <div className="mt-2 text-sm">
        <div className="flex h-4 w-full overflow-hidden rounded" role="img" aria-label={`Weight on vision ${Math.round(wv * 100)}%, on touch ${Math.round((1 - wv) * 100)}%.`}>
          <div style={{ width: `${wv * 100}%`, background: C.a }} />
          <div style={{ width: `${(1 - wv) * 100}%`, background: C.b }} />
        </div>
        <p className="mt-1">
          Weight on vision <strong className="tabular-nums">{Math.round(wv * 100)}%</strong>, on touch <strong className="tabular-nums">{Math.round((1 - wv) * 100)}%</strong>.
          <span className="text-muted"> Blur the vision and watch touch take over.</span>
        </p>
      </div>
    </Frame>
  );
}

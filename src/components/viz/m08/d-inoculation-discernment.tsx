"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, pct, phi } from "../shared";

// Signal detection model of judging headlines. Fake and real headlines each produce a spread of
// "how reliable does this seem" impressions. Anything below the line is called false.
// Discrimination (d') is the gap between the two spreads; bias is where the line sits.
// All values are illustrative, chosen to show the distinction behind Modirrousta-Galian and Higham (2023).
const W = 640;
const H = 240;
const PAD = { l: 16, r: 16, t: 16, b: 34 };
const XMIN = -4;
const XMAX = 4;

const PRESETS = {
  before: { label: "Before the game", d: 1, c: 0 },
  discern: { label: "Better discernment", d: 1.8, c: 0 },
  bias: { label: "More sceptical only", d: 1, c: 0.7 },
} as const;
type Key = keyof typeof PRESETS | "custom";

const pdf = (x: number, m: number) => Math.exp(-((x - m) ** 2) / 2) / Math.sqrt(2 * Math.PI);

export function InoculationDiscernment() {
  const [d, setD] = useState<number>(PRESETS.before.d);
  const [c, setC] = useState<number>(PRESETS.before.c);
  const [preset, setPreset] = useState<Key>("before");

  const mFake = -d / 2;
  const mReal = d / 2;
  const fakeCalledFalse = phi(c - mFake);
  const realCalledFalse = phi(c - mReal);

  const x = (v: number) => PAD.l + ((v - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
  const y = (p: number) => H - PAD.b - (p / 0.42) * (H - PAD.t - PAD.b);
  const curve = (m: number) =>
    Array.from({ length: 161 }, (_, i) => XMIN + (i / 160) * (XMAX - XMIN))
      .map((v) => `${x(v)},${y(pdf(v, m))}`)
      .join(" ");

  const custom = (f: (v: number) => void) => (v: number) => {
    f(v);
    setPreset("custom");
  };

  return (
    <Frame
      title="Better discernment, or just more scepticism?"
      caption={'A signal detection model with illustrative values, not data from any study. It shows the distinction at the centre of the critique by Modirrousta-Galian and Higham (2023): saying "false" more often to everything is not the same as telling real from fake better.'}
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(PRESETS) as (keyof typeof PRESETS)[]).map((k) => (
          <Pill
            key={k}
            active={preset === k}
            onClick={() => {
              setD(PRESETS[k].d);
              setC(PRESETS[k].c);
              setPreset(k);
            }}
          >
            {PRESETS[k].label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Discrimination (gap)" value={d} min={0} max={3} step={0.1} onChange={custom(setD)} format={(v) => v.toFixed(1)} />
        <Slider label="Bias (line position)" value={c} min={-1.5} max={1.5} step={0.1} onChange={custom(setC)} format={(v) => v.toFixed(1)} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Two overlapping curves for fake and real headlines with a gap of ${d.toFixed(1)}. Line at ${c.toFixed(1)}. ${pct(fakeCalledFalse)} of fake headlines and ${pct(realCalledFalse)} of real headlines are called false.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.soft} />
        <polyline fill="none" stroke={C.bad} strokeWidth="2.5" points={curve(mFake)} />
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={curve(mReal)} />
        <line x1={x(c)} x2={x(c)} y1={PAD.t} y2={H - PAD.b} stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
        <text x={x(c) - 6} y={PAD.t + 12} textAnchor="end" fontSize="12" fill="currentColor">
          called false
        </text>
        <text x={x(c) + 6} y={PAD.t + 12} fontSize="12" fill="currentColor">
          called true
        </text>
        <text x={x(mFake)} y={y(pdf(mFake, mFake)) - 6} textAnchor="middle" fontSize="12" fill={C.bad}>
          fake headlines
        </text>
        <text x={x(mReal)} y={y(pdf(mReal, mReal)) - 20} textAnchor="middle" fontSize="12" fill={C.a}>
          real headlines
        </text>
        <text x={PAD.l} y={H - 12} fontSize="11" fill={C.soft}>
          seems unreliable
        </text>
        <text x={W - PAD.r} y={H - 12} textAnchor="end" fontSize="11" fill={C.soft}>
          seems reliable
        </text>
      </svg>
      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-3">
        <p>
          Fake called false: <strong className="tabular-nums">{pct(fakeCalledFalse)}</strong>
        </p>
        <p>
          Real called false: <strong className="tabular-nums">{pct(realCalledFalse)}</strong>
        </p>
        <p>
          Discrimination: <strong className="tabular-nums">{d.toFixed(1)}</strong>
        </p>
      </div>
      <p className="mt-2 text-sm text-muted">
        Compare &ldquo;Better discernment&rdquo; with &ldquo;More sceptical only&rdquo;. Both catch more fakes than before. Only the first does it without also rejecting more real
        news.
      </p>
    </Frame>
  );
}

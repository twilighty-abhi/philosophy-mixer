"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, rng } from "../shared";

// A toy additive model: score = 100 + genetic part + environmental part + a shift
// that applies to everyone. Heritability is the genetic share of the variance in
// this population: Vg / (Vg + Ve). The people and numbers are simulated.
const N = 140;
const W = 640;
const H = 300;
const PAD = { l: 44, r: 12, t: 14, b: 36 };
const GSD = 10;

export function HeritabilitySim() {
  const [envSd, setEnvSd] = useState(7);
  const [shift, setShift] = useState(0);
  const base = useMemo(() => {
    const r = rng(5);
    return Array.from({ length: N }, () => [gauss(r), gauss(r)] as const);
  }, []);

  const h2 = (GSD * GSD) / (GSD * GSD + envSd * envSd);
  const before = base.map(([g, e]) => [g * GSD, 100 + g * GSD + e * envSd] as const);
  const after = base.map(([g, e]) => [g * GSD, 100 + g * GSD + e * envSd + shift] as const);
  const mean = (a: readonly (readonly [number, number])[]) => a.reduce((s, p) => s + p[1], 0) / a.length;

  const x = (v: number) => PAD.l + ((Math.max(-30, Math.min(30, v)) + 30) / 60) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (Math.max(40, Math.min(175, v)) - 40) / 135) * (H - PAD.t - PAD.b);

  return (
    <Frame
      title="Heritability is about differences within a population"
      caption="A simulation, not data. Every person keeps the same genes throughout. Heritability here is simply the genetic share of the differences between people in this simulated population, and it depends on how much environments differ."
    >
      <div className="space-y-2">
        <Slider label="How unequal environments are" value={envSd} min={2} max={20} step={1} onChange={setEnvSd} format={(v) => `SD ${v}`} />
        <Slider label="Improve everyone's environment by" value={shift} min={0} max={20} step={1} onChange={setShift} format={(v) => `+${v} pts`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Simulated scores against genetic value. Heritability is ${Math.round(h2 * 100)}%. Average score ${mean(before).toFixed(0)} before and ${mean(after).toFixed(0)} after the shared improvement.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.grid} />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
        {[70, 100, 130, 160].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(v) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {v}
            </text>
          </g>
        ))}
        {before.map(([g, s], i) => (
          <circle key={`b${i}`} cx={x(g)} cy={y(s)} r="3.5" fill={C.soft} opacity="0.45" />
        ))}
        {shift > 0 &&
          after.map(([g, s], i) => (
            <circle key={`a${i}`} cx={x(g)} cy={y(s)} r="3.5" fill={C.a} opacity="0.75" />
          ))}
        <text x={PAD.l} y={H - 12} fontSize="11" fill={C.soft}>
          less favourable genetic value
        </text>
        <text x={W - PAD.r} y={H - 12} textAnchor="end" fontSize="11" fill={C.soft}>
          more favourable genetic value
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full" style={{ background: C.soft }} /> Before
        </span>
        {shift > 0 && (
          <span className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full" style={{ background: C.a }} /> After the improvement for everyone
          </span>
        )}
      </div>
      <p className="mt-2 text-sm">
        Heritability in this population: <strong className="tabular-nums">{Math.round(h2 * 100)}%</strong>. Average score: <strong className="tabular-nums">{mean(before).toFixed(0)}</strong>
        {shift > 0 && (
          <>
            {" "}
            before, <strong className="tabular-nums">{mean(after).toFixed(0)}</strong> after
          </>
        )}
        .{" "}
        {shift > 0
          ? "The average rose, and heritability did not change at all: the improvement was environmental, but it hit everyone equally, so it did not change who ranks above whom."
          : "Make environments more equal and heritability goes up; make them less equal and it goes down. The genes did not change."}
      </p>
    </Frame>
  );
}

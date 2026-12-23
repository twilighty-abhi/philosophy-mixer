"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Simulation of the classic twin model, not real twin data. A trait is built from additive
// genes (A), shared family environment (C) and non-shared environment plus error (E).
// Identical twins share all of A; fraternal twins share half on average. Both share C.
// Falconer's rough estimate of heritability is 2 x (identical r - fraternal r).
const PAIRS = 160;
const S = 250;
const PAD = 22;

type Base = { mzA: number[]; mzC: number[]; mzE: [number, number][]; dzA: [number, number][]; dzC: number[]; dzE: [number, number][] };

function makeBase(): Base {
  const r = rng(606);
  const g = () => gauss(r);
  const half = Math.SQRT1_2;
  return {
    mzA: Array.from({ length: PAIRS }, g),
    mzC: Array.from({ length: PAIRS }, g),
    mzE: Array.from({ length: PAIRS }, () => [g(), g()] as [number, number]),
    dzA: Array.from({ length: PAIRS }, () => {
      const common = g();
      return [half * common + half * g(), half * common + half * g()] as [number, number];
    }),
    dzC: Array.from({ length: PAIRS }, g),
    dzE: Array.from({ length: PAIRS }, () => [g(), g()] as [number, number]),
  };
}

function corr(p: [number, number][]) {
  const n = p.length;
  const mx = p.reduce((s, q) => s + q[0], 0) / n;
  const my = p.reduce((s, q) => s + q[1], 0) / n;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (const [x, y] of p) {
    sxy += (x - mx) * (y - my);
    sxx += (x - mx) ** 2;
    syy += (y - my) ** 2;
  }
  return sxy / Math.sqrt(sxx * syy);
}

const PRESETS = [
  { label: "Personality: about .40 heritable, little shared environment", h: 0.4, c: 0.0 },
  { label: "All twin-studied traits: average .49", h: 0.49, c: 0.0 },
  { label: "What if families mattered a lot?", h: 0.4, c: 0.3 },
];

function Scatter({ pairs, title, colour }: { pairs: [number, number][]; title: string; colour: string }) {
  const sc = (v: number) => PAD + ((Math.max(-3, Math.min(3, v)) + 3) / 6) * (S - 2 * PAD);
  const r = corr(pairs);
  return (
    <svg viewBox={`0 0 ${S} ${S + 20}`} className="w-full" role="img" aria-label={`${title}: correlation between twins ${r.toFixed(2)}.`}>
      <text x={S / 2} y={14} textAnchor="middle" fontSize="13" fill="currentColor">
        {title}: r = {r.toFixed(2)}
      </text>
      <g transform="translate(0 20)">
        <rect x={PAD} y={PAD} width={S - 2 * PAD} height={S - 2 * PAD} fill="none" stroke={C.grid} />
        <line x1={sc(-3)} y1={sc(3)} x2={sc(3)} y2={sc(-3)} stroke={C.grid} strokeDasharray="4 4" />
        {pairs.map(([a, b], i) => (
          <circle key={i} cx={sc(a)} cy={S - sc(b)} r="2.8" fill={colour} opacity={0.55} />
        ))}
        <text x={S / 2} y={S - 4} textAnchor="middle" fontSize="10" fill={C.soft}>
          twin 1
        </text>
        <text x={8} y={S / 2} textAnchor="middle" fontSize="10" fill={C.soft} transform={`rotate(-90 8 ${S / 2})`}>
          twin 2
        </text>
      </g>
    </svg>
  );
}

export function TwinPersonality() {
  const [h, setH] = useState(0.4);
  const [c, setC] = useState(0);
  const base = useMemo(() => makeBase(), []);
  const cc = Math.min(c, 1 - h);
  const e = Math.max(0, 1 - h - cc);

  const { mz, dz } = useMemo(() => {
    const sh = Math.sqrt(h);
    const scc = Math.sqrt(cc);
    const se = Math.sqrt(e);
    const mz = base.mzA.map((a, i) => [sh * a + scc * base.mzC[i] + se * base.mzE[i][0], sh * a + scc * base.mzC[i] + se * base.mzE[i][1]] as [number, number]);
    const dz = base.dzA.map(([a1, a2], i) => [sh * a1 + scc * base.dzC[i] + se * base.dzE[i][0], sh * a2 + scc * base.dzC[i] + se * base.dzE[i][1]] as [number, number]);
    return { mz, dz };
  }, [h, cc, e, base]);

  const rmz = corr(mz);
  const rdz = corr(dz);
  const falconer = Math.max(0, Math.min(1, 2 * (rmz - rdz)));
  const BW = 600;
  const parts = [
    { label: "Genes (A)", v: h, col: C.a },
    { label: "Shared family (C)", v: cc, col: C.good },
    { label: "Non-shared and error (E)", v: e, col: C.b },
  ];
  const starts = parts.map((_, i) => parts.slice(0, i).reduce((sum, q) => sum + q.v, 0));

  return (
    <Frame
      title="Try it: what twin correlations reveal"
      caption="A simulation of the standard twin model, not real twin data. Presets use the heritability figures from the lesson; the near-zero shared environment is an illustration of 'little or none', not an estimate. Falconer's formula is a rough shortcut that relies on the same assumptions critics question, such as equal environments for both kinds of twins."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill
            key={p.label}
            active={Math.abs(h - p.h) < 1e-9 && Math.abs(cc - p.c) < 1e-9}
            onClick={() => {
              setH(p.h);
              setC(p.c);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Heritability (genes)" value={h} min={0} max={0.9} step={0.01} onChange={(v) => setH(v)} format={(v) => v.toFixed(2)} />
        <Slider label="Shared family environment" value={cc} min={0} max={Math.max(0, 1 - h)} step={0.01} onChange={(v) => setC(v)} format={(v) => v.toFixed(2)} />
      </div>
      <svg viewBox={`0 0 ${BW} 44`} className="mt-3 w-full" role="img" aria-label={`Variation in the trait: genes ${(h * 100).toFixed(0)}%, shared family ${(cc * 100).toFixed(0)}%, non-shared environment and error ${(e * 100).toFixed(0)}%.`}>
        {parts.map((p, i) => {
          const x0 = starts[i] * BW;
          return (
            <g key={p.label}>
              <rect x={x0} y={0} width={p.v * BW} height={24} fill={p.col} style={{ transition: "all 250ms ease" }} />
              {p.v > 0.12 && (
                <text x={x0 + 6} y={16} fontSize="11" fill="#fff">
                  {p.label} {(p.v * 100).toFixed(0)}%
                </text>
              )}
            </g>
          );
        })}
        <text x={0} y={40} fontSize="11" fill={C.soft}>
          Share of the differences between people in this simulated population
        </text>
      </svg>
      <div className="mt-2 grid grid-cols-2 gap-3">
        <Scatter pairs={mz} title="Identical twins" colour={C.a} />
        <Scatter pairs={dz} title="Fraternal twins" colour={C.b} />
      </div>
      <p className="mt-1 text-sm" aria-live="polite">
        Rough estimate from the simulated twins: 2 x ({rmz.toFixed(2)} - {rdz.toFixed(2)}) = <strong className="tabular-nums">{falconer.toFixed(2)}</strong>
        <span className="text-muted"> (true value set: {h.toFixed(2)}). The gap between the two clouds is what reveals genes.</span>
      </p>
    </Frame>
  );
}

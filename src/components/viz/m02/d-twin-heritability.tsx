"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, pct, rng } from "../shared";

// Falconer's estimates from the classic twin model, where the identical-twin correlation is
// h2 + c2 and the fraternal-twin correlation is h2 / 2 + c2:
//   h2 = 2 (rMZ - rDZ), c2 = 2 rDZ - rMZ, e2 = 1 - rMZ.
// The scatter plots are simulated pairs with the chosen correlations, for illustration only.

const PRESETS = [
  { label: "Quiz example: 0.8 and 0.5", mz: 0.8, dz: 0.5 },
  { label: "Genes only: 0.6 and 0.3", mz: 0.6, dz: 0.3 },
  { label: "Family only: 0.5 and 0.5", mz: 0.5, dz: 0.5 },
];

function pairs(r: number, seed: number, n = 140) {
  const rand = rng(seed);
  const out: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = gauss(rand);
    const b = r * a + Math.sqrt(Math.max(0, 1 - r * r)) * gauss(rand);
    out.push([a, b]);
  }
  return out;
}

function Scatter({ r, seed, label, colour }: { r: number; seed: number; label: string; colour: string }) {
  const pts = useMemo(() => pairs(r, seed), [r, seed]);
  const S = 200;
  const m = 14;
  const sc = (v: number) => m + ((Math.max(-3, Math.min(3, v)) + 3) / 6) * (S - 2 * m);
  return (
    <svg viewBox={`0 0 ${S} ${S + 20}`} className="w-full" role="img" aria-label={`Simulated ${label}: each dot is a twin pair, with twin 1 across and twin 2 up. Correlation ${r.toFixed(2)}.`}>
      <rect x={m} y={m} width={S - 2 * m} height={S - 2 * m} fill="none" stroke={C.grid} />
      {pts.map(([a, b], i) => (
        <circle key={i} cx={sc(a)} cy={S - sc(b)} r={2.4} fill={colour} opacity={0.6} />
      ))}
      <text x={S / 2} y={S + 14} textAnchor="middle" fontSize="12" fill="currentColor">
        {label}: r = {r.toFixed(2)}
      </text>
    </svg>
  );
}

function Stack({ h, c, e, title }: { h: number; c: number; e: number; title: string }) {
  const W = 600;
  const parts = [
    { v: h, label: "Genes (h²)", colour: C.a },
    { v: c, label: "Shared environment (c²)", colour: C.good },
    { v: e, label: "Non-shared environment and error (e²)", colour: C.b },
  ];
  const clamp = parts.map((p) => Math.max(0, p.v));
  const total = clamp.reduce((s, v) => s + v, 0) || 1;
  let x0 = 0;
  return (
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <svg viewBox={`0 0 ${W} 34`} className="mt-1 w-full" role="img" aria-label={`${title}: genes ${pct(h)}, shared environment ${pct(c)}, non-shared environment ${pct(e)}.`}>
        {parts.map((p, i) => {
          const w = (clamp[i] / total) * W;
          const el = (
            <g key={p.label}>
              <rect x={x0} y={0} width={w} height={34} fill={p.colour} />
              {w > 46 && (
                <text x={x0 + w / 2} y={22} textAnchor="middle" fontSize="13" fill="#fff" fontWeight="600">
                  {pct(p.v)}
                </text>
              )}
            </g>
          );
          x0 += w;
          return el;
        })}
      </svg>
    </div>
  );
}

export function TwinHeritabilityCalculator() {
  const [mz, setMz] = useState(0.8);
  const [dz, setDz] = useState(0.5);
  const [bias, setBias] = useState(0);
  const h = 2 * (mz - dz);
  const c = 2 * dz - mz;
  const e = 1 - mz;
  const mzAdj = Math.max(dz, mz - bias);
  const h2 = 2 * (mzAdj - dz);
  const c2 = 2 * dz - mzAdj;
  const e2 = 1 - mz;
  const c2Bias = bias > 0 ? c2 + (mz - mzAdj) : c2;

  let warning = "";
  if (dz > mz) warning = "Fraternal twins are more alike than identical twins here. The simple twin model cannot produce this; in real data it would point to a problem such as sampling error.";
  else if (h > 1) warning = "Identical twins are more than twice as alike as fraternal twins. The formula gives a heritability above 100%, a sign that the simple additive model does not fit (for example, genes interacting with each other).";
  else if (c < 0) warning = "The shared-environment estimate is below zero, which is impossible as a real share. It suggests genetic effects that are not simply additive; the shares shown are clipped at zero.";

  return (
    <Frame
      title="Try it: heritability from twin correlations"
      caption="Uses Falconer's formula, heritability = 2 × (identical-twin correlation − fraternal-twin correlation), and the matching estimates for shared and non-shared environment from the same simple model. The dots are simulated pairs to show what each correlation looks like, not real twins. Remember what the answer means: a share of the differences between people in one population at one time, not a share of any one person."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill
            key={p.label}
            active={Math.abs(mz - p.mz) < 1e-9 && Math.abs(dz - p.dz) < 1e-9}
            onClick={() => {
              setMz(p.mz);
              setDz(p.dz);
              setBias(0);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Identical (MZ) twin correlation" value={mz} min={0} max={1} step={0.01} onChange={setMz} format={(v) => v.toFixed(2)} />
        <Slider label="Fraternal (DZ) twin correlation" value={dz} min={0} max={1} step={0.01} onChange={setDz} format={(v) => v.toFixed(2)} />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-4">
        <Scatter r={mz} seed={11} label="Identical pairs" colour={C.a} />
        <Scatter r={dz} seed={23} label="Fraternal pairs" colour={C.b} />
      </div>
      <p className="mt-2 text-sm">
        Heritability ≈ 2 × ({mz.toFixed(2)} − {dz.toFixed(2)}) = <strong className="tabular-nums">{h.toFixed(2)}</strong>
      </p>
      <div className="mt-2">
        <Stack h={h} c={c} e={e} title="Estimated shares of the variation (equal environments assumed)" />
      </div>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          Genes (h²)
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.good }} />
          Shared environment (c²)
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          Non-shared environment and error (e²)
        </span>
      </div>
      {warning && <p className="mt-2 text-sm" style={{ color: C.bad }}>{warning}</p>}

      <div className="mt-5 border-t border-line pt-4">
        <p className="text-sm font-semibold">What if identical twins are treated more alike?</p>
        <p className="mt-1 text-sm text-muted">
          Suppose part of the identical twins&apos; similarity comes not from genes but from sharing a more similar environment than fraternal twins do. That breaks the equal
          environments assumption. Set how much of the identical-twin correlation is due to this.
        </p>
        <div className="mt-2">
          <Slider label="Extra similarity from environment" value={bias} min={0} max={0.3} step={0.01} onChange={setBias} format={(v) => v.toFixed(2)} />
        </div>
        <div className="mt-2">
          <Stack h={h2} c={c2Bias} e={e2} title="Shares if that extra similarity is really environmental" />
        </div>
        <p className="mt-2 text-sm">
          The formula would report <strong className="tabular-nums">{pct(Math.max(0, h))}</strong> heritability; with this violation the genetic share is really{" "}
          <strong className="tabular-nums">{pct(Math.max(0, h2))}</strong>. Every 0.01 of extra identical-twin similarity inflates the estimate by 0.02.
        </p>
      </div>
    </Frame>
  );
}

"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, phi, pct } from "../shared";

// Two normal curves separated by a standardised effect size (Cohen's d or Hedges' g). The curves are a
// model: real outcome scores are not exactly normal. Preset values come from the lesson that uses it.
type Preset = { label: string; d: number; note?: string };

const W = 640;
const H = 240;
const PAD = { l: 16, r: 16, t: 16, b: 34 };
const XMIN = -3.5;
const XMAX = 4.7;

const pdf = (z: number) => Math.exp(-(z * z) / 2) / Math.sqrt(2 * Math.PI);

export function TreatmentEffectCurves({
  title = "Try it: what does an effect size look like?",
  presets = [],
  initial = 0.5,
  treatedLabel = "Treated group",
  controlLabel = "Control group",
  caption,
}: {
  title?: string;
  presets?: Preset[];
  initial?: number;
  treatedLabel?: string;
  controlLabel?: string;
  caption?: string;
}) {
  const [d, setD] = useState(initial);
  const active = presets.find((p) => Math.abs(p.d - d) < 1e-9);

  const x = (z: number) => PAD.l + ((z - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);
  const peak = pdf(0);
  const y = (v: number) => PAD.t + (1 - v / peak) * (H - PAD.t - PAD.b);
  const zs: number[] = [];
  for (let z = XMIN; z <= XMAX + 1e-9; z += 0.05) zs.push(z);
  const curve = (shift: number) => zs.map((z) => `${x(z)},${y(pdf(z - shift))}`).join(" ");
  const overlapPts = zs.map((z) => `${x(z)},${y(Math.min(pdf(z), pdf(z - d)))}`);
  const overlapPath = `M ${x(XMIN)},${y(0)} L ${overlapPts.join(" L ")} L ${x(XMAX)},${y(0)} Z`;

  const u3 = phi(d); // share of the control group below the average treated person
  const ovl = 2 * phi(-Math.abs(d) / 2); // overlapping area of the two curves
  const sup = phi(d / Math.SQRT2); // chance a random treated person beats a random control

  return (
    <Frame
      title={title}
      caption={
        caption ??
        "A model, not data: two idealised bell curves of outcome scores, one shifted by the effect size. Higher means better outcome. The figures below are standard conversions from the normal curve."
      }
    >
      {presets.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <Pill key={p.label} active={active?.label === p.label} onClick={() => setD(p.d)}>
              {p.label}
            </Pill>
          ))}
        </div>
      )}
      <div className="mt-3">
        <Slider label="Effect size (d)" value={d} min={0} max={1.5} step={0.01} onChange={setD} format={(v) => v.toFixed(2)} />
      </div>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          {controlLabel}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          {treatedLabel}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Two bell curves separated by an effect size of ${d.toFixed(2)}. They overlap by about ${pct(ovl)}. The average person in the ${treatedLabel.toLowerCase()} scores higher than about ${pct(u3)} of the ${controlLabel.toLowerCase()}.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        <path d={overlapPath} fill={C.soft} fillOpacity="0.25" />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={curve(0)} />
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={curve(d)} />
        <line x1={x(0)} x2={x(0)} y1={y(peak)} y2={y(0)} stroke={C.b} strokeDasharray="4 4" />
        <line x1={x(d)} x2={x(d)} y1={y(peak)} y2={y(0)} stroke={C.a} strokeDasharray="4 4" />
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
          outcome score (worse to better)
        </text>
      </svg>
      <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-3" aria-live="polite">
        <div>
          <dt className="text-muted">Average treated person beats</dt>
          <dd className="font-semibold tabular-nums">{pct(u3)} of controls</dd>
        </div>
        <div>
          <dt className="text-muted">Curves overlap by</dt>
          <dd className="font-semibold tabular-nums">{pct(ovl)}</dd>
        </div>
        <div>
          <dt className="text-muted">Random treated person beats random control</dt>
          <dd className="font-semibold tabular-nums">{pct(sup)} of the time</dd>
        </div>
      </dl>
      {active?.note && <p className="mt-2 text-sm text-muted">{active.note}</p>}
    </Frame>
  );
}

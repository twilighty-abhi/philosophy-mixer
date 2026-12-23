"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, phi } from "../shared";

// Two idealised normal curves with equal spread, shifted by a standardised difference d.
// Only the preset d values come from the lesson's sources; the curves themselves are a model.
// Positive d means the men's average is higher; negative d means the women's average is higher.
type Preset = { label: string; d: number; neutral?: boolean; note: string };

const PRESETS: Preset[] = [
  { label: "Science achievement, 0.01", d: 0.01, note: "Brunner and colleagues (2026), student assessments in 112 countries. A preprint, not yet peer reviewed." },
  { label: "Average size across 386 effects, 0.21", d: 0.21, neutral: true, note: "Zell, Krizan and Teeter (2015). This is an average size with the direction ignored: on some traits men's average is higher, on others women's." },
  { label: "Interest in social sciences, -0.33", d: -0.33, note: "Su and Rounds (2015). Women's average interest higher." },
  { label: "Interest in medical services, -0.40", d: -0.4, note: "Su and Rounds (2015). Women's average interest higher." },
  { label: "Mental rotation, 0.60", d: 0.6, note: "Hervin and Gibson (2026), 41 studies. 95% confidence interval 0.54 to 0.67." },
  { label: "Engineering interest, low end 0.83", d: 0.83, note: "Su and Rounds (2015). The reported range for engineering interests was 0.83 to 1.21; this is its low end." },
  { label: "Engineering interest, high end 1.21", d: 1.21, note: "Su and Rounds (2015). The high end of the 0.83 to 1.21 range." },
];

const W = 640;
const H = 230;
const PAD = { l: 16, r: 16, t: 16, b: 36 };
const LIM = 3.8;

export function SexDifferenceOverlap() {
  const [d, setD] = useState(0.21);
  const [presetIdx, setPresetIdx] = useState<number | null>(1);
  const preset = presetIdx === null ? null : PRESETS[presetIdx];
  const neutral = preset?.neutral ?? false;

  const x = (v: number) => PAD.l + ((v + LIM) / (2 * LIM)) * (W - PAD.l - PAD.r);
  const peak = 1 / Math.sqrt(2 * Math.PI);
  const y = (v: number) => H - PAD.b - (v / peak) * (H - PAD.t - PAD.b);
  const curve = (mu: number) => {
    const pts: string[] = [];
    for (let v = -LIM; v <= LIM + 1e-9; v += 0.05) pts.push(`${x(v).toFixed(1)},${y(Math.exp(-((v - mu) ** 2) / 2) * peak).toFixed(1)}`);
    return pts.join(" ");
  };

  const muMen = d / 2;
  const muWomen = -d / 2;
  const a = Math.abs(d);
  const overlap = 2 * phi(-a / 2);
  const superiority = phi(a / Math.SQRT2);
  const aboveMean = phi(a);

  const menLabel = neutral ? "Group A" : "Men";
  const womenLabel = neutral ? "Group B" : "Women";
  const higher = a < 0.005 ? null : d > 0 ? menLabel : womenLabel;
  const lower = higher === menLabel ? womenLabel : menLabel;
  const low = (s: string) => (neutral ? s : s.toLowerCase());

  return (
    <Frame
      title="How much do two groups overlap at a given effect size?"
      caption="A model, not real score data. The curves are idealised bell shapes with equal spread; only the preset effect sizes come from the studies named. The percentages are what those effect sizes imply if scores really are normally spread, which real data only roughly are."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p, k) => (
          <Pill
            key={p.label}
            active={presetIdx === k}
            onClick={() => {
              setPresetIdx(k);
              setD(p.d);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3">
        <Slider
          label="Or set your own d"
          value={d}
          min={-1.5}
          max={1.5}
          step={0.01}
          onChange={(v) => {
            setD(v);
            setPresetIdx(null);
          }}
          format={(v) => v.toFixed(2)}
        />
      </div>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          {menLabel}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          {womenLabel}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Two bell curves ${a.toFixed(2)} standard deviations apart. They overlap by ${Math.round(overlap * 100)}%. ${
          higher ? `A randomly chosen person from ${low(higher)} scores higher than one from ${low(lower)} ${Math.round(superiority * 100)}% of the time.` : "The averages are essentially equal."
        }`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.grid} />
        <polyline points={curve(muWomen)} fill={C.b} fillOpacity={0.18} stroke={C.b} strokeWidth={2} />
        <polyline points={curve(muMen)} fill={C.a} fillOpacity={0.18} stroke={C.a} strokeWidth={2} />
        <line x1={x(muWomen)} x2={x(muWomen)} y1={y(peak)} y2={H - PAD.b} stroke={C.b} strokeDasharray="4 4" />
        <line x1={x(muMen)} x2={x(muMen)} y1={y(peak)} y2={H - PAD.b} stroke={C.a} strokeDasharray="4 4" />
        <text x={PAD.l} y={H - 10} fontSize="12" fill={C.soft}>
          ← lower score
        </text>
        <text x={W - PAD.r} y={H - 10} textAnchor="end" fontSize="12" fill={C.soft}>
          higher score →
        </text>
      </svg>
      <div className="mt-2 grid gap-2 text-sm sm:grid-cols-3">
        <p>
          Overlap of the two curves: <strong className="tabular-nums">{Math.round(overlap * 100)}%</strong>
        </p>
        <p>
          Pick one person from each group at random. The one from the higher-average group scores higher:{" "}
          <strong className="tabular-nums">{Math.round(superiority * 100)}%</strong>
          <span className="text-muted"> of the time (50% means no difference)</span>
        </p>
        <p>
          {higher ? `Share of ${low(higher)} above ${low(lower)}'s average: ` : "Share of either group above the other's average: "}
          <strong className="tabular-nums">{Math.round(aboveMean * 100)}%</strong>
        </p>
      </div>
      {preset && <p className="mt-2 text-xs text-muted">{preset.note}</p>}
    </Frame>
  );
}

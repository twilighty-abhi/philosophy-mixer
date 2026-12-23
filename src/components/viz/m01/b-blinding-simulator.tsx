"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Illustrative model, not data. 40 imaginary studies compare a treatment with a placebo,
// 30 people per group. If participants know their group, they act the part (demand).
// If the people scoring outcomes know, their expectations nudge the scores (expectancy).
type Design = "open" | "single" | "double";
const DESIGNS: { key: Design; label: string; part: boolean; scorer: boolean }[] = [
  { key: "open", label: "Open: everyone knows", part: true, scorer: true },
  { key: "single", label: "Single-blind: participants do not know", part: false, scorer: true },
  { key: "double", label: "Double-blind: nobody knows", part: false, scorer: false },
];

const W = 640;
const H = 170;
const LO = -0.4;
const HI = 1.2;

export function BlindingSimulator() {
  const [design, setDesign] = useState<Design>("open");
  const [truth, setTruth] = useState(0);
  const [bias, setBias] = useState(0.5);
  const [seed, setSeed] = useState(2);
  const d = DESIGNS.find((x) => x.key === design)!;

  const studies = useMemo(() => {
    const r = rng(seed);
    const se = Math.sqrt(2 / 30);
    return Array.from({ length: 40 }, () => truth + (d.part ? 0.5 * bias : 0) + (d.scorer ? 0.5 * bias : 0) + se * gauss(r));
  }, [truth, bias, seed, d.part, d.scorer]);
  const mean = studies.reduce((a, b) => a + b, 0) / studies.length;

  const x = (v: number) => 30 + ((Math.max(LO, Math.min(HI, v)) - LO) / (HI - LO)) * (W - 60);
  const jitter = useMemo(() => {
    const r = rng(99);
    return studies.map(() => r());
  }, [studies]);

  return (
    <Frame
      title="Try it: what blinding removes"
      caption="An illustrative model, not data. Each dot is one imaginary study's measured effect of a treatment compared with a placebo, in standard deviations. Set the true effect to zero: in an open study the dots still pile up to the right, because participants act the part and scorers see what they expect. Blinding strips those biases out, leaving the true effect plus chance."
    >
      <div className="flex flex-wrap gap-2">
        {DESIGNS.map((x) => (
          <Pill key={x.key} active={design === x.key} onClick={() => setDesign(x.key)}>
            {x.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="True effect of the treatment" value={truth} min={0} max={0.6} step={0.05} onChange={setTruth} format={(v) => v.toFixed(2)} />
        <Slider label="Strength of expectations" value={bias} min={0} max={1} step={0.05} onChange={setBias} format={(v) => v.toFixed(2)} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${d.label}. 40 simulated studies. True effect ${truth.toFixed(2)}; average measured effect ${mean.toFixed(2)}.`}
      >
        <line x1={30} x2={W - 30} y1={120} y2={120} stroke={C.soft} />
        {[-0.4, 0, 0.4, 0.8, 1.2].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={116} y2={124} stroke={C.soft} />
            <text x={x(t)} y={140} textAnchor="middle" fontSize="11" fill={C.soft}>
              {t.toFixed(1)}
            </text>
          </g>
        ))}
        <text x={W / 2} y={160} textAnchor="middle" fontSize="11" fill={C.soft}>
          measured effect (treatment minus placebo)
        </text>
        {studies.map((v, i) => (
          <circle key={i} cx={x(v)} cy={30 + jitter[i] * 80} r={4} fill={C.a} opacity={0.75} />
        ))}
        <line x1={x(truth)} x2={x(truth)} y1={18} y2={120} stroke={C.good} strokeWidth="2.5" />
        <text x={x(truth) + 5} y={16} fontSize="11" fill={C.good}>
          true effect
        </text>
        <line x1={x(mean)} x2={x(mean)} y1={24} y2={120} stroke={C.b} strokeWidth="2" strokeDasharray="5 4" />
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          True effect <strong className="tabular-nums" style={{ color: C.good }}>{truth.toFixed(2)}</strong> · average measured{" "}
          <strong className="tabular-nums" style={{ color: C.b }}>{mean.toFixed(2)}</strong>
          <span className="text-muted"> (dashed line)</span>
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
          Run 40 new studies
        </button>
      </div>
    </Frame>
  );
}

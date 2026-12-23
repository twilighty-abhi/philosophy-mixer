"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

const N = 300;
const ACC = 0.7;
const W = 640;
const H = 280;
const PAD = { l: 48, r: 16, t: 14, b: 40 };
const BINS = [50, 60, 70, 80, 90];

// Simulated learner, not real data. Each question has its own chance p of being answered
// correctly, averaging 0.7. Resolution sets how much p varies from question to question and
// how closely confidence follows it; bias shifts every rating. Ratings are kept within 50-100.
function simulate(bias: number, res: number, seed: number) {
  const rand = rng(seed);
  const items = Array.from({ length: N }, () => {
    const p = Math.max(0.5, Math.min(0.99, ACC + res * 0.15 * gauss(rand)));
    const correct = rand() < p;
    const c = p * 100 + bias + gauss(rand) * 3;
    return { correct, conf: Math.max(50, Math.min(100, c)) };
  });
  const bins = BINS.map((lo) => {
    const xs = items.filter((d) => d.conf >= lo && (lo === 90 ? d.conf <= 100 : d.conf < lo + 10));
    return {
      lo,
      n: xs.length,
      conf: xs.length ? xs.reduce((s, d) => s + d.conf, 0) / xs.length : NaN,
      acc: xs.length ? (xs.filter((d) => d.correct).length / xs.length) * 100 : NaN,
    };
  });
  const meanConf = items.reduce((s, d) => s + d.conf, 0) / N;
  const acc = (items.filter((d) => d.correct).length / N) * 100;
  const right = items.filter((d) => d.correct);
  const wrong = items.filter((d) => !d.correct);
  const mean = (xs: typeof items) => (xs.length ? xs.reduce((s, d) => s + d.conf, 0) / xs.length : NaN);
  return { bins, meanConf, acc, gap: mean(right) - mean(wrong) };
}

const PRESETS = [
  { label: "Calibrated, no resolution", bias: 0, res: 0 },
  { label: "Good resolution, overconfident", bias: 15, res: 1 },
  { label: "Good at both", bias: 0, res: 1 },
];

export function MetacognitionCalibrationResolution() {
  const [bias, setBias] = useState(0);
  const [res, setRes] = useState(0);
  const r = useMemo(() => simulate(bias, res, 21), [bias, res]);
  const x = (v: number) => PAD.l + ((v - 50) / 50) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / 100) * (H - PAD.t - PAD.b);
  const pts = r.bins.filter((b) => b.n >= 5);
  const over = r.meanConf - r.acc;

  return (
    <Frame
      title="Model: calibration and resolution are different things"
      caption="A simulation of one learner answering 300 questions, about 70% of them correctly. It is not real data. Resolution controls how much the learner's confidence rises and falls with how likely each answer really is to be right. Bias shifts every rating up or down. Dots show the accuracy within each confidence band (bands with fewer than 5 answers are hidden)."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill
            key={p.label}
            active={bias === p.bias && res === p.res}
            onClick={() => {
              setBias(p.bias);
              setRes(p.res);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Bias (over or under)" value={bias} min={-15} max={20} step={1} onChange={setBias} format={(v) => `${v > 0 ? "+" : ""}${v} pts`} />
        <Slider label="Resolution" value={res} min={0} max={1} step={0.05} onChange={setRes} format={(v) => v.toFixed(2)} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Calibration curve. Mean confidence ${Math.round(r.meanConf)}%, accuracy ${Math.round(r.acc)}%. Confidence is ${r.gap.toFixed(0)} points higher for right answers than wrong ones. ${pts
          .map((b) => `Band ${b.lo} to ${b.lo + 10}: ${Math.round(b.acc)}% correct from ${b.n} answers`)
          .join(". ")}.`}
      >
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}%
            </text>
          </g>
        ))}
        {[50, 60, 70, 80, 90, 100].map((v) => (
          <text key={v} x={x(v)} y={H - 22} textAnchor="middle" fontSize="11" fill={C.soft}>
            {v}%
          </text>
        ))}
        <text x={(W + PAD.l) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          stated confidence
        </text>
        <line x1={x(50)} y1={y(50)} x2={x(100)} y2={y(100)} stroke={C.soft} strokeDasharray="5 5" />
        <text x={x(96)} y={y(100) + 14} textAnchor="end" fontSize="11" fill={C.soft}>
          perfect calibration
        </text>
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={pts.map((b) => `${x(b.conf)},${y(b.acc)}`).join(" ")} />
        {pts.map((b) => (
          <circle key={b.lo} cx={x(b.conf)} cy={y(b.acc)} r={4 + Math.sqrt(b.n) / 2} fill={C.a} fillOpacity="0.7" />
        ))}
      </svg>
      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
        <p>
          <strong>Calibration:</strong> mean confidence {Math.round(r.meanConf)}% vs accuracy {Math.round(r.acc)}%{" "}
          <span className="text-muted">
            ({Math.abs(over) < 3 ? "well calibrated overall" : over > 0 ? `overconfident by ${Math.round(over)} points` : `underconfident by ${Math.round(-over)} points`})
          </span>
        </p>
        <p>
          <strong>Resolution:</strong> right answers rated {r.gap.toFixed(0)} points higher than wrong ones{" "}
          <span className="text-muted">({r.gap < 4 ? "confidence barely separates right from wrong" : "confidence separates right from wrong"})</span>
        </p>
      </div>
    </Frame>
  );
}

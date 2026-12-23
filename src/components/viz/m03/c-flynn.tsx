"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, phi } from "../shared";

// A fixed norm (mean 100, SD 15, set in the norm year) and a population whose
// average score on that same test drifts upward at a chosen rate. The rates are
// the average yearly gains reported by Pietschnig and Voracek (2015); the curves
// themselves are a model, not data.
const RATES = [
  { key: "full", label: "Full-scale IQ", rate: 0.28 },
  { key: "fluid", label: "Fluid reasoning", rate: 0.41 },
  { key: "spatial", label: "Spatial", rate: 0.3 },
  { key: "cryst", label: "Crystallised", rate: 0.21 },
];

const W = 640;
const H = 260;
const PAD = { l: 20, r: 20, t: 16, b: 40 };
const LO = 40;
const HI = 175;
const x = (iq: number) => PAD.l + ((iq - LO) / (HI - LO)) * (W - PAD.l - PAD.r);
const dens = (iq: number, mean: number) => Math.exp(-0.5 * ((iq - mean) / 15) ** 2);
const y = (d: number) => H - PAD.b - d * (H - PAD.t - PAD.b);
const curve = (mean: number) => {
  const pts: string[] = [];
  for (let iq = LO; iq <= HI; iq += 1) pts.push(`${x(iq).toFixed(1)},${y(dens(iq, mean)).toFixed(1)}`);
  return pts.join(" ");
};

export function FlynnCurve() {
  const [ri, setRi] = useState(0);
  const [years, setYears] = useState(30);
  const [renorm, setRenorm] = useState(false);
  const rate = RATES[ri].rate;
  const gain = rate * years;
  const shownMean = renorm ? 100 : 100 + gain;
  const above130 = 1 - phi((130 - shownMean) / 15);
  const below70 = phi((70 - shownMean) / 15);

  return (
    <Frame
      title="The Flynn effect: what a slow drift does to a fixed norm"
      caption="A model, not data. The yearly gains are the averages from Pietschnig and Voracek's 2015 meta-analysis (271 samples, 1909 to 2013), which also found that gains have been smaller in recent decades and have reversed in some countries. Real populations do not drift at a steady rate forever."
    >
      <div className="flex flex-wrap gap-2">
        {RATES.map((r, i) => (
          <Pill key={r.key} active={ri === i} onClick={() => setRi(i)}>
            {r.label}: {r.rate} a year
          </Pill>
        ))}
      </div>
      <div className="mt-3">
        <Slider label="Years since the test was normed" value={years} min={0} max={60} step={1} onChange={setYears} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Grey curve: the norm group, average 100. Blue curve: the population ${years} years later, averaging ${shownMean.toFixed(1)} ${renorm ? "after re-norming" : "on the old norm"}. ${Math.round(above130 * 1000) / 10}% score above 130.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        {[70, 85, 100, 115, 130, 145, 160].map((v) => (
          <g key={v}>
            <line x1={x(v)} x2={x(v)} y1={y(0)} y2={y(0) + 4} stroke={C.soft} />
            <text x={x(v)} y={y(0) + 17} textAnchor="middle" fontSize="11" fill={C.soft}>
              {v}
            </text>
          </g>
        ))}
        <line x1={x(130)} x2={x(130)} y1={PAD.t} y2={y(0)} stroke={C.good} strokeDasharray="4 4" />
        <line x1={x(70)} x2={x(70)} y1={PAD.t} y2={y(0)} stroke={C.bad} strokeDasharray="4 4" />
        <polyline points={curve(100)} fill="none" stroke={C.soft} strokeWidth="2" strokeDasharray="6 4" />
        <polyline points={curve(shownMean)} fill="none" stroke={C.a} strokeWidth="3" style={{ transition: "all 200ms" }} />
        <line x1={x(shownMean)} x2={x(shownMean)} y1={y(1)} y2={y(0)} stroke={C.a} />
        <text x={x(100)} y={PAD.t + 2} textAnchor="middle" fontSize="11" fill={C.soft}>
          norm group
        </text>
        <text x={x(shownMean) + 6} y={y(0.85)} fontSize="12" fill={C.a}>
          {years} years later: {shownMean.toFixed(1)}
        </text>
        <text x={W / 2} y={H - 4} textAnchor="middle" fontSize="12" fill="currentColor">
          Score on the test{renorm ? " (re-normed)" : " (old norms)"}
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
        <Pill active={!renorm} onClick={() => setRenorm(false)}>
          Score against the old norms
        </Pill>
        <Pill active={renorm} onClick={() => setRenorm(true)}>
          Re-norm the test today
        </Pill>
      </div>
      <p className="mt-3 text-sm">
        At {rate} points a year, {years} years adds about <strong className="tabular-nums">{gain.toFixed(1)}</strong> points.{" "}
        {renorm ? (
          <>Re-norming resets the average to 100, so the same raw performance now earns a lower IQ score.</>
        ) : (
          <>
            On the old norms, <strong className="tabular-nums">{(above130 * 100).toFixed(1)}%</strong> of today&apos;s population would score above 130 (2.3% in the norm group) and{" "}
            <strong className="tabular-nums">{(below70 * 100).toFixed(1)}%</strong> below 70 (2.3% in the norm group).
          </>
        )}
      </p>
    </Frame>
  );
}

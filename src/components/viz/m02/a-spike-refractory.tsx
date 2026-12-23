"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider } from "../shared";

const W = 640;
const H = 280;
const PAD = { l: 52, r: 14, t: 14, b: 34 };
const T = 16; // ms shown
const DT = 0.01;
const VMIN = -90;
const VMAX = 50;

const REST = -70;
const THRESH = -55;
const PEAK = 35;
const AHP = -80;
const TAU = 2; // membrane time constant (ms), illustrative
const ABS = 2; // absolute refractory: from spike start, ms (spike itself plus about 1 ms)
const REL = 1.6; // relative refractory decay constant, ms
const P1 = 2; // first stimulus time, ms
const PULSE = 0.3; // pulse length, ms

type Outcome = "spike" | "weak" | "absolute" | "relative";

// Illustrative model, not Hodgkin-Huxley. A leaky membrane is pushed by brief current
// pulses. Crossing threshold triggers a fixed-shape spike, then an absolute refractory
// window (no spike possible) and a relative one (threshold temporarily raised).
function run(pulses: { t: number; amp: number }[]) {
  const pts: [number, number][] = [];
  const spikes: number[] = [];
  let v = REST;
  let spikeAt = -Infinity;
  for (let t = 0; t <= T + 1e-9; t += DT) {
    const since = t - spikeAt;
    let input = 0;
    for (const p of pulses) if (t >= p.t && t < p.t + PULSE) input += p.amp / PULSE;
    if (since < 1) {
      // fixed spike shape: fast rise, then fall to the afterhyperpolarisation
      v = since < 0.35 ? THRESH + (PEAK - THRESH) * (since / 0.35) : PEAK + (AHP - PEAK) * ((since - 0.35) / 0.65);
    } else {
      v += DT * ((REST - v) / TAU + input);
      const theta = since < ABS ? Infinity : THRESH + 25 * Math.exp(-(since - ABS) / REL);
      if (v >= theta) {
        spikeAt = t;
        spikes.push(t);
      }
    }
    pts.push([t, Math.max(VMIN, Math.min(VMAX, v))]);
  }
  return { pts, spikes };
}

function simulate(s1: number, s2: number, gap: number) {
  const pulses = [
    { t: P1, amp: s1 * 0.3 },
    { t: P1 + gap, amp: s2 * 0.3 },
  ];
  const { pts, spikes } = run(pulses);
  const outcome: Outcome[] = pulses.map((p, i) => {
    if (p.amp === 0) return "weak";
    if (spikes.some((s) => s >= p.t && s < p.t + 1.5 && (i === 1 || s < pulses[1].t))) return "spike";
    const before = spikes.filter((s) => s < p.t);
    const prev = before[before.length - 1];
    if (prev !== undefined && p.t - prev < ABS) return "absolute";
    // would this pulse have fired on its own, with no earlier spike?
    const alone = run([{ t: P1, amp: p.amp }]).spikes.length > 0;
    if (prev !== undefined && alone) return "relative";
    return "weak";
  });
  return { pts, spikes, pulses, outcome };
}

const WORDS: Record<Outcome, string> = {
  spike: "fired a spike",
  weak: "too weak: the voltage stayed below threshold and faded",
  absolute: "arrived in the absolute refractory period: no spike was possible",
  relative: "arrived in the relative refractory period: it would need a stronger push",
};

export function SpikeRefractoryLab() {
  const [s1, setS1] = useState(60);
  const [s2, setS2] = useState(60);
  const [gap, setGap] = useState(9);
  const { pts, spikes, pulses, outcome } = useMemo(() => simulate(s1, s2, gap), [s1, s2, gap]);
  const x = (t: number) => PAD.l + (t / T) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + ((VMAX - v) / (VMAX - VMIN)) * (H - PAD.t - PAD.b);
  const first = spikes[0];

  return (
    <Frame
      title="Try it: threshold, all or none, and the refractory period"
      caption="An illustrative model, not real recordings or the full Hodgkin-Huxley equations. The landmark voltages (rest about -70 mV, threshold about -55 mV, peak about +30 to +40 mV) are typical textbook values. Real refractory periods vary between neurons."
    >
      <div className="space-y-2">
        <Slider label="First stimulus strength" value={s1} min={0} max={100} step={1} onChange={setS1} format={(v) => `${v}%`} />
        <Slider label="Second stimulus strength" value={s2} min={0} max={100} step={1} onChange={setS2} format={(v) => `${v}%`} />
        <Slider label="Gap between stimuli" value={gap} min={0.5} max={12} step={0.25} onChange={setGap} format={(v) => `${v} ms`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Membrane voltage over ${T} milliseconds. ${spikes.length} spike${spikes.length === 1 ? "" : "s"}. First stimulus ${WORDS[outcome[0]]}. Second stimulus ${WORDS[outcome[1]]}.`}
      >
        {first !== undefined && (
          <g>
            <rect x={x(first)} y={PAD.t} width={x(first + ABS) - x(first)} height={H - PAD.t - PAD.b} fill={C.bad} opacity="0.12" />
            <rect x={x(first + ABS)} y={PAD.t} width={Math.max(0, x(Math.min(T, first + ABS + 3 * REL)) - x(first + ABS))} height={H - PAD.t - PAD.b} fill={C.b} opacity="0.08" />
            <text x={x(first) + 3} y={PAD.t + 12} fontSize="10" fill={C.bad}>
              absolute
            </text>
            <text x={x(first + ABS) + 3} y={PAD.t + 12} fontSize="10" fill={C.b}>
              relative
            </text>
          </g>
        )}
        {[-80, -60, -40, -20, 0, 20, 40].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {v}
            </text>
          </g>
        ))}
        <text x={14} y={PAD.t + (H - PAD.t - PAD.b) / 2} fontSize="11" fill={C.soft} transform={`rotate(-90 14 ${PAD.t + (H - PAD.t - PAD.b) / 2})`} textAnchor="middle">
          millivolts
        </text>
        {[0, 2, 4, 6, 8, 10, 12, 14, 16].map((t) => (
          <text key={t} x={x(t)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
            {t} ms
          </text>
        ))}
        <line x1={PAD.l} x2={W - PAD.r} y1={y(REST)} y2={y(REST)} stroke={C.soft} strokeDasharray="2 4" />
        <text x={W - PAD.r - 4} y={y(REST) + 14} textAnchor="end" fontSize="10" fill={C.soft}>
          rest -70
        </text>
        <line x1={PAD.l} x2={W - PAD.r} y1={y(THRESH)} y2={y(THRESH)} stroke={C.bad} strokeDasharray="5 4" />
        <text x={W - PAD.r - 4} y={y(THRESH) - 5} textAnchor="end" fontSize="10" fill={C.bad}>
          threshold -55
        </text>
        {pulses.map((p, i) => (
          <g key={i}>
            <line x1={x(p.t)} x2={x(p.t)} y1={H - PAD.b} y2={H - PAD.b - 8 - p.amp} stroke={C.good} strokeWidth="3" />
            <text x={x(p.t)} y={H - PAD.b - 12 - p.amp} textAnchor="middle" fontSize="10" fill={C.good}>
              {i + 1}
            </text>
          </g>
        ))}
        <polyline fill="none" stroke={C.a} strokeWidth="2.2" points={pts.filter((_, i) => i % 2 === 0).map(([t, v]) => `${x(t).toFixed(1)},${y(v).toFixed(1)}`).join(" ")} />
      </svg>
      <ul className="mt-2 space-y-1 text-sm">
        <li>
          <strong>Stimulus 1</strong> {WORDS[outcome[0]]}.
        </li>
        <li>
          <strong>Stimulus 2</strong> {WORDS[outcome[1]]}.
        </li>
      </ul>
      <p className="mt-2 text-sm text-muted">Things to try: find the weakest first stimulus that fires. Then raise it to 100% and check whether the spike gets any taller. Finally, shrink the gap until the second spike fails.</p>
    </Frame>
  );
}

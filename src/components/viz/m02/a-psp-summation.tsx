"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill } from "../shared";

type Kind = "E" | "I";
type Site = 0 | 1 | 2; // 0 near the cell body, 2 far out on the dendrite
type Input = { t: number; kind: Kind; site: Site };

const W = 640;
const DIAG_H = 70;
const TR_H = 220;
const H = DIAG_H + TR_H;
const PAD = { l: 48, r: 14, t: DIAG_H + 10, b: 30 };
const T = 30; // ms
const DT = 0.05;
const VMIN = -85;
const VMAX = 40;
const REST = -70;
const THRESH = -55;
const MAX_INPUTS = 14;

// Illustrative model. Sizes are exaggerated so a handful of inputs can matter:
// real single-synapse potentials are usually well under a millivolt.
const AMP: Record<Kind, number> = { E: 6, I: -5 };
const ATTEN = [1, 0.7, 0.45]; // potentials fade with distance from the cell body
const DELAY = [0.3, 0.9, 1.6];
const TPEAK = [2, 2.6, 3.4];
const SITE_NAME = ["near the cell body", "middle of the dendrite", "far out on the dendrite"];

function alpha(tau: number, tp: number) {
  return tau <= 0 ? 0 : (tau / tp) * Math.exp(1 - tau / tp);
}

function simulate(inputs: Input[]) {
  const pts: [number, number][] = [];
  const spikes: number[] = [];
  let reset = 0;
  let spikeAt = -Infinity;
  for (let t = 0; t <= T + 1e-9; t += DT) {
    let psp = 0;
    for (const p of inputs) psp += AMP[p.kind] * ATTEN[p.site] * alpha(t - p.t - DELAY[p.site], TPEAK[p.site]);
    reset *= Math.exp(-DT / 3);
    const since = t - spikeAt;
    let v: number;
    if (since < 1) {
      v = since < 0.35 ? THRESH + (35 - THRESH) * (since / 0.35) : 35 + (-80 - 35) * ((since - 0.35) / 0.65);
    } else {
      v = REST + psp - reset;
      if (since > 2 && v >= THRESH) {
        spikes.push(t);
        spikeAt = t;
        reset = psp + 10; // after the spike, the membrane drops below rest and recovers
      }
    }
    pts.push([t, Math.max(VMIN, Math.min(VMAX, v))]);
  }
  const peak = Math.max(...pts.filter(([t]) => spikes.every((s) => t < s || t > s + 1)).map(([, v]) => v));
  return { pts, spikes, peak };
}

const PRESETS: Record<string, { label: string; inputs: Input[] }> = {
  one: { label: "One input", inputs: [{ t: 5, kind: "E", site: 0 }] },
  spatial: {
    label: "Spatial summation",
    inputs: [
      { t: 5, kind: "E", site: 0 },
      { t: 5, kind: "E", site: 0 },
      { t: 5, kind: "E", site: 1 },
      { t: 5, kind: "E", site: 1 },
    ],
  },
  temporal: {
    label: "Temporal summation",
    inputs: [
      { t: 4, kind: "E", site: 0 },
      { t: 5.5, kind: "E", site: 0 },
      { t: 7, kind: "E", site: 0 },
      { t: 18, kind: "E", site: 0 },
      { t: 25, kind: "E", site: 0 },
    ],
  },
  inhibit: {
    label: "Inhibition cancels",
    inputs: [
      { t: 5, kind: "E", site: 0 },
      { t: 5, kind: "E", site: 0 },
      { t: 5, kind: "E", site: 1 },
      { t: 5, kind: "E", site: 1 },
      { t: 4.5, kind: "I", site: 0 },
      { t: 4.5, kind: "I", site: 0 },
    ],
  },
  far: {
    label: "Far inputs fade",
    inputs: [
      { t: 5, kind: "E", site: 2 },
      { t: 5, kind: "E", site: 2 },
      { t: 5, kind: "E", site: 2 },
      { t: 5, kind: "E", site: 2 },
    ],
  },
};

export function PspSummation() {
  const [inputs, setInputs] = useState<Input[]>(PRESETS.one.inputs);
  const [preset, setPreset] = useState("one");
  const [kind, setKind] = useState<Kind>("E");
  const [site, setSite] = useState<Site>(0);
  const { pts, spikes, peak } = useMemo(() => simulate(inputs), [inputs]);

  const x = (t: number) => PAD.l + (t / T) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + ((VMAX - v) / (VMAX - VMIN)) * (H - PAD.t - PAD.b);
  const siteX = [470, 330, 190];
  const somaX = 540;

  function addAt(clientX: number, rect: DOMRect) {
    const sx = ((clientX - rect.left) / rect.width) * W;
    const t = ((sx - PAD.l) / (W - PAD.l - PAD.r)) * T;
    if (t < 0 || t > T - 1 || inputs.length >= MAX_INPUTS) return;
    setInputs((xs) => [...xs, { t: Math.round(t * 4) / 4, kind, site }]);
    setPreset("custom");
  }

  const nE = inputs.filter((p) => p.kind === "E").length;
  const nI = inputs.length - nE;
  const verdict = spikes.length
    ? `The neuron fired ${spikes.length === 1 ? "once" : `${spikes.length} times`}.`
    : `No spike. The voltage peaked at ${peak.toFixed(1)} mV, short of the threshold at -55 mV.`;

  return (
    <Frame
      title="Try it: can you make the neuron fire?"
      caption="An illustrative model, not recordings. Each input here is made far bigger than a real one: a single synapse usually moves the voltage well under a millivolt, so a real neuron needs many inputs arriving close together to reach threshold."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(PRESETS).map(([k, p]) => (
          <Pill
            key={k}
            active={preset === k}
            onClick={() => {
              setInputs(p.inputs);
              setPreset(k);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Next input:</span>
        <Pill active={kind === "E"} onClick={() => setKind("E")}>
          Excitatory
        </Pill>
        <Pill active={kind === "I"} onClick={() => setKind("I")}>
          Inhibitory
        </Pill>
        <span className="ml-2 text-muted">at</span>
        {([0, 1, 2] as Site[]).map((s) => (
          <Pill key={s} active={site === s} onClick={() => setSite(s)}>
            {["near", "middle", "far"][s]}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full cursor-crosshair"
        role="img"
        aria-label={`Dendrite with ${nE} excitatory and ${nI} inhibitory inputs, and the voltage at the axon initial segment over ${T} milliseconds. ${verdict}`}
        onClick={(e) => addAt(e.clientX, e.currentTarget.getBoundingClientRect())}
      >
        {/* dendrite diagram */}
        <line x1={150} x2={somaX} y1={34} y2={34} stroke="currentColor" strokeWidth="5" opacity="0.5" strokeLinecap="round" />
        <circle cx={somaX + 14} cy={34} r="16" fill={C.a} opacity="0.8" />
        <line x1={somaX + 30} x2={somaX + 70} y1={34} y2={34} stroke={C.bad} strokeWidth="5" />
        <text x={somaX + 50} y={62} textAnchor="middle" fontSize="10" fill={C.bad}>
          trigger zone
        </text>
        <text x={somaX + 14} y={62} textAnchor="middle" fontSize="10" fill={C.soft}>
          soma
        </text>
        {siteX.map((sx, s) => {
          const here = inputs.filter((p) => p.site === s);
          return (
            <g key={s}>
              <text x={sx} y={62} textAnchor="middle" fontSize="10" fill={site === s ? "currentColor" : C.soft}>
                {["near", "middle", "far"][s]}
              </text>
              {here.map((p, i) => (
                <circle key={i} cx={sx - 18 + (i % 7) * 6} cy={i < 7 ? 20 : 12} r="3" fill={p.kind === "E" ? C.good : C.bad} />
              ))}
            </g>
          );
        })}
        {/* trace */}
        {[-80, -60, -40, -20, 0, 20].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {v}
            </text>
          </g>
        ))}
        {[0, 5, 10, 15, 20, 25, 30].map((t) => (
          <text key={t} x={x(t)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
            {t} ms
          </text>
        ))}
        <line x1={PAD.l} x2={W - PAD.r} y1={y(THRESH)} y2={y(THRESH)} stroke={C.bad} strokeDasharray="5 4" />
        <text x={W - PAD.r - 4} y={y(THRESH) - 5} textAnchor="end" fontSize="10" fill={C.bad}>
          threshold -55 mV
        </text>
        <line x1={PAD.l} x2={W - PAD.r} y1={y(REST)} y2={y(REST)} stroke={C.soft} strokeDasharray="2 4" />
        {inputs.map((p, i) => (
          <line key={i} x1={x(p.t)} x2={x(p.t)} y1={H - PAD.b} y2={H - PAD.b - 10} stroke={p.kind === "E" ? C.good : C.bad} strokeWidth="2.5" />
        ))}
        <polyline fill="none" stroke={C.a} strokeWidth="2.2" points={pts.map(([t, v]) => `${x(t).toFixed(1)},${y(v).toFixed(1)}`).join(" ")} />
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          <strong>{verdict}</strong>
          <span className="text-muted">
            {" "}
            · {nE} excitatory, {nI} inhibitory ({inputs.length} of {MAX_INPUTS})
          </span>
        </p>
        <div className="flex gap-3">
          <span className="text-muted">Click the trace to add an input {SITE_NAME[site]}.</span>
          <button
            type="button"
            className="text-accent underline underline-offset-2"
            onClick={() => {
              setInputs([]);
              setPreset("custom");
            }}
          >
            Clear
          </button>
        </div>
      </div>
    </Frame>
  );
}

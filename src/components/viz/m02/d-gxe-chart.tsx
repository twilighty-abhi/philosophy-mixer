"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, pct } from "../shared";

// Model, not data. Outcome = 6 x environment quality + genetic value x genetic effect, where the
// genetic effect at environment e is 2 + 2k(2e - 1). k = 0 gives parallel lines (no interaction);
// k > 0 makes genes matter more in richer environments; k < 0 the reverse. Other influences add
// a fixed variance of 4, so heritability at e is effect^2 / (effect^2 + 4).

const GENOS = [
  { g: 1, label: "Higher genetic value", colour: C.a },
  { g: 0, label: "Average genetic value", colour: C.soft },
  { g: -1, label: "Lower genetic value", colour: C.b },
];

const W = 640;
const H = 260;
const PAD = { l: 44, r: 16, t: 14, b: 40 };

export function GeneEnvironmentInteraction() {
  const [k, setK] = useState(0);
  const [look, setLook] = useState(0.5);
  const effect = (e: number) => 2 + 2 * k * (2 * e - 1);
  const outcome = (e: number, g: number) => 6 * e + g * effect(e);
  const YMIN = -5;
  const YMAX = 11;
  const x = (e: number) => PAD.l + e * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (v - YMIN) / (YMAX - YMIN)) * (H - PAD.t - PAD.b);
  const es = Array.from({ length: 21 }, (_, i) => i / 20);
  const b = effect(look);
  const h2 = (b * b) / (b * b + 4);
  const kind = Math.abs(k) < 1e-9 ? "no interaction" : k > 0 ? "genes matter more in richer environments" : "genes matter more in poorer environments";

  return (
    <Frame
      title="Gene-by-environment interaction"
      caption="A model of the idea, not data about any real gene or trait. Candidate-gene interaction findings were mostly unreliable (lesson 10.2), and studies using polygenic scores give mixed results. The point here is what an interaction would look like, and why heritability can differ from one environment to another."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={Math.abs(k) < 1e-9} onClick={() => setK(0)}>
          No interaction
        </Pill>
        <Pill active={Math.abs(k - 1) < 1e-9} onClick={() => setK(1)}>
          Genes matter more in rich environments
        </Pill>
        <Pill active={Math.abs(k + 1) < 1e-9} onClick={() => setK(-1)}>
          Genes matter more in poor environments
        </Pill>
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Interaction strength" value={k} min={-1} max={1} step={0.05} onChange={setK} format={(v) => v.toFixed(2)} />
        <Slider label="Look at environment" value={look} min={0} max={1} step={0.05} onChange={setLook} format={(v) => (v < 0.34 ? "poor" : v > 0.66 ? "rich" : "middle")} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Model with ${kind}. At the chosen environment the three genotype lines are ${(2 * b).toFixed(1)} units apart, and heritability there is ${pct(h2)}.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.grid} />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
        <line x1={x(look)} x2={x(look)} y1={PAD.t} y2={H - PAD.b} stroke={C.soft} strokeDasharray="4 4" />
        {GENOS.map((G) => (
          <polyline key={G.g} fill="none" stroke={G.colour} strokeWidth={G.g === 0 ? 2 : 3} points={es.map((e) => `${x(e)},${y(outcome(e, G.g))}`).join(" ")} />
        ))}
        {GENOS.map((G) => (
          <circle key={G.g} cx={x(look)} cy={y(outcome(look, G.g))} r={5} fill={G.colour} />
        ))}
        <text x={PAD.l} y={H - 20} fontSize="11" fill={C.soft}>
          poorer environment
        </text>
        <text x={W - PAD.r} y={H - 20} textAnchor="end" fontSize="11" fill={C.soft}>
          richer environment
        </text>
        <text x={14} y={(PAD.t + H - PAD.b) / 2} transform={`rotate(-90 14 ${(PAD.t + H - PAD.b) / 2})`} textAnchor="middle" fontSize="11" fill={C.soft}>
          outcome
        </text>
      </svg>
      <div className="mt-1 flex flex-wrap gap-4 text-sm">
        {GENOS.map((G) => (
          <span key={G.g} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: G.colour }} />
            {G.label}
          </span>
        ))}
      </div>
      <p className="mt-2 text-sm">
        At this environment, heritability in the model is <strong className="tabular-nums">{pct(h2)}</strong>.{" "}
        <span className="text-muted">
          {Math.abs(k) < 1e-9
            ? "With parallel lines it is the same everywhere: the environment shifts everyone equally."
            : "Move the dashed line: with fanning lines, the same genetic differences matter more in some environments than others."}
        </span>
      </p>
    </Frame>
  );
}

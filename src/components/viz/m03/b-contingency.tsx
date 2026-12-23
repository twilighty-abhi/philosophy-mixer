"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, rng } from "../shared";

const W = 640;
const H = 260;
const PAD = { l: 52, r: 14, t: 16, b: 34 };
const TRIALS = 500;
const ANIMALS = 20;

// Illustrative model, not Rescorla's data. A prediction-error rule learns about two
// cues at once: the tone, and the background (the box itself), which is always present.
// If shocks are just as likely without the tone, the background predicts them as well
// as the tone does, so the tone gains nothing, however often it is paired with shock.
// The line is the average of 20 simulated animals, to smooth out chance.
function simulate(pTone: number, pNoTone: number, seed: number) {
  const trace = new Array<number>(TRIALS).fill(0);
  let paired = 0;
  for (let a = 0; a < ANIMALS; a++) {
    const r = rng(seed * 1000 + a);
    let vTone = 0;
    let vBox = 0;
    for (let t = 0; t < TRIALS; t++) {
      const tone = r() < 0.5;
      const shock = r() < (tone ? pTone : pNoTone);
      if (tone && shock) paired++;
      const expected = vBox + (tone ? vTone : 0);
      const err = (shock ? 1 : 0) - expected;
      vBox += 0.03 * err;
      if (tone) vTone += 0.05 * err;
      trace[t] += vTone / ANIMALS;
    }
  }
  const tail = trace.slice(-100);
  return { trace, paired: Math.round(paired / ANIMALS), vTone: tail.reduce((s, v) => s + v, 0) / tail.length };
}

const PRESETS = [
  { label: "Shock only with the tone", pTone: 0.4, pNoTone: 0 },
  { label: "Same chance with or without the tone", pTone: 0.4, pNoTone: 0.4 },
  { label: "Shock less likely with the tone", pTone: 0.1, pNoTone: 0.4 },
];

export function Contingency() {
  const [pTone, setPTone] = useState(0.4);
  const [pNoTone, setPNoTone] = useState(0);
  const [seed, setSeed] = useState(3);
  const { trace, paired, vTone } = useMemo(() => simulate(pTone, pNoTone, seed), [pTone, pNoTone, seed]);

  const x = (t: number) => PAD.l + (t / (TRIALS - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + ((1 - v) / 2) * (H - PAD.t - PAD.b);
  const verdict = vTone > 0.08 ? "The tone now signals danger (fear)." : vTone < -0.08 ? "The tone now signals safety." : "The tone means nothing: no conditioning.";

  return (
    <Frame
      title="Try it: pairing or prediction?"
      caption="An illustrative model, not Rescorla's data. It uses a prediction-error rule that learns about the tone and the background box at the same time, averaged over 20 simulated animals. Watch the count of tone-shock pairings: it can be high while learning stays at zero."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill
            key={p.label}
            active={pTone === p.pTone && pNoTone === p.pNoTone}
            onClick={() => {
              setPTone(p.pTone);
              setPNoTone(p.pNoTone);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Chance of shock with the tone" value={pTone} min={0} max={1} step={0.1} onChange={setPTone} format={(v) => `${Math.round(v * 100)}%`} />
        <Slider label="Chance of shock without it" value={pNoTone} min={0} max={1} step={0.1} onChange={setPNoTone} format={(v) => `${Math.round(v * 100)}%`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Average of ${ANIMALS} simulated animals over ${TRIALS} moments; tone and shock occurred together about ${paired} times each. Learned value of the tone ends at ${vTone.toFixed(2)} on a scale from minus 1 (safety) to plus 1 (danger). ${verdict}`}
      >
        {[-1, -0.5, 0, 0.5, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={g === 0 ? C.soft : C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g === 1 ? "danger" : g === -1 ? "safety" : g === 0 ? "nothing" : ""}
            </text>
          </g>
        ))}
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={trace.map((v, t) => `${x(t)},${y(v)}`).join(" ")} />
        <text x={PAD.l} y={H - 10} fontSize="11" fill={C.soft}>
          Time in the experiment →
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          Tone and shock together: <strong className="tabular-nums">about {paired} times</strong> per animal. {verdict}
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
          Run again
        </button>
      </div>
    </Frame>
  );
}

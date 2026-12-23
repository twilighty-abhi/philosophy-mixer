"use client";

import { useState } from "react";
import { C, Frame, Slider, pct } from "../shared";

type Trial = { kind: "paired" | "alone"; v: number };

const MAX_TRIALS = 40;
const W = 640;
const H = 220;
const PAD = { l: 48, r: 12, t: 14, b: 32 };

// Illustrative learning model, not fitted to Pavlov's data. Each trial moves the strength of the
// bell-food link a fixed fraction of the way toward its target: 1 when food follows the bell,
// 0 when the bell comes alone.
export function ConditioningTrainer() {
  const [rate, setRate] = useState(0.25);
  const [trials, setTrials] = useState<Trial[]>([]);
  const v = trials.length ? trials[trials.length - 1].v : 0;
  const lastKind = trials.length ? trials[trials.length - 1].kind : null;

  function run(kind: Trial["kind"], n = 1) {
    setTrials((t) => {
      const out = [...t];
      for (let i = 0; i < n && out.length < MAX_TRIALS; i++) {
        const prev = out.length ? out[out.length - 1].v : 0;
        const target = kind === "paired" ? 1 : 0;
        out.push({ kind, v: prev + rate * (target - prev) });
      }
      return out;
    });
  }

  const x = (i: number) => PAD.l + (i / MAX_TRIALS) * (W - PAD.l - PAD.r);
  const y = (r: number) => PAD.t + (1 - r) * (H - PAD.t - PAD.b);
  const pts = [[0, 0] as [number, number], ...trials.map((t, i) => [i + 1, t.v] as [number, number])];
  const stage = v < 0.15 ? "neutral" : v < 0.6 ? "partly" : "strong";
  const full = trials.length >= MAX_TRIALS;

  return (
    <Frame
      title="Try it: condition a response"
      caption="An illustrative learning model, not Pavlov's data. It shows the shape of the idea: pairing a neutral stimulus with food builds a response to that stimulus alone, and presenting it alone, again and again, lets the response fade."
    >
      <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-lg border border-line p-2">
            <p className="text-muted">Bell (metronome)</p>
            <p className="mt-1 font-semibold">
              {stage === "neutral" ? "Neutral stimulus" : "Conditioned stimulus"}
            </p>
          </div>
          <div className="rounded-lg border border-line p-2" style={{ opacity: lastKind === "alone" ? 0.4 : 1 }}>
            <p className="text-muted">Food</p>
            <p className="mt-1 font-semibold">Unconditioned stimulus</p>
          </div>
          <div className="rounded-lg border border-line p-2">
            <p className="text-muted">Drooling</p>
            <p className="mt-1 font-semibold">{lastKind === "paired" ? "Unconditioned response to food" : "Response to the bell"}</p>
          </div>
        </div>
        <div className="rounded-lg border border-line p-3 text-sm">
          <p className="text-muted">Drooling to the bell alone</p>
          <div className="mt-2 h-3 w-full rounded-full" style={{ background: C.grid }}>
            <div className="h-3 rounded-full" style={{ width: pct(v), background: C.a }} />
          </div>
          <p className="mt-1 font-mono tabular-nums">{pct(v)}</p>
          <p className="mt-1 text-xs text-muted">
            {stage === "neutral" ? "The bell means nothing yet." : stage === "partly" ? "A conditioned response is forming." : "A strong conditioned response."}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" disabled={full} onClick={() => run("paired")} className="rounded-lg border border-foreground px-3 py-1.5 text-sm disabled:opacity-40">
          Bell, then food
        </button>
        <button type="button" disabled={full} onClick={() => run("paired", 5)} className="rounded-lg border border-line px-3 py-1.5 text-sm disabled:opacity-40">
          × 5
        </button>
        <button type="button" disabled={full} onClick={() => run("alone")} className="rounded-lg border border-foreground px-3 py-1.5 text-sm disabled:opacity-40">
          Bell alone
        </button>
        <button type="button" disabled={full} onClick={() => run("alone", 5)} className="rounded-lg border border-line px-3 py-1.5 text-sm disabled:opacity-40">
          × 5
        </button>
        <button type="button" onClick={() => setTrials([])} className="ml-auto text-sm text-accent underline underline-offset-2">
          Reset
        </button>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Learning curve over ${trials.length} trials: ${trials.filter((t) => t.kind === "paired").length} bell-and-food trials and ${trials.filter((t) => t.kind === "alone").length} bell-alone trials. Response to the bell is now ${pct(v)}.`}
      >
        {[0, 0.5, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {pct(g)}
            </text>
          </g>
        ))}
        {[0, 10, 20, 30, 40].map((t) => (
          <text key={t} x={x(t)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
            {t === 0 ? "start" : `trial ${t}`}
          </text>
        ))}
        {trials.map((t, i) => (
          <rect key={i} x={x(i) + 1} y={H - PAD.b - 6} width={Math.max(2, x(1) - x(0) - 2)} height={6} fill={t.kind === "paired" ? C.a : C.b} />
        ))}
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={pts.map(([i, r]) => `${x(i)},${y(r)}`).join(" ")} />
      </svg>
      <div className="mt-1 flex flex-wrap gap-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          <span className="inline-block h-2 w-3" style={{ background: C.a }} /> bell then food (acquisition)
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-2 w-3" style={{ background: C.b }} /> bell alone (extinction)
        </span>
      </div>
      <div className="mt-3">
        <Slider label="Learning speed in the model" value={rate} min={0.05} max={0.6} step={0.05} onChange={setRate} format={(r) => r.toFixed(2)} />
      </div>
    </Frame>
  );
}

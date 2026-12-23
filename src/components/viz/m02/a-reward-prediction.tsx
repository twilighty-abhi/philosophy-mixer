"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, pct, rng } from "../shared";

const W = 640;
const H = 220;
const PAD = { l: 48, r: 14, t: 16, b: 30 };
const ALPHA = 0.2; // learning rate, illustrative
const BASE = 5; // baseline firing (spikes per second), illustrative
const GAIN = 22;

type Trial = { rewarded: boolean; vBefore: number; outcome: number };

// Illustrative model of the reward prediction error idea, not recordings.
// The learned expectation V is nudged towards each outcome. At the outcome, the model
// neuron signals outcome minus V: a burst for a better-than-expected outcome, a dip for worse.
function runTrials(n: number, p: number, seed: number, v0: number) {
  const r = rng(seed);
  let v = v0;
  const trials: Trial[] = [];
  for (let i = 0; i < n; i++) {
    const rewarded = r() < p;
    const outcome = (rewarded ? 1 : 0) - v;
    trials.push({ rewarded, vBefore: v, outcome });
    v += ALPHA * outcome;
  }
  return { trials, v };
}

function traceFor(t: Trial | undefined) {
  // firing rate over 3 seconds: cue at 1 s, outcome at 2 s
  const pts: [number, number][] = [];
  for (let i = 0; i <= 300; i++) {
    const s = i / 100;
    let rate = BASE;
    if (t) {
      const bump = (c: number, amp: number) => {
        const d = s - c;
        if (d < 0 || d > 0.5) return 0;
        const shape = amp >= 0 ? Math.exp(-Math.pow((d - 0.08) / 0.05, 2)) : Math.exp(-Math.pow((d - 0.15) / 0.1, 2));
        return amp * GAIN * shape;
      };
      rate += bump(2, t.outcome);
    }
    pts.push([s, Math.max(0, rate)]);
  }
  return pts;
}

export function RewardPredictionError() {
  const [p, setP] = useState(1);
  const [history, setHistory] = useState<Trial[]>([]);
  const [seed, setSeed] = useState(1);
  const v = history.length ? history[history.length - 1].vBefore + ALPHA * history[history.length - 1].outcome : 0;
  const last = history[history.length - 1];
  const pts = useMemo(() => traceFor(last), [last]);
  const x = (s: number) => PAD.l + (s / 3) * (W - PAD.l - PAD.r);
  const yMax = BASE + GAIN + 4;
  const y = (rate: number) => PAD.t + (1 - rate / yMax) * (H - PAD.t - PAD.b);

  function run(n: number) {
    const { trials } = runTrials(n, p, seed, v);
    setSeed((s) => s + n);
    setHistory((h) => [...h, ...trials].slice(-200));
  }

  const describe = !last
    ? "No trials yet."
    : `Trial ${history.length}: reward ${last.rewarded ? "arrived" : "did not arrive"}. The response at the outcome ${last.outcome > 0.15 ? "is a burst" : last.outcome < -0.15 ? "is a dip below baseline" : "shows little change"}.`;

  const recent = history.slice(-20);

  return (
    <Frame
      title="Try it: a dopamine neuron learning what to expect"
      caption="An illustrative model of the reward prediction error idea, not real recordings. It reproduces the pattern Schultz reported in monkeys at the moment of the outcome: a burst for unexpected reward, little change for fully expected reward, and a dip when expected reward fails to come. The firing numbers are made up."
    >
      <Slider label="Chance the cue is followed by reward" value={p} min={0} max={1} step={0.05} onChange={setP} format={(v) => pct(v)} />
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="rounded-full border border-line px-3 py-1 text-sm hover:border-foreground/40" onClick={() => run(1)}>
          Run 1 trial
        </button>
        <button type="button" className="rounded-full border border-line px-3 py-1 text-sm hover:border-foreground/40" onClick={() => run(20)}>
          Run 20 trials
        </button>
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1 text-sm hover:border-foreground/40"
          onClick={() => {
            setHistory([]);
            setSeed(1);
          }}
        >
          Reset learning
        </button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`Firing of a model dopamine neuron during the latest trial. ${describe} Learned expectation of reward after the cue: ${pct(v)}.`}>
        {[0, 10, 20].map((r) => (
          <g key={r}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(r)} y2={y(r)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(r) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {r}
            </text>
          </g>
        ))}
        <text x={12} y={PAD.t + 70} fontSize="10" fill={C.soft} transform={`rotate(-90 12 ${PAD.t + 70})`} textAnchor="middle">
          firing (model units)
        </text>
        <line x1={PAD.l} x2={W - PAD.r} y1={y(BASE)} y2={y(BASE)} stroke={C.soft} strokeDasharray="2 4" />
        <text x={W - PAD.r - 2} y={y(BASE) - 4} textAnchor="end" fontSize="10" fill={C.soft}>
          baseline
        </text>
        {[
          { s: 1, label: "cue" },
          { s: 2, label: last ? (last.rewarded ? "reward" : "no reward") : "outcome" },
        ].map((m) => (
          <g key={m.s}>
            <line x1={x(m.s)} x2={x(m.s)} y1={PAD.t} y2={H - PAD.b} stroke={m.s === 1 ? C.a : C.good} strokeDasharray="4 4" />
            <text x={x(m.s)} y={H - 10} textAnchor="middle" fontSize="11" fill={m.s === 1 ? C.a : C.good}>
              {m.label}
            </text>
          </g>
        ))}
        <polyline fill="none" stroke={C.b} strokeWidth="2.2" points={pts.map(([s, r]) => `${x(s).toFixed(1)},${y(r).toFixed(1)}`).join(" ")} />
      </svg>
      <p className="mt-2 text-sm">{describe}</p>
      <div className="mt-3">
        <p className="text-sm text-muted">
          Learned expectation after the cue: <strong className="text-foreground tabular-nums">{pct(v)}</strong> · last {recent.length} trials, response at the outcome (up = burst, down = dip):
        </p>
        <svg viewBox="0 0 400 50" className="mt-1 w-full max-w-md" role="img" aria-label={`Outcome responses for the last ${recent.length} trials.`}>
          <line x1="0" x2="400" y1="25" y2="25" stroke={C.grid} />
          {recent.map((t, i) => (
            <rect
              key={i}
              x={i * 20 + 4}
              y={t.outcome >= 0 ? 25 - t.outcome * 22 : 25}
              width="12"
              height={Math.max(1, Math.abs(t.outcome) * 22)}
              fill={t.outcome >= 0 ? C.good : C.bad}
            />
          ))}
        </svg>
      </div>
      <p className="mt-2 text-sm text-muted">Things to try: with the chance at 100%, run single trials and watch the burst at the reward shrink as it becomes expected. Then set the chance to 0% for one trial. Finally try 50%: the outcome never becomes fully predictable, so bursts and dips keep coming.</p>
    </Frame>
  );
}

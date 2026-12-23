"use client";

import { useState } from "react";
import { C, Frame, Slider, rng } from "../shared";

type Trial = { cueErr: number; rewErr: number; r: number; before: number; after: number; omitted: boolean };

const W = 640;
const TH = 170; // trace panel height
const HH = 190; // history panel height
const PAD = { l: 44, r: 12, t: 14, b: 26 };
const MAXV = 10;
const SHOW = 40;

// A learning rule of the Rescorla-Wagner / temporal-difference family, reduced to one cue.
// The cue arrives unpredictably, so the error at the cue equals the value it predicts.
// The error at the reward is what arrived minus what was predicted.
function runTrial(V: number, size: number, prob: number, alpha: number, omit: boolean, n: number): Trial {
  const rewarded = !omit && rng(7919 + n * 31)() < prob;
  const r = rewarded ? size : 0;
  const rewErr = r - V;
  return { cueErr: V, rewErr, r, before: V, after: V + alpha * rewErr, omitted: !rewarded };
}

export function RewardPredictionError() {
  const [size, setSize] = useState(5);
  const [prob, setProb] = useState(1);
  const [alpha, setAlpha] = useState(0.25);
  const [omitNext, setOmitNext] = useState(false);
  const [hist, setHist] = useState<Trial[]>([]);
  const V = hist.length ? hist[hist.length - 1].after : 0;

  function run(k: number) {
    setHist((h) => {
      const out = [...h];
      let v = out.length ? out[out.length - 1].after : 0;
      for (let i = 0; i < k; i++) {
        const t = runTrial(v, size, prob, alpha, omitNext && i === 0, out.length);
        out.push(t);
        v = t.after;
      }
      return out;
    });
    setOmitNext(false);
  }

  const last = hist[hist.length - 1];

  // Trace of the latest trial: a baseline with a burst (above) or dip (below) at the cue and at the reward.
  const tx = (s: number) => PAD.l + (s / 10) * (W - PAD.l - PAD.r);
  const mid = TH / 2 + 6;
  const amp = (e: number) => (e / MAXV) * (TH / 2 - 22);
  const trace: string[] = [];
  for (let s = 0; s <= 10.001; s += 0.05) {
    const bump = (c: number, e: number) => amp(e) * Math.exp(-((s - c) ** 2) / 0.06);
    const y = mid - (last ? bump(2.5, last.cueErr) + bump(7, last.rewErr) : 0);
    trace.push(`${tx(s)},${y}`);
  }

  // History: errors at the cue and at the reward per trial, plus the learned prediction.
  const shown = hist.slice(-SHOW);
  const first = hist.length - shown.length;
  const hx = (i: number) => PAD.l + ((i + 0.5) / SHOW) * (W - PAD.l - PAD.r);
  const hy = (v: number) => PAD.t + ((MAXV - v) / (2 * MAXV)) * (HH - PAD.t - PAD.b);
  const bw = ((W - PAD.l - PAD.r) / SHOW) * 0.38;

  const fmt = (v: number) => (v > 0.005 ? `+${v.toFixed(1)}` : v < -0.005 ? v.toFixed(1) : "0");
  const summary = last
    ? `Trial ${hist.length}. Prediction before the trial ${last.before.toFixed(1)}. Reward ${last.omitted ? "omitted" : last.r}. Error at the cue ${fmt(last.cueErr)}, error at the reward time ${fmt(last.rewErr)}.`
    : "No trials run yet.";

  return (
    <Frame
      title="Try it: a reward prediction error simulator"
      caption="A simplified learning model, not recordings from real neurons. It uses one cue and the standard error rule (actual minus predicted). The shapes mirror the standard account of dopamine neuron recordings: a burst for an unexpected reward, a burst that moves to the cue with learning, and a dip when an expected reward is withheld."
    >
      <div className="space-y-2">
        <Slider label="Reward size" value={size} min={0} max={10} step={1} onChange={setSize} />
        <Slider label="Chance of reward" value={prob} min={0} max={1} step={0.05} onChange={setProb} format={(v) => `${Math.round(v * 100)}%`} />
        <Slider label="Learning rate" value={alpha} min={0.05} max={0.6} step={0.05} onChange={setAlpha} format={(v) => v.toFixed(2)} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-sm">
        <button type="button" className="rounded-full border border-foreground px-3 py-1" onClick={() => run(1)}>
          Run 1 trial
        </button>
        <button type="button" className="rounded-full border border-line px-3 py-1" onClick={() => run(10)}>
          Run 10 trials
        </button>
        <button
          type="button"
          aria-pressed={omitNext}
          className={`rounded-full border px-3 py-1 ${omitNext ? "border-foreground bg-foreground text-background" : "border-line"}`}
          onClick={() => setOmitNext((o) => !o)}
        >
          {omitNext ? "Next reward will be withheld" : "Withhold the next reward"}
        </button>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setHist([])}>
          Reset
        </button>
      </div>

      <p className="mt-3 text-sm font-semibold">Latest trial: the error signal over time</p>
      <svg viewBox={`0 0 ${W} ${TH}`} className="mt-1 w-full" role="img" aria-label={summary}>
        <line x1={PAD.l} x2={W - PAD.r} y1={mid} y2={mid} stroke={C.grid} />
        <text x={PAD.l - 6} y={mid + 4} textAnchor="end" fontSize="11" fill={C.soft}>
          0
        </text>
        <text x={PAD.l - 6} y={18} textAnchor="end" fontSize="11" fill={C.soft}>
          burst
        </text>
        <text x={PAD.l - 6} y={TH - 6} textAnchor="end" fontSize="11" fill={C.soft}>
          dip
        </text>
        <line x1={tx(2.5)} x2={tx(2.5)} y1={PAD.t} y2={TH - 10} stroke={C.a} strokeDasharray="3 4" />
        <text x={tx(2.5)} y={TH - 2} textAnchor="middle" fontSize="11" fill={C.a}>
          cue (tone)
        </text>
        <line x1={tx(7)} x2={tx(7)} y1={PAD.t} y2={TH - 10} stroke={C.b} strokeDasharray="3 4" />
        <text x={tx(7)} y={TH - 2} textAnchor="middle" fontSize="11" fill={C.b}>
          {last?.omitted ? "reward time (nothing came)" : "reward"}
        </text>
        <polyline fill="none" stroke="currentColor" strokeWidth="2" points={trace.join(" ")} />
      </svg>

      <p className="mt-3 text-sm font-semibold">All trials: where the error shows up</p>
      <div className="mt-1 flex flex-wrap gap-4 text-xs">
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} /> error at the cue
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} /> error at the reward time
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-0.5 w-4" style={{ background: C.good }} /> learned prediction
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${HH}`}
        className="mt-1 w-full"
        role="img"
        aria-label={`Errors over the last ${shown.length} trials. The prediction now stands at ${V.toFixed(1)}.`}
      >
        {[-10, -5, 0, 5, 10].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={hy(g)} y2={hy(g)} stroke={g === 0 ? C.soft : C.grid} />
            <text x={PAD.l - 6} y={hy(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g > 0 ? `+${g}` : g}
            </text>
          </g>
        ))}
        {shown.map((t, i) => (
          <g key={first + i}>
            <rect x={hx(i) - bw} y={Math.min(hy(0), hy(t.cueErr))} width={bw} height={Math.abs(hy(t.cueErr) - hy(0))} fill={C.a} />
            <rect x={hx(i)} y={Math.min(hy(0), hy(t.rewErr))} width={bw} height={Math.abs(hy(t.rewErr) - hy(0))} fill={C.b} />
          </g>
        ))}
        {shown.length > 1 && (
          <polyline fill="none" stroke={C.good} strokeWidth="2" points={shown.map((t, i) => `${hx(i)},${hy(t.after)}`).join(" ")} />
        )}
        <text x={W - PAD.r} y={HH - 6} textAnchor="end" fontSize="11" fill={C.soft}>
          {hist.length ? `trials ${first + 1} to ${hist.length}` : "run some trials"}
        </text>
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {last
          ? `Predicted ${last.before.toFixed(1)}, got ${last.omitted ? "nothing" : last.r}: error ${fmt(last.rewErr)} at the reward time. The prediction is now ${V.toFixed(1)}.`
          : "Start with a reward of 5 at 100%, and run trials one at a time."}
      </p>
    </Frame>
  );
}

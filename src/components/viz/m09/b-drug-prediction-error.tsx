"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Illustrative model, not fitted to data. A cue predicts a reward. The cue's learned value
// ("wanting" pull) is updated by the prediction error at reward time with a simple
// delta rule. In drug mode a fixed chemical boost is added to the error whenever the drug
// is delivered, so the error never shrinks to zero and the cue's value keeps climbing.
// Liking is drawn as a separate line: flat for the natural reward, slowly falling for the drug.
const ALPHA = 0.2;
const BOOST = 0.35;
const MAX_TRIALS = 40;
const VMAX = 3;

type Trial = { cue: number; reward: number; value: number; liking: number; omitted: boolean };

function step(prev: number, drug: boolean, omit: boolean, k: number): Trial {
  const r = omit ? 0 : 1;
  let delta = r - prev;
  if (drug && !omit) delta = Math.max(delta, 0) + BOOST;
  const value = Math.min(VMAX, prev + ALPHA * delta);
  const liking = omit ? 0 : drug ? Math.max(0.35, Math.pow(0.97, k)) : 1;
  return { cue: prev, reward: delta, value, liking, omitted: omit };
}

const W = 640;
const H = 240;
const PAD = { l: 44, r: 12, t: 14, b: 30 };
const YMIN = -1.2;
const YMAX = 3;
const x = (i: number) => PAD.l + (i / MAX_TRIALS) * (W - PAD.l - PAD.r);
const y = (v: number) => PAD.t + ((YMAX - v) / (YMAX - YMIN)) * (H - PAD.t - PAD.b);

export function AddictionDrugPredictionError() {
  const [drug, setDrug] = useState(false);
  const [trials, setTrials] = useState<Trial[]>([]);
  const [omitNext, setOmitNext] = useState(false);

  function run(n: number) {
    setTrials((ts) => {
      const out = [...ts];
      for (let j = 0; j < n && out.length < MAX_TRIALS; j++) {
        const prev = out.length ? out[out.length - 1].value : 0;
        const omit = j === 0 && omitNext;
        out.push(step(prev, drug, omit, out.filter((t) => !t.omitted).length));
      }
      return out;
    });
    setOmitNext(false);
  }

  function reset(nextDrug = drug) {
    setTrials([]);
    setOmitNext(false);
    setDrug(nextDrug);
  }

  const last = trials[trials.length - 1];
  const line = (f: (t: Trial) => number) => trials.map((t, i) => `${i ? "L" : "M"}${x(i + 1).toFixed(1)},${y(f(t)).toFixed(1)}`).join(" ");

  return (
    <Frame
      title="Try it: a teaching signal, with and without a drug"
      caption="An illustrative model, not real data. It shows the standard account of dopamine as a prediction error and the proposed reason a drug's signal cannot be predicted away. The numbers are arbitrary units, and the falling liking line simply illustrates the theory's claim that liking can stay flat or fall while wanting grows."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={!drug} onClick={() => reset(false)}>
          Natural reward
        </Pill>
        <Pill active={drug} onClick={() => reset(true)}>
          Drug (signal forced up)
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={
          last
            ? `${drug ? "Drug" : "Natural reward"}, after ${trials.length} trials. Cue value ${last.value.toFixed(2)}, prediction error at reward ${last.reward.toFixed(2)}, liking ${last.liking.toFixed(2)}.`
            : "No trials run yet."
        }
      >
        {[-1, 0, 1, 2, 3].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={g === 0 ? C.soft : C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        {[0, 10, 20, 30, 40].map((i) => (
          <text key={i} x={x(i)} y={H - 10} textAnchor={i === 0 ? "start" : i === 40 ? "end" : "middle"} fontSize="11" fill={C.soft}>
            {i === 0 ? "trial" : i}
          </text>
        ))}
        {trials.map((t, i) => (
          <rect
            key={i}
            x={x(i + 1) - 3}
            width={6}
            y={t.reward >= 0 ? y(t.reward) : y(0)}
            height={Math.abs(y(t.reward) - y(0))}
            fill={t.reward >= 0 ? C.b : C.bad}
            opacity={0.75}
          />
        ))}
        {trials.length > 0 && (
          <>
            <path d={line((t) => t.value)} fill="none" stroke={C.a} strokeWidth="2.5" />
            <path d={line((t) => t.liking)} fill="none" stroke={C.good} strokeWidth="2" strokeDasharray="5 4" />
          </>
        )}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-xs">
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          Prediction error when the reward arrives (bars; red if below zero)
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-1 w-4" style={{ background: C.a }} />
          Learned value of the cue (&quot;wanting&quot; pull)
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-1 w-4" style={{ background: C.good }} />
          Liking (illustrative)
        </span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <button type="button" className="rounded-full border border-line px-3 py-1 hover:border-foreground/40 disabled:opacity-40" disabled={trials.length >= MAX_TRIALS} onClick={() => run(1)}>
          Run 1 trial
        </button>
        <button type="button" className="rounded-full border border-line px-3 py-1 hover:border-foreground/40 disabled:opacity-40" disabled={trials.length >= MAX_TRIALS} onClick={() => run(10)}>
          Run 10 trials
        </button>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={omitNext} onChange={(e) => setOmitNext(e.target.checked)} />
          Omit the reward on the next trial
        </label>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => reset()}>
          Reset
        </button>
      </div>
      <p className="mt-2 text-sm" aria-live="polite">
        {!last
          ? "Run some trials. Watch the bars (the surprise when the reward arrives) and the blue line (how much the cue has come to matter)."
          : last.omitted
            ? "Reward omitted: the error goes below zero, a dip. Worse than expected."
            : drug
              ? `Trial ${trials.length}: the error never falls to zero, because the drug adds a chemical boost every time. The cue's value keeps climbing (${last.value.toFixed(2)}), even as liking drifts down.`
              : last.reward < 0.05
                ? `Trial ${trials.length}: the reward is now fully expected, so the error is close to zero and learning has levelled off. The cue's value has settled near 1.`
                : `Trial ${trials.length}: the reward is still partly surprising, so the error is positive and the cue's value is rising (${last.value.toFixed(2)}).`}
      </p>
    </Frame>
  );
}

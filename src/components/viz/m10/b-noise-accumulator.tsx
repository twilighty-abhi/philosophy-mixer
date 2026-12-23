"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, rng } from "../shared";

// Illustrative leaky stochastic accumulator in the spirit of Schurger, Sitt and Dehaene (2012).
// Parameters are chosen for display, not taken from the paper. Each trial drifts at random;
// a "movement" happens when activity first crosses the threshold. Segments are aligned on the
// crossing and averaged, which produces a smooth ramp even though no trial contains a ramp-shaped plan.

const DT = 0.01; // seconds per step
const WINDOW = 3; // seconds shown before the crossing
const STEPS = Math.round(WINDOW / DT);
const DRIFT = 0.1;
const LEAK = 0.5;
const NOISE = 0.1;
const THRESH = 0.4;
const MAX_TRIALS = 200;

function simulate(seed: number) {
  const rand = rng(seed);
  const trials: number[][] = [];
  let guard = 0;
  while (trials.length < MAX_TRIALS && guard < MAX_TRIALS * 4) {
    guard++;
    const hist: number[] = [];
    let x = DRIFT / LEAK; // start at the resting level
    for (let i = 0; i < 6000; i++) {
      x += (DRIFT - LEAK * x) * DT + NOISE * Math.sqrt(DT) * gauss(rand);
      hist.push(x);
      if (x >= THRESH && hist.length > STEPS) {
        trials.push(hist.slice(-STEPS));
        break;
      }
      if (x >= THRESH) break; // crossed too early to show a full window; discard
    }
  }
  return trials;
}

const W = 640;
const H = 260;
const PAD = { l: 44, r: 16, t: 14, b: 34 };
const YMIN = -0.05;
const YMAX = 0.45;

export function NoiseAccumulator() {
  const [n, setN] = useState(1);
  const [seed, setSeed] = useState(7);
  const trials = useMemo(() => simulate(seed), [seed]);
  const used = useMemo(() => trials.slice(0, n), [trials, n]);
  const avg = useMemo(() => {
    const out: number[] = new Array(STEPS).fill(0);
    for (const t of used) for (let i = 0; i < STEPS; i++) out[i] += t[i] / used.length;
    return out;
  }, [used]);

  const x = (i: number) => PAD.l + (i / (STEPS - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (Math.min(YMAX, Math.max(YMIN, v)) - YMIN) / (YMAX - YMIN)) * (H - PAD.t - PAD.b);
  const line = (arr: number[]) => arr.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  const shown = used.slice(0, 5);
  const start = avg[0];
  const oneSecBefore = avg[STEPS - 1 - Math.round(1 / DT)];

  return (
    <Frame
      title="Try it: where does the ramp come from?"
      caption="An illustrative model, not real EEG. Parameters are chosen for display, following the idea of Schurger and colleagues (2012). Every trial is random drift; a movement happens when the drift first touches the threshold."
    >
      <Slider label="Trials averaged" value={n} min={1} max={MAX_TRIALS} step={1} onChange={setN} />
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Average of ${used.length} random trials lined up on the moment each crossed the threshold. The average sits at ${start.toFixed(2)} three seconds before, ${oneSecBefore.toFixed(2)} one second before, and reaches the threshold of ${THRESH} at the movement.`}
      >
        {[0, 0.1, 0.2, 0.3, 0.4].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g.toFixed(1)}
            </text>
          </g>
        ))}
        {[3, 2, 1, 0].map((s) => {
          const i = STEPS - 1 - Math.round(s / DT);
          return (
            <text key={s} x={x(Math.max(0, i))} y={H - 12} textAnchor={s === 3 ? "start" : s === 0 ? "end" : "middle"} fontSize="11" fill={C.soft}>
              {s === 0 ? "movement" : `${s} s before`}
            </text>
          );
        })}
        <line x1={PAD.l} x2={W - PAD.r} y1={y(THRESH)} y2={y(THRESH)} stroke={C.bad} strokeDasharray="6 4" strokeWidth={1.5} />
        <text x={PAD.l + 6} y={y(THRESH) - 6} fontSize="11" fill={C.bad}>
          threshold: crossing it triggers the movement
        </text>
        {shown.map((t, k) => (
          <polyline key={k} points={line(t)} fill="none" stroke={C.soft} strokeWidth={1} opacity={0.6} />
        ))}
        {used.length > 1 && <polyline points={line(avg)} fill="none" stroke={C.a} strokeWidth={3} />}
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          {used.length === 1 ? (
            <>One trial: a jagged wander that happens to hit the line.</>
          ) : (
            <>
              Blue line: the average of <strong className="tabular-nums">{used.length}</strong> trials (grey: up to 5 of them). Notice the smooth rise in the last second.
            </>
          )}
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
          New random trials
        </button>
      </div>
    </Frame>
  );
}

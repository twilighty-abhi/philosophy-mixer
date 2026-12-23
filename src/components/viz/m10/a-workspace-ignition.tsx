"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, pct, rng } from "../shared";

// Illustrative model, not fitted to data. A sensory signal S follows a brief stimulus.
// A workspace unit W excites itself, so once its input crosses a threshold it jumps to a high,
// self-sustaining state (ignition), then fades through slow adaptation A. A mask cuts the
// sensory trace short; divided attention weakens the sensory signal's push on the workspace.
const T = 90;
const STIM: [number, number] = [5, 11];
const MASK: [number, number] = [9, 18];
const sig = (x: number) => 1 / (1 + Math.exp(-x));

function run(strength: number, mask: boolean, att: number, noise = 0, rand?: () => number) {
  let S = 0;
  let Wk = 0;
  let A = 0;
  const s: number[] = [];
  const w: number[] = [];
  for (let t = 0; t < T; t++) {
    const I = t >= STIM[0] && t < STIM[1] ? strength : 0;
    S = S + 0.4 * (-S + I);
    if (mask && t >= MASK[0] && t < MASK[1]) S *= 0.3;
    const n = noise && rand ? noise * (rand() * 2 - 1) : 0;
    Wk = Wk + 0.22 * (-Wk + sig(11 * (Wk + att * 0.9 * S - 0.55 - 0.9 * A + n)));
    A = A + 0.025 * (Wk - A);
    s.push(S);
    w.push(Wk);
  }
  return { s, w, peak: Math.max(...w) };
}

const W = 640;
const H = 200;
const PAD = { l: 40, r: 12, t: 10, b: 26 };
const H2 = 150;
const PROCESSORS = ["vision", "language", "memory", "planning", "speech", "action"];

export function WorkspaceIgnition() {
  const [strength, setStrength] = useState(0.7);
  const [mask, setMask] = useState(false);
  const [blink, setBlink] = useState(false);
  const att = blink ? 0.6 : 1;
  const trial = useMemo(() => run(strength, mask, att), [strength, mask, att]);
  const ignited = trial.peak > 0.5;

  // Chance of ignition across strengths, with trial-to-trial noise.
  const curve = useMemo(() => {
    const rand = rng(7);
    const out: [number, number][] = [];
    for (let i = 0; i <= 20; i++) {
      const st = i / 20;
      let hits = 0;
      for (let k = 0; k < 30; k++) if (run(st, mask, att, 0.25, rand).peak > 0.5) hits++;
      out.push([st, hits / 30]);
    }
    return out;
  }, [mask, att]);

  const x = (t: number) => PAD.l + (t / (T - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const x2 = (v: number) => PAD.l + v * (W - PAD.l - PAD.r);
  const y2 = (v: number) => PAD.t + (1 - v) * (H2 - PAD.t - PAD.b);
  const line = (arr: number[]) => arr.map((v, t) => `${x(t)},${y(Math.min(1, v))}`).join(" ");
  const here = curve.reduce((best, p) => (Math.abs(p[0] - strength) < Math.abs(best[0] - strength) ? p : best), curve[0]);

  return (
    <Frame
      title="Try it: when does a signal ignite the workspace?"
      caption="An illustrative model, not real data, and the time axis is not to scale. It shows the pattern global workspace theory predicts: below a threshold the signal stays local; above it, activity suddenly spreads and sustains itself. Masking and divided attention raise the threshold."
    >
      <Slider label="Stimulus strength" value={strength} min={0} max={1} step={0.05} onChange={setStrength} format={(v) => pct(v)} />
      <div className="mt-2 flex flex-wrap gap-2">
        <Pill active={mask} onClick={() => setMask(!mask)}>
          {mask ? "Mask on" : "Mask off"}
        </Pill>
        <Pill active={blink} onClick={() => setBlink(!blink)}>
          {blink ? "Attention busy with a first target" : "Attention free"}
        </Pill>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`Activity over time. Sensory areas peak at ${pct(Math.max(...trial.s))}; the workspace network peaks at ${pct(trial.peak)}. ${ignited ? "The workspace ignites." : "The workspace does not ignite."}`}>
        <rect x={x(STIM[0])} y={PAD.t} width={x(STIM[1]) - x(STIM[0])} height={H - PAD.t - PAD.b} fill={C.grid} />
        {mask && <rect x={x(MASK[0])} y={PAD.t} width={x(MASK[1]) - x(MASK[0])} height={H - PAD.t - PAD.b} fill="color-mix(in oklab, #c2410c 18%, transparent)" />}
        {[0, 0.5, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="10" fill={C.soft}>
              {g === 0 ? "low" : g === 1 ? "high" : ""}
            </text>
          </g>
        ))}
        <text x={x(STIM[0])} y={H - 10} fontSize="10" fill={C.soft}>
          stimulus
        </text>
        {mask && (
          <text x={x(MASK[1]) + 4} y={H - 10} fontSize="10" fill={C.bad}>
            mask
          </text>
        )}
        <text x={W - PAD.r} y={H - 10} textAnchor="end" fontSize="10" fill={C.soft}>
          time →
        </text>
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={line(trial.s)} />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={line(trial.w)} />
      </svg>
      <div className="flex flex-wrap gap-4 text-xs">
        <span style={{ color: C.a }}>━ sensory areas (early, local)</span>
        <span style={{ color: C.b }}>━ workspace network (late, widespread)</span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs" aria-hidden>
        <span className="text-muted">Broadcast reaches:</span>
        {PROCESSORS.map((p) => (
          <span key={p} className="rounded-full border px-2 py-0.5" style={{ borderColor: C.b, background: `color-mix(in oklab, #e07b39 ${Math.round(Math.min(1, trial.peak) * 60)}%, transparent)` }}>
            {p}
          </span>
        ))}
      </div>

      <p className="mt-2 text-sm" aria-live="polite">
        {ignited ? (
          <>
            <strong>Ignition.</strong> The signal crossed the threshold, the workspace lit up and stayed up for a while, and the content was broadcast. The model would report <strong>seen</strong>.
          </>
        ) : (
          <>
            <strong>No ignition.</strong> The sensory areas still responded, but the activity stayed local. The model would report <strong>not seen</strong>, even though the stimulus was processed.
          </>
        )}
      </p>

      <p className="mt-4 text-sm font-medium">Chance of ignition at each strength (30 noisy trials per point)</p>
      <svg viewBox={`0 0 ${W} ${H2}`} className="mt-1 w-full" role="img" aria-label={`Chance of ignition rises steeply with strength. At the current strength it is ${pct(here[1])}.`}>
        {[0, 0.5, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y2(g)} y2={y2(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y2(g) + 4} textAnchor="end" fontSize="10" fill={C.soft}>
              {pct(g)}
            </text>
          </g>
        ))}
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <text key={v} x={x2(v)} y={H2 - 8} textAnchor="middle" fontSize="10" fill={C.soft}>
            {pct(v)}
          </text>
        ))}
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={curve.map(([s, p]) => `${x2(s)},${y2(p)}`).join(" ")} />
        <line x1={x2(strength)} x2={x2(strength)} y1={PAD.t} y2={H2 - PAD.b} stroke={C.a} strokeDasharray="4 4" />
        <circle cx={x2(here[0])} cy={y2(here[1])} r="5" fill={C.a} />
      </svg>
      <p className="text-xs text-muted">Horizontal axis: stimulus strength. A steep step, rather than a gentle slope, is what &quot;all or none&quot; means.</p>
    </Frame>
  );
}

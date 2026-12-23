"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const W = 640;
const H = 280;
const PAD = { l: 48, r: 14, t: 16, b: 46 };
const MAX_STEPS = 48;

type Step = "pair" | "alone" | "rest";

// Illustrative model, not fitted to data. Learning follows a prediction-error rule
// (in the style of Rescorla and Wagner): on each trial the change is a fraction
// (the learning rate) of the gap between what happened and what was expected.
// To show that extinction is new learning, extinction builds a separate "the tone
// now means nothing" memory instead of erasing the original. A rest lets that newer
// memory weaken, so the response partly returns (spontaneous recovery).
function run(steps: Step[], rate: number) {
  let exc = 0;
  let inh = 0;
  const pts: { i: number; kind: Step; cr: number; err: number; exc: number; inh: number }[] = [];
  let i = 0;
  for (const s of steps) {
    if (s === "rest") {
      inh *= 0.45;
      pts.push({ i, kind: s, cr: Math.max(0, exc - inh), err: 0, exc, inh });
      continue;
    }
    const cr = Math.max(0, exc - inh);
    const outcome = s === "pair" ? 1 : 0;
    const err = outcome - cr;
    if (err > 0) exc += rate * err;
    else inh += rate * -err;
    pts.push({ i, kind: s, cr, err, exc, inh });
    i++;
  }
  return { pts, trials: i };
}

const rep = (s: Step, n: number) => Array.from({ length: n }, () => s);
const PRESETS: Record<string, { label: string; steps: Step[] }> = {
  acq: { label: "Acquisition", steps: rep("pair", 12) },
  ext: { label: "Then extinction", steps: [...rep("pair", 12), ...rep("alone", 12)] },
  spont: { label: "Then a rest", steps: [...rep("pair", 12), ...rep("alone", 12), "rest", ...rep("alone", 6)] },
};

export function ClassicalConditioning() {
  const [steps, setSteps] = useState<Step[]>(PRESETS.acq.steps);
  const [preset, setPreset] = useState("acq");
  const [rate, setRate] = useState(0.25);
  const [showStore, setShowStore] = useState(false);
  const { pts, trials } = useMemo(() => run(steps, rate), [steps, rate]);

  const n = Math.max(trials, 12);
  const x = (t: number) => PAD.l + ((t + 0.5) / n) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - Math.min(1.2, v) / 1.2) * (H - PAD.t - PAD.b);
  const trialPts = pts.filter((p) => p.kind !== "rest");
  const last = trialPts[trialPts.length - 1];
  const nowCr = pts.length ? Math.max(0, pts[pts.length - 1].exc - pts[pts.length - 1].inh) : 0;

  function add(s: Step) {
    if (steps.length >= MAX_STEPS) return;
    setSteps([...steps, s]);
    setPreset("custom");
  }

  const pathCr = trialPts.map((p) => `${x(p.i)},${y(p.cr)}`).join(" ");
  const pathExc = trialPts.map((p) => `${x(p.i)},${y(p.exc)}`).join(" ");
  const pathInh = trialPts.map((p) => `${x(p.i)},${y(p.inh)}`).join(" ");

  return (
    <Frame
      title="Try it: train a tone, then take the food away"
      caption="An illustrative model, not real data. It uses a prediction-error learning rule and treats extinction as new learning that sits on top of the original, which is how Bouton's review describes extinction. The amount of recovery after a rest is chosen for illustration."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(PRESETS).map(([k, p]) => (
          <Pill
            key={k}
            active={preset === k}
            onClick={() => {
              setSteps(p.steps);
              setPreset(k);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-sm">
        <button type="button" className="rounded-lg border border-line px-3 py-1 hover:border-foreground/40" onClick={() => add("pair")}>
          + Tone, then food
        </button>
        <button type="button" className="rounded-lg border border-line px-3 py-1 hover:border-foreground/40" onClick={() => add("alone")}>
          + Tone alone
        </button>
        <button type="button" className="rounded-lg border border-line px-3 py-1 hover:border-foreground/40" onClick={() => add("rest")}>
          + Rest (a day off)
        </button>
        <button
          type="button"
          className="text-accent underline underline-offset-2"
          onClick={() => {
            setSteps([]);
            setPreset("custom");
          }}
        >
          Clear
        </button>
      </div>
      <div className="mt-3">
        <Slider label="Learning rate" value={rate} min={0.05} max={0.6} step={0.05} onChange={setRate} format={(v) => v.toFixed(2)} />
      </div>
      <label className="mt-2 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={showStore} onChange={(e) => setShowStore(e.target.checked)} />
        Show what the model has stored (original learning and extinction learning)
      </label>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Conditioned response over ${trials} trials. Current response strength ${Math.round(nowCr * 100)} out of 100.${showStore && last ? ` Original learning ${Math.round(last.exc * 100)}, extinction learning ${Math.round(last.inh * 100)}.` : ""}`}
      >
        {[0, 0.5, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g === 0 ? "none" : g === 1 ? "max" : "half"}
            </text>
          </g>
        ))}
        <text x={PAD.l} y={H - 8} fontSize="11" fill={C.soft}>
          Trials →   green dot: tone then food · grey dot: tone alone
        </text>
        {trialPts.map((p) => (
          <circle key={`d${p.i}`} cx={x(p.i)} cy={H - PAD.b + 12} r={3.5} fill={p.kind === "pair" ? C.good : C.soft} />
        ))}
        {pts.map((p, k) =>
          p.kind === "rest" ? (
            <g key={`r${k}`}>
              <line x1={x(p.i - 0.5)} x2={x(p.i - 0.5)} y1={PAD.t} y2={H - PAD.b} stroke={C.b} strokeDasharray="4 4" />
              <text x={x(p.i - 0.5) + 4} y={PAD.t + 12} fontSize="11" fill={C.b}>
                rest
              </text>
            </g>
          ) : null,
        )}
        {showStore && trialPts.length > 1 && (
          <>
            <polyline fill="none" stroke={C.good} strokeWidth="1.5" strokeDasharray="5 3" points={pathExc} />
            <polyline fill="none" stroke={C.bad} strokeWidth="1.5" strokeDasharray="5 3" points={pathInh} />
          </>
        )}
        {trialPts.length > 1 && <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={pathCr} />}
        {trialPts.map((p) => (
          <circle key={`c${p.i}`} cx={x(p.i)} cy={y(p.cr)} r={2.5} fill={C.a} />
        ))}
      </svg>
      <div className="mt-1 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.a }} /> Salivation to the tone (the conditioned response)
        </span>
        {showStore && (
          <>
            <span className="flex items-center gap-2">
              <span className="inline-block h-1 w-5" style={{ background: C.good }} /> Original learning: tone means food
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-1 w-5" style={{ background: C.bad }} /> Extinction learning: tone means nothing now
            </span>
          </>
        )}
      </div>
      <p className="mt-2 text-sm">
        {last
          ? `Last trial: the response was ${Math.round(last.cr * 100)} out of 100 and the prediction error was ${last.err >= 0 ? "+" : ""}${Math.round(last.err * 100)}. Big surprises mean big changes; as the tone becomes a good predictor, the error shrinks and learning slows.`
          : "Add some trials to begin."}
      </p>
    </Frame>
  );
}

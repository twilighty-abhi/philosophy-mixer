"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, phi, pct, rng } from "../shared";

const D = 0.65; // Gollwitzer and Sheeran (2006): 94 independent tests, d = .65
const DAYS = 28;

function invPhi(p: number) {
  let lo = -8;
  let hi = 8;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (phi(mid) < p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

const CHECKS = [
  "Someone else could tell exactly when this moment happens",
  "The moment comes up on most days",
  "The action is small enough to start straight away",
];

export function IfThenPlanner() {
  const [cue, setCue] = useState("");
  const [action, setAction] = useState("");
  const [ticks, setTicks] = useState<boolean[]>([false, false, false]);
  const [base, setBase] = useState(0.4);
  const [seed, setSeed] = useState(7);

  // Illustrative translation of d into follow-through rates: assumes a normal-curve
  // threshold model, so the plan shifts each day's underlying tendency by d.
  const planRate = phi(invPhi(base) + D);
  const days = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: DAYS }, () => r()).map((u) => ({ goal: u < base, plan: u < planRate }));
  }, [seed, base, planRate]);
  const goalCount = days.filter((d) => d.goal).length;
  const planCount = days.filter((d) => d.plan).length;

  const cueText = cue.trim() || "[situation]";
  const actText = action.trim() || "[action]";
  const ready = ticks.every(Boolean) && cue.trim() && action.trim();

  const cell = 17;
  const W = 640;
  const x0 = 120;

  return (
    <Frame
      title="Try it: build an if-then plan"
      caption="The month below is an illustrative model, not real data. It turns the average effect from Gollwitzer and Sheeran's meta-analysis (94 tests, d = .65) into daily follow-through by assuming a normal-curve model, starting from the goal-only rate you choose. The days are random draws. Real effects vary, and are reported to be smaller in real-world health settings."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          <span className="text-muted">If (a specific moment or situation)</span>
          <input
            type="text"
            value={cue}
            maxLength={80}
            placeholder="for example, I have finished my morning coffee"
            onChange={(e) => setCue(e.target.value)}
            className="rounded-md border border-line bg-transparent px-2 py-1"
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-muted">then I will (one concrete action)</span>
          <input
            type="text"
            value={action}
            maxLength={80}
            placeholder="for example, put on my running shoes"
            onChange={(e) => setAction(e.target.value)}
            className="rounded-md border border-line bg-transparent px-2 py-1"
          />
        </label>
      </div>
      <p className="mt-3 rounded-lg border border-line p-3 text-sm">
        <strong>If</strong> {cueText}, <strong>then</strong> I will {actText}.
      </p>
      <fieldset className="mt-3">
        <legend className="text-sm text-muted">Check your plan:</legend>
        <div className="mt-1 grid gap-1">
          {CHECKS.map((c, i) => (
            <label key={c} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={ticks[i]} onChange={(e) => setTicks((t) => t.map((v, j) => (j === i ? e.target.checked : v)))} />
              {c}
            </label>
          ))}
        </div>
        <p className="mt-1 text-sm" aria-live="polite">
          {ready ? "Your plan has a clear cue and a clear action. That is the structure the studies tested." : "Fill in both parts and tick all three checks. If one fails, make the cue or the action more concrete."}
        </p>
      </fieldset>

      <div className="mt-4">
        <Slider label="Goal-only follow-through" value={base} min={0.1} max={0.8} step={0.05} onChange={setBase} format={(v) => pct(v)} />
      </div>
      <svg
        viewBox={`0 0 ${W} 110`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Simulated month of 28 days. Goal only: acted on ${goalCount} days. With an if-then plan: acted on ${planCount} days.`}
      >
        {[
          { label: "Goal only", key: "goal" as const, y: 14, colour: C.b, n: goalCount },
          { label: "If-then plan", key: "plan" as const, y: 58, colour: C.a, n: planCount },
        ].map((row) => (
          <g key={row.key}>
            <text x={x0 - 10} y={row.y + 14} textAnchor="end" fontSize="12" fill="currentColor">
              {row.label}
            </text>
            {days.map((d, i) => (
              <rect
                key={i}
                x={x0 + i * cell}
                y={row.y}
                width={cell - 3}
                height={cell + 2}
                rx={3}
                fill={d[row.key] ? row.colour : "none"}
                stroke={d[row.key] ? row.colour : C.grid}
              />
            ))}
            <text x={x0 + DAYS * cell + 6} y={row.y + 15} fontSize="12" fill="currentColor">
              {row.n}/{DAYS}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          Expected follow-through: goal only <strong className="tabular-nums">{pct(base)}</strong>, with a plan{" "}
          <strong className="tabular-nums">{pct(planRate)}</strong>
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setSeed((s) => s + 1)}>
          Run another month
        </button>
      </div>
    </Frame>
  );
}

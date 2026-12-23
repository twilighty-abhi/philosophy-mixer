"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, pct, rng } from "../shared";

// The "reason-giving trap". The learner picks one of four identical items and gives a reason.
// Then a simulated group shows what happens when position, not quality, drives choices.
// The group is an illustrative model with invented numbers, not data from Nisbett and Wilson (1977).

const REASONS = [
  "It looked slightly better made",
  "The colour seemed a little richer",
  "It felt like the best one",
  "Its position in the row",
  "No idea, I just picked",
];

const W = 520;
const H = 200;
const PAD = { l: 40, r: 12, t: 12, b: 34 };
const N = 200;

function simulate(pull: number, seed: number) {
  // Weight for position i (0 = left) grows with the "pull" towards the right-hand end.
  const w = [0, 1, 2, 3].map((i) => Math.exp(pull * i));
  const total = w.reduce((a, b) => a + b, 0);
  const r = rng(seed);
  const counts = [0, 0, 0, 0];
  for (let k = 0; k < N; k++) {
    let u = r() * total;
    for (let i = 0; i < 4; i++) {
      u -= w[i];
      if (u <= 0 || i === 3) {
        counts[i]++;
        break;
      }
    }
  }
  return counts;
}

function Item({ x, chosen }: { x: number; chosen: boolean }) {
  return (
    <g>
      <rect x={x} y={20} width={70} height={110} rx={8} fill={C.a} fillOpacity={0.18} stroke={chosen ? C.b : "currentColor"} strokeOpacity={chosen ? 1 : 0.4} strokeWidth={chosen ? 3 : 1} />
      {[0, 1, 2, 3, 4].map((k) => (
        <line key={k} x1={x + 8} x2={x + 62} y1={36 + k * 20} y2={36 + k * 20} stroke={C.a} strokeOpacity={0.5} />
      ))}
    </g>
  );
}

export function ReasonTrap() {
  const [pick, setPick] = useState<number | null>(null);
  const [reason, setReason] = useState<number | null>(null);
  const [pull, setPull] = useState(0.5);
  const counts = useMemo(() => simulate(pull, 7), [pull]);
  const revealed = pick !== null && reason !== null;
  const max = Math.max(...counts, 1);
  const bw = (W - PAD.l - PAD.r) / 4;
  const y = (v: number) => PAD.t + (1 - v / max) * (H - PAD.t - PAD.b);

  return (
    <Frame
      title="Try it: why did you choose that one?"
      caption="Step 1 uses you. Step 2 is an illustrative simulation with invented numbers, not data from any study: it shows how a hidden cause, here position in the row, can drive choices that people then explain by quality."
    >
      <p className="text-sm text-muted">Step 1. Here are four scarves. Pick the one you would take home.</p>
      <svg viewBox="0 0 400 150" className="mt-2 w-full max-w-md" role="img" aria-label={pick === null ? "Four scarves in a row, labelled A to D from left to right." : `Four scarves in a row. You picked scarf ${"ABCD"[pick]}.`}>
        {[0, 1, 2, 3].map((i) => (
          <Item key={i} x={15 + i * 95} chosen={pick === i} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <text key={i} x={50 + i * 95} y={146} textAnchor="middle" fontSize="12" fill={C.soft}>
            {"ABCD"[i]}
          </text>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {[0, 1, 2, 3].map((i) => (
          <Pill key={i} active={pick === i} onClick={() => setPick(i)}>
            Scarf {"ABCD"[i]}
          </Pill>
        ))}
      </div>

      {pick !== null && (
        <div className="mt-4">
          <p className="text-sm text-muted">What was the main reason for your choice?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {REASONS.map((r, i) => (
              <Pill key={i} active={reason === i} onClick={() => setReason(i)}>
                {r}
              </Pill>
            ))}
          </div>
        </div>
      )}

      {revealed && (
        <div className="mt-4 space-y-3 text-sm" aria-live="polite">
          <p>
            <strong>The four scarves are the same drawing.</strong> Nothing about quality or colour differs.
            {reason !== null && reason <= 2
              ? " So a reason about quality, however sincere, cannot be the real cause of your choice. You had honest access to what you felt; the cause of the feeling is another matter."
              : reason === 3
                ? " You named position, the one thing that did differ. Whether people usually notice a cause like this is exactly what the classic studies asked."
                : " \"No idea\" is the most honest answer available here, and it is rarer than you might think."}
          </p>
          <p className="text-muted">Step 2. Now imagine 200 people doing the same thing. Change how strongly position pulls choices to the right.</p>
          <Slider label="Pull towards the right" value={pull} min={0} max={1} step={0.05} onChange={setPull} format={(v) => v.toFixed(2)} />
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Simulated choices of 200 people: ${counts.map((c, i) => `scarf ${"ABCD"[i]} ${c}`).join(", ")}.`}>
            {[0, 0.5, 1].map((g) => (
              <g key={g}>
                <line x1={PAD.l} x2={W - PAD.r} y1={y(g * max)} y2={y(g * max)} stroke={C.grid} />
                <text x={PAD.l - 6} y={y(g * max) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                  {Math.round(g * max)}
                </text>
              </g>
            ))}
            {counts.map((c, i) => (
              <g key={i}>
                <rect x={PAD.l + i * bw + 14} y={y(c)} width={bw - 28} height={H - PAD.b - y(c)} fill={i === 3 ? C.b : C.a} rx={3} />
                <text x={PAD.l + i * bw + bw / 2} y={H - 14} textAnchor="middle" fontSize="11" fill={C.soft}>
                  {`Scarf ${"ABCD"[i]}`}
                </text>
                <text x={PAD.l + i * bw + bw / 2} y={y(c) - 4} textAnchor="middle" fontSize="11" fill="currentColor">
                  {pct(c / N)}
                </text>
              </g>
            ))}
          </svg>
          <p>
            With a strong pull, the right-hand scarf wins clearly. Now suppose each person in this imagined group is asked why, and most give a reason
            about the scarf itself. Their reports would describe what they felt correctly and get the cause wrong. That is the gap between the
            <em> contents</em> of the mind, which you can report, and the <em>processes</em> behind them, which you often cannot.
          </p>
        </div>
      )}
    </Frame>
  );
}

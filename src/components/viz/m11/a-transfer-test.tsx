"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, rng } from "../shared";

// Transfer test. Two puzzles with the same deep structure (a small sample gives an
// extreme first result, which is then followed by something more ordinary) in
// different clothing. Between them, a simulation of the law of large numbers.
// Both puzzles are invented; the simulation is a model, not data.
type Puzzle = { story: string; q: string; options: string[]; answer: number; why: string };

const PUZZLES: Puzzle[] = [
  {
    story: "A food critic eats one meal at a new restaurant and it is superb. When she goes back, the meal is merely good.",
    q: "What is the most likely explanation?",
    options: [
      "The chef got lazy after the first visit",
      "One meal is a small sample, so a superb first meal was probably partly luck",
      "She was in a worse mood the second time",
    ],
    answer: 1,
    why: "Any restaurant has good and bad nights. A single meal is a tiny sample, so it can easily land far from the restaurant's usual standard. An extreme first result is likely to be followed by a more ordinary one, with no change in the chef.",
  },
  {
    story: "A new footballer scores in each of her first three games. Over the rest of the season she scores at an ordinary rate for her position.",
    q: "What is the most likely explanation?",
    options: [
      "The pressure of fame got to her",
      "Defenders worked out how to stop her",
      "Three games is a small sample, so a brilliant start was probably partly luck",
    ],
    answer: 2,
    why: "This is the restaurant puzzle in new clothing. Three games is a small sample, so a hot start can be partly chance, and the rest of the season looks more ordinary. The other stories might be true, but you would need evidence for them.",
  },
];

const TRUE_Q = 7; // the restaurant's real average, out of 10
const SD = 1.5; // night-to-night variation, invented
const CRITICS = 150;

export function TransferTest() {
  const [picks, setPicks] = useState<(number | null)[]>([null, null]);
  const [n, setN] = useState(1);
  const avgs = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: CRITICS }, () => {
      let s = 0;
      for (let k = 0; k < n; k++) s += TRUE_Q + SD * gauss(r);
      return Math.max(0, Math.min(10, s / n));
    });
  }, [n]);
  const superb = avgs.filter((a) => a >= 9).length;

  const W = 640;
  const H = 150;
  const PAD = { l: 20, r: 20 };
  const x = (v: number) => PAD.l + (v / 10) * (W - PAD.l - PAD.r);
  const jitter = useMemo(() => {
    const r = rng(5);
    return avgs.map(() => r());
  }, [avgs]);

  function choose(pi: number, o: number) {
    if (picks[pi] !== null) return;
    setPicks((p) => p.map((v, k) => (k === pi ? o : v)));
  }

  const renderPuzzle = (pi: number) => {
    const p = PUZZLES[pi];
    const pick = picks[pi];
    return (
      <div className="rounded-lg border border-line p-3">
        <p className="text-sm text-muted">Puzzle {pi + 1}</p>
        <p className="mt-1">{p.story}</p>
        <p className="mt-1 text-sm font-medium">{p.q}</p>
        <div className="mt-2 flex flex-col gap-2">
          {p.options.map((o, k) => (
            <button
              key={o}
              type="button"
              onClick={() => choose(pi, k)}
              aria-pressed={pick === k}
              disabled={pick !== null && pick !== k && k !== p.answer}
              className="rounded-lg border border-line px-3 py-1.5 text-left text-sm disabled:opacity-40"
              style={{ borderColor: pick !== null ? (k === p.answer ? C.good : pick === k ? C.bad : undefined) : undefined }}
            >
              {o}
            </button>
          ))}
        </div>
        {pick !== null && (
          <p className="mt-2 text-sm" aria-live="polite">
            <strong style={{ color: pick === p.answer ? C.good : C.bad }}>{pick === p.answer ? "Yes." : "Probably not."}</strong> {p.why}
          </p>
        )}
      </div>
    );
  };

  return (
    <Frame
      title="Does the lesson travel? A transfer test"
      caption="Both puzzles are invented, and the middle chart is a simulation with made-up numbers, not data. The point is whether you notice that the second puzzle has the same structure as the first."
    >
      {renderPuzzle(0)}
      {picks[0] !== null && (
        <div className="mt-4">
          <p className="text-sm font-medium">Why small samples mislead: 150 critics, each visiting the same restaurant</p>
          <p className="text-sm text-muted">The restaurant&apos;s true standard is 7 out of 10. Each dot is one critic&apos;s average score. Change how many meals each critic eats.</p>
          <div className="mt-2">
            <Slider label="Meals per critic" value={n} min={1} max={20} step={1} onChange={setN} />
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mt-2 w-full"
            role="img"
            aria-label={`With ${n} meal${n === 1 ? "" : "s"} each, ${superb} of ${CRITICS} critics give an average of 9 or more, although the true standard is 7.`}
          >
            <rect x={x(9)} y={8} width={x(10) - x(9)} height={H - 40} fill={C.b} opacity={0.12} />
            <text x={x(9.5)} y={22} textAnchor="middle" fontSize="11" fill={C.soft}>
              superb
            </text>
            <line x1={x(TRUE_Q)} x2={x(TRUE_Q)} y1={8} y2={H - 32} stroke="currentColor" strokeDasharray="4 4" />
            {avgs.map((a, k) => (
              <circle key={k} cx={x(a)} cy={30 + jitter[k] * (H - 70)} r={3.5} fill={a >= 9 ? C.b : C.a} opacity={0.75} />
            ))}
            {[0, 2, 4, 6, 8, 10].map((t) => (
              <text key={t} x={x(t)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
                {t}
              </text>
            ))}
          </svg>
          <p className="text-sm">
            Critics who think it is superb: <strong className="tabular-nums">{superb}</strong> of {CRITICS}
          </p>
        </div>
      )}
      {picks[0] !== null && <div className="mt-4">{renderPuzzle(1)}</div>}
      {picks[1] !== null && (
        <p className="mt-3 text-sm">
          {picks[1] === PUZZLES[1].answer
            ? "You carried the idea across. Notice that nothing told you the second puzzle was about samples: you had to see the deep structure yourself."
            : "This is the transfer problem in action. The second puzzle had the same structure, but in new clothing it did not call up what you had just learned."}
        </p>
      )}
    </Frame>
  );
}

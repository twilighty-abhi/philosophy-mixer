"use client";

import { useEffect, useState } from "react";
import { C, Frame } from "../shared";

// A self-test in the style of "feeling of warmth" studies: while working on a
// problem, the learner rates how close they feel to the answer at regular
// prompts. Insight-type puzzles and step-by-step calculations are mixed.
type Problem = { id: string; kind: "insight" | "routine"; text: string; answer: string };

const PROBLEMS: Problem[] = [
  { id: "rat", kind: "insight", text: "Find one word that goes with all three: pine, crab, sauce.", answer: "Apple (pineapple, crab apple, apple sauce)." },
  { id: "twins", kind: "insight", text: "Two girls were born to the same mother, on the same day, in the same year, yet they are not twins. How?", answer: "They are two of a set of triplets (or more)." },
  { id: "strings", kind: "insight", text: "Two strings hang from the ceiling, too far apart to hold both at once. On a table is a pair of pliers. How can you tie the strings together?", answer: "Tie the pliers to one string and swing it like a pendulum. Hold the other string and catch the swinging one." },
  { id: "mult", kind: "routine", text: "Without a calculator: what is 17 × 24?", answer: "408 (17 × 20 = 340, plus 17 × 4 = 68)." },
  { id: "sum", kind: "routine", text: "What is the sum of all whole numbers from 1 to 20?", answer: "210 (ten pairs that each add to 21)." },
  { id: "price", kind: "routine", text: "Three pencils cost 45p. How much do seven cost?", answer: "£1.05 (15p each)." },
];

const PROMPT_S = 10;
type Run = { id: string; kind: Problem["kind"]; ratings: { t: number; r: number }[]; end: number; solved: boolean };

export function WarmthRatings() {
  const [active, setActive] = useState<string | null>(null);
  const [start, setStart] = useState(0);
  const [now, setNow] = useState(0);
  const [ratings, setRatings] = useState<{ t: number; r: number }[]>([]);
  const [runs, setRuns] = useState<Run[]>([]);
  const [reveal, setReveal] = useState<string | null>(null);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setNow(performance.now()), 250);
    return () => clearInterval(id);
  }, [active]);

  const elapsed = active ? Math.max(0, (now - start) / 1000) : 0;
  const due = active ? Math.floor(elapsed / PROMPT_S) > ratings.length : false;
  const prob = PROBLEMS.find((p) => p.id === active);

  // Event timestamps share performance.now()'s clock, so times can be compared.
  function begin(id: string, t: number) {
    setActive(id);
    setStart(t);
    setNow(t);
    setRatings([]);
    setReveal(null);
  }

  function rate(r: number, t: number) {
    setRatings((x) => [...x, { t: (t - start) / 1000, r }]);
  }

  function finish(solved: boolean, t: number) {
    if (!prob) return;
    const end = (t - start) / 1000;
    setRuns((x) => [...x.filter((q) => q.id !== prob.id), { id: prob.id, kind: prob.kind, ratings: solved ? [...ratings, { t: end, r: 7 }] : ratings, end, solved }]);
    setReveal(prob.id);
    setActive(null);
  }

  const W = 640;
  const H = 240;
  const PAD = { l: 44, r: 14, t: 14, b: 38 };
  const SPAN = 60;
  const x = (before: number) => PAD.l + (1 - Math.min(before, SPAN) / SPAN) * (W - PAD.l - PAD.r);
  const y = (r: number) => PAD.t + (1 - (r - 1) / 6) * (H - PAD.t - PAD.b);
  const solvedRuns = runs.filter((r) => r.solved && r.ratings.length > 1);

  return (
    <Frame
      title="Try it: how warm are you?"
      caption="Your own ratings, not study data. The chart lines up each solved problem at the moment you solved it, so you can compare how your feeling of closeness changed in the seconds before. In the classic finding, ratings for insight puzzles stay low and then jump, while ratings for step-by-step problems climb gradually."
    >
      <p className="text-sm text-muted">
        Pick a problem. Every {PROMPT_S} seconds you will be asked how close you feel to the answer, from 1 (cold) to 7 (hot). Be honest: rate the feeling, not your hope.
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {PROBLEMS.map((p, i) => {
          const done = runs.find((r) => r.id === p.id);
          return (
            <button
              key={p.id}
              type="button"
              disabled={!!active}
              onClick={(e) => begin(p.id, e.timeStamp)}
              className="rounded-lg border border-line px-3 py-2 text-left text-sm disabled:opacity-40"
              style={{ borderColor: active === p.id ? "currentColor" : undefined }}
            >
              <span className="font-semibold">Problem {i + 1}</span>
              {done && <span className="text-muted"> · {done.solved ? `solved in ${Math.round(done.end)} s` : "gave up"}</span>}
            </button>
          );
        })}
      </div>
      {prob && (
        <div className="mt-4 rounded-lg border border-line p-3">
          <p className="font-medium">{prob.text}</p>
          <p className="mt-1 text-sm text-muted tabular-nums">{Math.floor(elapsed)} s</p>
          {due ? (
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm" aria-live="assertive">
              <span>How close do you feel?</span>
              {[1, 2, 3, 4, 5, 6, 7].map((r) => (
                <button key={r} type="button" onClick={(e) => rate(r, e.timeStamp)} className="h-8 w-8 rounded-full border border-line" style={{ background: `color-mix(in oklab, ${C.bad} ${(r - 1) * 14}%, transparent)` }}>
                  {r}
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-2 flex gap-3 text-sm">
              <button type="button" onClick={(e) => finish(true, e.timeStamp)} className="rounded-lg border border-foreground px-3 py-1">
                I have the answer
              </button>
              <button type="button" onClick={(e) => finish(false, e.timeStamp)} className="text-accent underline underline-offset-2">
                Give up and show me
              </button>
            </div>
          )}
        </div>
      )}
      {reveal && (
        <p className="mt-3 text-sm">
          <strong>Answer:</strong> {PROBLEMS.find((p) => p.id === reveal)?.answer} Was yours right? If not, this round does not really count as solved.
        </p>
      )}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={
          solvedRuns.length
            ? `Warmth ratings before solution for ${solvedRuns.length} solved problems: ${solvedRuns.map((r) => `${r.kind === "insight" ? "puzzle" : "calculation"} ratings ${r.ratings.map((q) => q.r).join(", ")}`).join("; ")}.`
            : "No solved problems with ratings yet."
        }
      >
        {[1, 4, 7].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g === 1 ? "1 cold" : g === 7 ? "7 hot" : g}
            </text>
          </g>
        ))}
        {[60, 40, 20, 0].map((s) => (
          <text key={s} x={x(s)} y={H - 18} textAnchor="middle" fontSize="11" fill={C.soft}>
            {s === 0 ? "solved" : `${s} s before`}
          </text>
        ))}
        {solvedRuns.map((r) => {
          const colour = r.kind === "insight" ? C.b : C.a;
          const pts = r.ratings.map((q) => `${x(r.end - q.t)},${y(q.r)}`).join(" ");
          return (
            <g key={r.id}>
              <polyline points={pts} fill="none" stroke={colour} strokeWidth="2.5" />
              {r.ratings.map((q, i) => (
                <circle key={i} cx={x(r.end - q.t)} cy={y(q.r)} r="3.5" fill={colour} />
              ))}
            </g>
          );
        })}
        {!solvedRuns.length && (
          <text x={W / 2} y={H / 2} textAnchor="middle" fontSize="13" fill={C.soft}>
            Solve a problem that takes longer than {PROMPT_S} seconds to see your curve here.
          </text>
        )}
      </svg>
      <div className="mt-1 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} /> Problems 1-3 (insight-type puzzles)
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} /> Problems 4-6 (step-by-step calculations)
        </span>
      </div>
    </Frame>
  );
}

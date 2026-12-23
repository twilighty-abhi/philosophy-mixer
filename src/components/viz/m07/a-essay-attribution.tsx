"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

// A try-it in the style of Jones and Harris (1967). The learner's own ratings are the data.
// No numbers from the original study are shown, because the research brief does not give them.
const CASES = [
  { id: "pro-chose", side: "for", choice: true },
  { id: "pro-assigned", side: "for", choice: false },
  { id: "anti-chose", side: "against", choice: true },
  { id: "anti-assigned", side: "against", choice: false },
] as const;

const W = 640;
const H = 220;
const PAD = { l: 120, r: 20, t: 16, b: 34 };

export function EssayAttributionTry() {
  const [step, setStep] = useState(0);
  const [ratings, setRatings] = useState<number[]>([0, 0, 0, 0]);
  const [current, setCurrent] = useState(0);
  const done = step >= CASES.length;
  const c = CASES[Math.min(step, CASES.length - 1)];

  function submit() {
    setRatings((r) => r.map((v, i) => (i === step ? current : v)));
    setStep((s) => s + 1);
    setCurrent(0);
  }

  const x = (v: number) => PAD.l + ((v + 5) / 10) * (W - PAD.l - PAD.r);
  const rowH = (H - PAD.t - PAD.b) / CASES.length;
  const assignedGap = (Math.abs(ratings[1]) + Math.abs(ratings[3])) / 2;

  return (
    <Frame
      title="Try it: what does the essay writer really think?"
      caption="A try-it modelled on the Jones and Harris (1967) design, using your own ratings, not data from the study. If the writer was assigned a side, the essay tells you almost nothing about their own view, so a rating near the middle is the logical answer. Jones and Harris found readers still inferred that assigned writers partly held the position."
    >
      {!done ? (
        <div className="space-y-3 text-sm">
          <p className="text-muted">
            Essay {step + 1} of {CASES.length}
          </p>
          <div className="rounded-lg border border-line p-3">
            <p>
              A student wrote a short, fairly persuasive essay arguing <strong>{c.side}</strong> a controversial political leader.
            </p>
            <p className="mt-2">
              {c.choice ? (
                <>
                  The student was <strong>free to choose</strong> which side to argue.
                </>
              ) : (
                <>
                  The student was <strong>told which side to argue</strong> by a teacher, and had no choice.
                </>
              )}
            </p>
          </div>
          <Slider
            label="The writer's own view"
            value={current}
            min={-5}
            max={5}
            step={1}
            onChange={setCurrent}
            format={(v) => (v > 0 ? `+${v}` : `${v}`)}
          />
          <p className="text-muted">-5 = strongly against the leader, 0 = cannot tell, +5 = strongly for.</p>
          <button type="button" onClick={submit} className="rounded-md border border-foreground bg-foreground px-3 py-1 text-background">
            Next essay
          </button>
        </div>
      ) : (
        <div className="text-sm">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full"
            role="img"
            aria-label={`Your ratings of the writer's view: ${CASES.map((k, i) => `${k.side}, ${k.choice ? "chose" : "assigned"}: ${ratings[i]}`).join("; ")}.`}
          >
            {[-5, -2.5, 0, 2.5, 5].map((g) => (
              <g key={g}>
                <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={g === 0 ? C.soft : C.grid} strokeDasharray={g === 0 ? "4 3" : undefined} />
                <text x={x(g)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
                  {g === 0 ? "can't tell" : g > 0 ? `+${g}` : g}
                </text>
              </g>
            ))}
            {CASES.map((k, i) => {
              const yy = PAD.t + i * rowH + rowH / 2;
              const v = ratings[i];
              return (
                <g key={k.id}>
                  <text x={PAD.l - 8} y={yy + 4} textAnchor="end" fontSize="12" fill="currentColor">
                    {k.side === "for" ? "For" : "Against"}, {k.choice ? "chose" : "assigned"}
                  </text>
                  <line x1={x(0)} x2={x(v)} y1={yy} y2={yy} stroke={k.choice ? C.a : C.b} strokeWidth="8" strokeLinecap="round" />
                  <circle cx={x(v)} cy={yy} r="6" fill={k.choice ? C.a : C.b} />
                </g>
              );
            })}
          </svg>
          <p className="mt-2">
            Your assigned-essay ratings were on average <strong className="tabular-nums">{assignedGap.toFixed(1)}</strong> points from the middle.{" "}
            {assignedGap >= 1
              ? "Like the readers in Jones and Harris, you read some of the writer's real view into an essay they had no choice about. That is the correspondence bias."
              : "You discounted the assigned essays almost completely. Many people do not: in Jones and Harris, readers still inferred an attitude from them."}
          </p>
          <button
            type="button"
            className="mt-2 text-accent underline underline-offset-2"
            onClick={() => {
              setStep(0);
              setRatings([0, 0, 0, 0]);
              setCurrent(0);
            }}
          >
            Start again
          </button>
        </div>
      )}
    </Frame>
  );
}

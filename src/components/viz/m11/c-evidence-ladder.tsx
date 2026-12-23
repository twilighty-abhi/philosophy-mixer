"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

const RUNGS: { id: string; name: string; example: string; rules: string; misses: string }[] = [
  {
    id: "single",
    name: "One group, measured before and after",
    example: "Stoic Week reports (Modern Stoicism). Self-selected volunteers, no control group, self-published.",
    rules: "Shows that scores changed.",
    misses: "Whether they would have changed anyway: people often sign up when they feel low and then drift back up (regression to the mean), expect to improve, or drop out if it is not helping.",
  },
  {
    id: "survey",
    name: "Survey at one point in time",
    example: "Karl and colleagues (2022): a pre-registered survey in three countries.",
    rules: "Shows that two things go together in the population sampled.",
    misses: "Which causes which, or whether something else causes both. Also, whether the scale measures ancient Stoicism or a popular misreading of it.",
  },
  {
    id: "waitlist",
    name: "Randomised trial against a waiting list",
    example: "CBT has many controlled trials. No controlled trial of Stoic training was found in the research for these lessons.",
    rules: "Time passing, regression to the mean, and differences between the kinds of people in each group.",
    misses: "Expectation and attention: the treated group knows it is being treated.",
  },
  {
    id: "active",
    name: "Randomised trial against another active treatment",
    example: "Hofmann and colleagues (2012) found 11 reviews comparing CBT's response rates with a comparison condition: CBT did better in 7 and worse in 1. Comparison conditions vary from trial to trial.",
    rules: "Much of the expectation and attention effect, because both groups get something.",
    misses: "Still depends on blinding, which is hard in therapy, and on which trials get published.",
  },
  {
    id: "review",
    name: "Pooling many trials (meta-analyses, and reviews of them)",
    example: "Hofmann and colleagues (2012): 269 meta-analyses identified, 106 reviewed.",
    rules: "The luck of any single trial.",
    misses: "The weaknesses the trials share, such as poor blinding and publication bias. A pile of weak studies is still weak.",
  },
];

const W = 560;
const H = 250;

export function EvidenceLadder() {
  const [sel, setSel] = useState("single");
  const r = RUNGS.find((x) => x.id === sel)!;
  const idx = RUNGS.findIndex((x) => x.id === sel);
  const y = (i: number) => H - 30 - i * 46;

  return (
    <Frame
      title="The evidence ladder: where Stoicism and CBT stand"
      caption="Higher rungs rule out more alternative explanations. A filled dot marks the kinds of evidence discussed in this lesson. Stoic training has evidence only on the bottom two rungs; CBT has hundreds of controlled trials, pooled in many meta-analyses, though the comparison conditions vary. Click a rung or use the buttons."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Evidence ladder with five rungs. Selected rung ${idx + 1}: ${r.name}.`}>
        <line x1={30} x2={30} y1={10} y2={H - 10} stroke={C.soft} strokeWidth={3} />
        <line x1={90} x2={90} y1={10} y2={H - 10} stroke={C.soft} strokeWidth={3} />
        {RUNGS.map((g, i) => {
          const on = g.id === sel;
          const stoic = i <= 1;
          return (
            <g key={g.id} onClick={() => setSel(g.id)} style={{ cursor: "pointer" }}>
              <line x1={30} x2={90} y1={y(i)} y2={y(i)} stroke={on ? "currentColor" : C.soft} strokeWidth={on ? 5 : 3} />
              <text x={104} y={y(i) + 4} fontSize="13" fontWeight={on ? 700 : 400} fill="currentColor">
                {g.name}
              </text>
              <circle cx={W - 60} cy={y(i)} r={7} fill={stoic ? C.a : "none"} stroke={C.a} />
              <circle cx={W - 30} cy={y(i)} r={7} fill={i >= 2 ? C.b : "none"} stroke={C.b} />
            </g>
          );
        })}
        <text x={W - 60} y={14} textAnchor="middle" fontSize="11" fill={C.a}>
          Stoic
        </text>
        <text x={W - 30} y={14} textAnchor="middle" fontSize="11" fill={C.b}>
          CBT
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-2 text-sm">
        {RUNGS.map((g, i) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={g.id === sel}
            onClick={() => setSel(g.id)}
            className={`rounded-full border px-3 py-1 ${g.id === sel ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            Rung {i + 1}
          </button>
        ))}
      </div>
      <dl className="mt-3 space-y-1 text-sm" aria-live="polite">
        <div>
          <dt className="inline font-semibold">In this lesson: </dt>
          <dd className="inline">{r.example}</dd>
        </div>
        <div>
          <dt className="inline font-semibold" style={{ color: C.good }}>
            Can rule out:{" "}
          </dt>
          <dd className="inline">{r.rules}</dd>
        </div>
        <div>
          <dt className="inline font-semibold" style={{ color: C.bad }}>
            Cannot rule out:{" "}
          </dt>
          <dd className="inline">{r.misses}</dd>
        </div>
      </dl>
    </Frame>
  );
}

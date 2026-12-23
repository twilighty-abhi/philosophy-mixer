"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Fictional scenarios sorted into the four clusters of resistance strategies in
// Fransen, Smit and Verlegh (2015): avoidance, contesting, biased processing, empowerment.
type Cluster = "avoidance" | "contesting" | "biased" | "empowerment";

const CLUSTERS: { key: Cluster; label: string; colour: string }[] = [
  { key: "avoidance", label: "Avoidance", colour: C.a },
  { key: "contesting", label: "Contesting", colour: C.b },
  { key: "biased", label: "Biased processing", colour: C.bad },
  { key: "empowerment", label: "Empowerment", colour: C.good },
];

const SCENARIOS: { text: string; answer: Cluster; why: string; tradeoff: string }[] = [
  {
    text: "When the advert break starts, Priya mutes the television and looks at her phone until the programme returns.",
    answer: "avoidance",
    why: "She turns away from the message so it never gets a hearing.",
    tradeoff: "Cheap and effective against unwanted ads, but the same habit also screens out messages that might be useful.",
  },
  {
    text: "A salesperson heads towards Tom in a shop. He walks out before they reach him.",
    answer: "avoidance",
    why: "Physically leaving the situation is avoidance.",
    tradeoff: "It protects him from pressure, at the cost of any genuinely helpful information the salesperson had.",
  },
  {
    text: "Reading a diet advert, Lena thinks through the reasons its claim about rapid weight loss could be wrong.",
    answer: "contesting",
    why: "Generating counterarguments to the message is contesting.",
    tradeoff: "A strong defence against weak arguments. It works best when the counterarguments are good ones, not just reflexive.",
  },
  {
    text: "\"Of course they say it's safe. They sell it.\" Omar dismisses a report because of who funded it.",
    answer: "contesting",
    why: "Attacking the source rather than the content is a form of contesting.",
    tradeoff: "Reasonable caution about motives, but a source with an interest can still be right, so the content deserves a look too.",
  },
  {
    text: "Given a health leaflet, Jon reads closely only the parts that fit what he already believed and skims the rest.",
    answer: "biased",
    why: "Selective attention to agreeable parts is biased processing.",
    tradeoff: "It protects existing beliefs, including wrong ones. This is the strategy most likely to block accurate information.",
  },
  {
    text: "Faced with a strong argument against her view, Maya reinterprets it until it seems to support what she already thought.",
    answer: "biased",
    why: "Bending the message to defend the existing view is biased processing.",
    tradeoff: "It feels like engagement, but the conclusion was fixed before the argument arrived.",
  },
  {
    text: "Before a charity's phone call, Sam reminds himself that he has thought this through and is confident in how he gives.",
    answer: "empowerment",
    why: "Drawing on attitude certainty is an empowerment strategy.",
    tradeoff: "Confidence keeps him steady under pressure, but too much certainty can make any argument, good or bad, bounce off.",
  },
  {
    text: "When a friend pushes a new app, Rosa says to herself: \"I'm someone who makes up my own mind about these things.\"",
    answer: "empowerment",
    why: "Asserting the self is an empowerment strategy.",
    tradeoff: "It guards her autonomy. It does not by itself tell her whether the app is any good.",
  },
];

const W = 640;
const H = 150;

export function ResistanceStrategySorter() {
  const [picks, setPicks] = useState<(Cluster | null)[]>(() => SCENARIOS.map(() => null));
  const [i, setI] = useState(0);
  const s = SCENARIOS[i];
  const pick = picks[i];
  const answered = picks.filter((p) => p !== null).length;
  const correct = picks.filter((p, k) => p === SCENARIOS[k].answer).length;

  const perCluster = CLUSTERS.map((c) => ({
    ...c,
    total: SCENARIOS.filter((x) => x.answer === c.key).length,
    right: SCENARIOS.filter((x, k) => x.answer === c.key && picks[k] === c.key).length,
  }));
  const bw = (W - 40) / CLUSTERS.length;

  function choose(c: Cluster) {
    if (pick !== null) return;
    setPicks((p) => p.map((v, k) => (k === i ? c : v)));
  }

  return (
    <Frame
      title="Sort the resistance strategy"
      caption="The four clusters come from the review by Fransen, Smit and Verlegh (2015). The scenarios are invented, and the trade-off notes are teaching comments, not findings from that paper."
    >
      <p className="text-sm text-muted">
        Scenario {i + 1} of {SCENARIOS.length}. Which kind of resistance is this?
      </p>
      <div className="mt-2 rounded-lg border border-line p-4">
        <p>{s.text}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {CLUSTERS.map((c) => (
            <Pill key={c.key} active={pick === c.key} onClick={() => choose(c.key)}>
              {c.label}
            </Pill>
          ))}
        </div>
        {pick !== null && (
          <div className="mt-3 space-y-1 text-sm">
            <p>
              <strong style={{ color: pick === s.answer ? C.good : C.bad }}>{pick === s.answer ? "Right." : "Not quite."}</strong>{" "}
              This is <strong>{CLUSTERS.find((c) => c.key === s.answer)?.label.toLowerCase()}</strong>. {s.why}
            </p>
            <p className="text-muted">Trade-off: {s.tradeoff}</p>
          </div>
        )}
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-sm">
        <button type="button" className="text-accent underline underline-offset-2 disabled:opacity-40" disabled={i === 0} onClick={() => setI(i - 1)}>
          Previous
        </button>
        <button
          type="button"
          className="text-accent underline underline-offset-2 disabled:opacity-40"
          disabled={i === SCENARIOS.length - 1}
          onClick={() => setI(i + 1)}
        >
          Next
        </button>
        <button
          type="button"
          className="text-accent underline underline-offset-2"
          onClick={() => {
            setPicks(SCENARIOS.map(() => null));
            setI(0);
          }}
        >
          Start again
        </button>
        <span className="text-muted">
          {correct} right out of {answered} answered
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Your sorting so far: ${perCluster.map((c) => `${c.label} ${c.right} of ${c.total} right`).join(", ")}.`}
      >
        {perCluster.map((c, k) => {
          const x = 20 + k * bw;
          return (
            <g key={c.key}>
              {Array.from({ length: c.total }, (_, j) => (
                <rect key={j} x={x + 10 + j * ((bw - 20) / c.total)} y={30} width={(bw - 20) / c.total - 6} height={60} rx="4" fill={j < c.right ? c.colour : C.grid} />
              ))}
              <text x={x + bw / 2} y={18} textAnchor="middle" fontSize="12" fill="currentColor">
                {c.label}
              </text>
              <text x={x + bw / 2} y={115} textAnchor="middle" fontSize="12" fill={C.soft}>
                {c.right} of {c.total} sorted right
              </text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}

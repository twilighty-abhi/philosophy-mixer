"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Outcome = { text: string; against: boolean; why: string };
type Claim = { label: string; claim: string; outcomes: Outcome[] };
type Pair = { topic: string; vague: Claim; precise: Claim };

// Teaching examples written for this course. The vague claims imitate the pattern Popper criticised:
// every outcome can be explained after the fact. The precise claims are made-up testable hypotheses.
const PAIRS: Pair[] = [
  {
    topic: "Feelings about a father",
    vague: {
      label: "Vague claim",
      claim: "A man's feelings about his father reveal an unresolved Oedipal conflict.",
      outcomes: [
        { text: "He says he hates his father.", against: false, why: "Read as the conflict showing openly." },
        { text: "He says he loves his father.", against: false, why: "Read as \"reaction formation\": the love is said to hide the real, hostile feeling." },
        { text: "He says he feels nothing about his father.", against: false, why: "Read as repression: the feeling has been pushed out of awareness." },
        { text: "He says he both loves and resents his father.", against: false, why: "Read as the conflict itself." },
      ],
    },
    precise: {
      label: "Precise claim",
      claim: "Men who rate their father as harsh on a questionnaire at age 20 will, on average, rate their bosses as harsher at age 30 than other men do.",
      outcomes: [
        { text: "The harsh-father group rates bosses as harsher.", against: false, why: "This is what the claim predicts." },
        { text: "The two groups rate bosses the same.", against: true, why: "The claim predicted a difference. No difference counts against it." },
        { text: "The harsh-father group rates bosses as kinder.", against: true, why: "The opposite of the prediction." },
        { text: "Some individual men in each group break the pattern.", against: false, why: "The claim is about averages, so a few exceptions do not refute it." },
      ],
    },
  },
  {
    topic: "Dreams",
    vague: {
      label: "Vague claim",
      claim: "Every dream fulfils a hidden wish, though the wish may be disguised, even as its opposite.",
      outcomes: [
        { text: "You dream of winning a prize.", against: false, why: "An open wish." },
        { text: "You dream of failing an exam.", against: false, why: "A disguised wish, or a wish turned into its opposite." },
        { text: "You dream of a plain, boring corridor.", against: false, why: "The wish is hidden behind a dull symbol." },
        { text: "You remember no dream at all.", against: false, why: "The wish was too threatening to be remembered." },
      ],
    },
    precise: {
      label: "Precise claim",
      claim: "People who go to bed thirsty will report dreams about drinking more often than people who drank water first.",
      outcomes: [
        { text: "The thirsty group reports more drinking dreams.", against: false, why: "This is the prediction." },
        { text: "Both groups report drinking dreams equally often.", against: true, why: "The claim predicted a difference." },
        { text: "The water group reports more drinking dreams.", against: true, why: "The opposite of the prediction." },
        { text: "Both groups report many dreams about other things too.", against: false, why: "The claim says nothing about other dreams." },
      ],
    },
  },
];

export function FalsifiabilityGame() {
  const [pi, setPi] = useState(0);
  const [which, setWhich] = useState<"vague" | "precise">("vague");
  const [marks, setMarks] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const pair = PAIRS[pi];
  const claim = pair[which];
  const key = (k: string, i: number) => `${pi}-${k}-${i}`;
  const rKey = `${pi}-${which}`;
  const isRevealed = !!revealed[rKey];
  const answered = claim.outcomes.every((_, i) => marks[key(which, i)] !== undefined);
  const forbidden = (c: Claim) => c.outcomes.filter((o) => o.against).length;
  const W = 300;
  const barW = (n: number) => (n / 4) * (W - 110);

  return (
    <Frame
      title="Try it: which claim could be shown wrong?"
      caption="Teaching examples made up for this course, not quotations. For each possible result, decide whether it would count as evidence against the claim. A claim that no result could count against is not wrong, but it is not telling you much either."
    >
      <div className="flex flex-wrap gap-2">
        {PAIRS.map((p, i) => (
          <Pill key={p.topic} active={pi === i} onClick={() => { setPi(i); setWhich("vague"); }}>
            {p.topic}
          </Pill>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose a claim">
        {(["vague", "precise"] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={which === k}
            onClick={() => setWhich(k)}
            className={`rounded-lg border px-3 py-1 text-sm ${which === k ? "border-foreground font-semibold" : "border-line"}`}
          >
            {pair[k].label}
          </button>
        ))}
      </div>
      <p className="mt-3 rounded-lg border border-line p-3 font-medium">&ldquo;{claim.claim}&rdquo;</p>
      <ul className="mt-3 space-y-2">
        {claim.outcomes.map((o, i) => {
          const m = marks[key(which, i)];
          const right = m === o.against;
          return (
            <li key={i} className="rounded-lg border border-line p-3 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex-1">{o.text}</span>
                {[true, false].map((v) => (
                  <button
                    key={String(v)}
                    type="button"
                    aria-pressed={m === v}
                    disabled={isRevealed}
                    onClick={() => setMarks((s) => ({ ...s, [key(which, i)]: v }))}
                    className={`rounded-full border px-3 py-1 text-xs ${m === v ? "border-foreground bg-foreground text-background" : "border-line"}`}
                  >
                    {v ? "Counts against" : "Fits the claim"}
                  </button>
                ))}
              </div>
              {isRevealed && (
                <p className="mt-2" style={{ color: right ? C.good : C.bad }}>
                  {right ? "Right. " : "Not quite. "}
                  {o.against ? "This would count against the claim. " : "The claim can absorb this. "}
                  <span className="text-muted">{o.why}</span>
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!answered || isRevealed}
          onClick={() => setRevealed((r) => ({ ...r, [rKey]: true }))}
          className="rounded-lg border border-foreground px-4 py-2 text-sm disabled:opacity-40"
        >
          Check my answers
        </button>
        {!answered && <span className="text-sm text-muted">Mark all four results first.</span>}
      </div>
      {revealed[`${pi}-vague`] && revealed[`${pi}-precise`] && (
        <svg
          viewBox={`0 0 ${W} 80`}
          className="mt-4 w-full max-w-md"
          role="img"
          aria-label={`Results that would count against each claim: vague claim ${forbidden(pair.vague)} of 4, precise claim ${forbidden(pair.precise)} of 4.`}
        >
          {(["vague", "precise"] as const).map((k, i) => (
            <g key={k} transform={`translate(0 ${10 + i * 34})`}>
              <text x={0} y={16} fontSize="12" fill="currentColor">
                {pair[k].label}
              </text>
              <rect x={100} y={4} width={W - 110} height={16} fill={C.grid} rx="3" />
              <rect x={100} y={4} width={barW(forbidden(pair[k]))} height={16} fill={k === "vague" ? C.b : C.a} rx="3" />
              <text x={W - 6} y={16} textAnchor="end" fontSize="11" fill="currentColor">
                forbids {forbidden(pair[k])} of 4
              </text>
            </g>
          ))}
        </svg>
      )}
      {!(revealed[`${pi}-vague`] && revealed[`${pi}-precise`]) && (
        <p className="mt-3 text-sm text-muted">Check both claims in this pair to compare how many results each one forbids.</p>
      )}
    </Frame>
  );
}

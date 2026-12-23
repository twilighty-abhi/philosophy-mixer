"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// A practice exercise with invented scenarios, not data.
const TYPES = ["Internal", "External", "Construct", "Statistical conclusion"] as const;
type T = (typeof TYPES)[number];

const ITEMS: { s: string; a: T; why: string }[] = [
  { s: "In a trial of a new drug, patients choose whether to take it. The ones who choose it turn out to be healthier to begin with.", a: "Internal", why: "The groups differed before treatment, so you cannot tell whether the drug or the starting health caused the result. That is a threat to the causal claim: internal validity." },
  { s: "A memory technique works well for 40 undergraduates in a quiet laboratory. A company wants to use it to train older employees at their desks.", a: "External", why: "The question is whether the result carries over to other people and settings. That is external validity." },
  { s: "A study of 'stress' asks people to count backwards from 100 in sevens, but never checks whether anyone actually felt stressed.", a: "Construct", why: "It is unclear that the manipulation produced the concept it claims to. That is construct validity." },
  { s: "Researchers measure 20 different outcomes in 12 people and report the one that came out significant.", a: "Statistical conclusion", why: "With so many tests on so few people, one 'significant' result is likely by chance. The statistics do not support the conclusion." },
  { s: "Teachers who believe in a new reading method volunteer to teach the classes that use it. They are also the more experienced teachers.", a: "Internal", why: "Teacher experience and enthusiasm vary with the method, so they are confounds. The causal claim is in doubt." },
  { s: "A study finds 'no difference' between two therapies, but had only 10 people in each group.", a: "Statistical conclusion", why: "A study that small has little chance of detecting a real but modest difference, so 'no difference' is weak evidence." },
  { s: "A study of 'helping' counts how many people pick up dropped pens in a university corridor, and concludes something about kindness in general.", a: "Construct", why: "Picking up a pen is a narrow stand-in for kindness. Whether the measure represents the concept is a construct validity question." },
  { s: "An effect found in one wealthy private school is announced as true of 'children'.", a: "External", why: "One unusual setting may not represent children elsewhere. Generalising is an external validity question." },
];

export function ValiditySpotter() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<T | null>(null);
  const [score, setScore] = useState({ right: 0, done: 0 });
  const item = ITEMS[i];

  function choose(t: T) {
    if (pick) return;
    setPick(t);
    setScore((s) => ({ right: s.right + (t === item.a ? 1 : 0), done: s.done + 1 }));
  }

  return (
    <Frame
      title="Practice: which kind of validity is under threat?"
      caption="Invented scenarios for practice, not real studies. Many real problems threaten more than one kind of validity; each scenario here has one main answer."
    >
      <p className="text-sm text-muted">
        Scenario {i + 1} of {ITEMS.length} · score {score.right} of {score.done}
      </p>
      <p className="mt-2">{item.s}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {TYPES.map((t) => {
          const shown = pick !== null;
          const right = t === item.a;
          return (
            <button
              key={t}
              type="button"
              onClick={() => choose(t)}
              aria-pressed={pick === t}
              disabled={shown}
              className="rounded-full border px-3 py-1 text-sm disabled:cursor-default"
              style={{
                borderColor: shown && right ? C.good : shown && pick === t ? C.bad : undefined,
                color: shown && right ? C.good : shown && pick === t ? C.bad : undefined,
              }}
            >
              {t}
            </button>
          );
        })}
      </div>
      {pick && (
        <div className="mt-3 text-sm" aria-live="polite">
          <p>
            <strong style={{ color: pick === item.a ? C.good : C.bad }}>{pick === item.a ? "Right." : `The main threat is ${item.a.toLowerCase()} validity.`}</strong>{" "}
            {item.why}
          </p>
          <button
            type="button"
            className="mt-2 text-accent underline underline-offset-2"
            onClick={() => {
              setI((v) => (v + 1) % ITEMS.length);
              setPick(null);
              if (i === ITEMS.length - 1) setScore({ right: 0, done: 0 });
            }}
          >
            {i === ITEMS.length - 1 ? "Start again" : "Next scenario"}
          </button>
        </div>
      )}
    </Frame>
  );
}

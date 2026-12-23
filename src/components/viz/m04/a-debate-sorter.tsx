"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// The learner decides who holds each position in the 1990s debate: Kahneman and Tversky,
// Gigerenzer, or both. Positions are taken from the 1991 and 1996 papers as summarised in the lesson.

type Side = "kt" | "gg" | "both";

const LABEL: Record<Side, string> = { kt: "Kahneman and Tversky", gg: "Gigerenzer", both: "Both" };

const ITEMS: { text: string; side: Side; why: string }[] = [
  {
    text: "People often rely on rules of thumb when they judge under uncertainty.",
    side: "both",
    why: "Neither side denies that heuristics are used. They disagree about how to describe and judge them.",
  },
  {
    text: "How a problem is presented changes the answers people give.",
    side: "both",
    why: "Both accept format effects. They differ on how much they matter and what explains them.",
  },
  {
    text: "Probability theory is often applied to these tasks without asking whether it is the right standard.",
    side: "gg",
    why: "This is Gigerenzer's \"narrow norms\" critique.",
  },
  {
    text: "Labels such as \"representativeness\" can explain almost any result after the fact.",
    side: "gg",
    why: "This is Gigerenzer's \"vague heuristics\" critique.",
  },
  {
    text: "The heuristics were process hypotheses, and they were tested.",
    side: "kt",
    why: "This was part of Kahneman and Tversky's 1996 reply to the vagueness charge.",
  },
  {
    text: "Judgments of frequency, not only single-event probabilities, also show large systematic biases.",
    side: "kt",
    why: "This is a central claim of the 1996 reply, \"On the reality of cognitive illusions\".",
  },
  {
    text: "Giving information as frequencies can make many cognitive illusions shrink or disappear.",
    side: "gg",
    why: "Gigerenzer's 1991 paper was titled \"How to make cognitive illusions disappear\".",
  },
  {
    text: "Intuitive judgment is often good, but it is fallible.",
    side: "both",
    why: "The popular picture of one rational camp and one irrational camp is wrong. Both say this; they differ in emphasis and theory.",
  },
];

export function DebateSorter() {
  const [picks, setPicks] = useState<(Side | null)[]>(ITEMS.map(() => null));
  const done = picks.filter((p) => p !== null).length;
  const right = picks.filter((p, i) => p === ITEMS[i].side).length;

  return (
    <Frame
      title="Who said it? Sorting the debate"
      caption="Positions as summarised from Gigerenzer (1991, 1996) and Kahneman and Tversky (1996). Notice how many land in the middle column."
    >
      <ol className="space-y-3 text-sm">
        {ITEMS.map((item, i) => {
          const pick = picks[i];
          return (
            <li key={i} className="rounded-lg border border-line p-3">
              <p>{item.text}</p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Who holds this position: ${item.text}`}>
                {(Object.keys(LABEL) as Side[]).map((s) => {
                  const chosen = pick === s;
                  const correct = pick !== null && s === item.side;
                  return (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={chosen}
                      disabled={pick !== null}
                      onClick={() => setPicks((p) => p.map((v, j) => (j === i ? s : v)))}
                      className="rounded-full border px-3 py-1 disabled:cursor-default"
                      style={{
                        borderColor: correct ? C.good : chosen ? C.bad : undefined,
                        color: correct ? C.good : chosen ? C.bad : undefined,
                        fontWeight: correct || chosen ? 600 : undefined,
                      }}
                    >
                      {LABEL[s]}
                    </button>
                  );
                })}
              </div>
              {pick !== null && (
                <p className="mt-2 text-muted" aria-live="polite">
                  {pick === item.side ? "Right. " : `Not quite: ${LABEL[item.side]}. `}
                  {item.why}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex items-center justify-between text-sm">
        <p>
          {done} of {ITEMS.length} sorted, {right} right
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setPicks(ITEMS.map(() => null))}>
          Start again
        </button>
      </div>
    </Frame>
  );
}

"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Recognition practice with the 1930s Institute for Propaganda Analysis labels.
// All examples are invented and concern fictional people, products and places.
const LABELS = [
  { id: "name", name: "Name-calling", gist: "attaches a bad label to a person or idea so you reject it without looking at the evidence" },
  { id: "glitter", name: "Glittering generality", gist: "wraps a cause in vague, warm words that nobody would argue against" },
  { id: "testimonial", name: "Testimonial", gist: "borrows the standing of a famous or admired person who endorses the cause" },
  { id: "folks", name: "Plain folks", gist: "the speaker presents themselves as an ordinary person just like you" },
  { id: "cards", name: "Card stacking", gist: "presents only the facts that favour one side and leaves the rest out" },
  { id: "wagon", name: "Bandwagon", gist: "suggests that everyone is already doing it, so you should too" },
] as const;

type LabelId = (typeof LABELS)[number]["id"];

const ITEMS: { text: string; answer: LabelId; cue: string }[] = [
  {
    text: "A leaflet for the Harbourside town council: \"Councillor Penrose and her reckless spendthrifts want your money. Don't let the wreckers win.\"",
    answer: "name",
    cue: "\"Reckless spendthrifts\" and \"wreckers\" are labels. The leaflet never says what was spent or why.",
  },
  {
    text: "A poster for the Northvale Renewal Party: \"For freedom. For family. For a future worthy of us all.\"",
    answer: "glitter",
    cue: "Freedom, family and the future are words almost everyone likes. Nothing is said about a single policy.",
  },
  {
    text: "An advert: \"Olympic rower Dana Kell drinks Brightwell tonic every morning. Shouldn't you?\"",
    answer: "testimonial",
    cue: "A rower's fame says nothing about whether the tonic works. Her standing is being transferred to the product.",
  },
  {
    text: "A candidate's video, filmed in a kitchen: \"I'm not a politician. I'm a dad who fixes his own boiler and worries about the bills, same as you.\"",
    answer: "folks",
    cue: "The message is about who the speaker is like, not about what they would do in office.",
  },
  {
    text: "A company report: \"Our Lakeside factory created 200 jobs and won a design award.\" (It does not mention the river pollution fines it paid the same year.)",
    answer: "cards",
    cue: "Every sentence may be true. The distortion is in what was left out, which is why card stacking is hard to spot.",
  },
  {
    text: "A social media campaign: \"Over a million people have already switched to Corvex. Join the movement before you're left behind.\"",
    answer: "wagon",
    cue: "How many people switched is not a reason the product is good. The pressure comes from not wanting to be left out.",
  },
];

export function PropagandaTechniqueSpotter() {
  const [picks, setPicks] = useState<(LabelId | null)[]>(ITEMS.map(() => null));
  const answered = picks.filter((p) => p !== null).length;
  const right = picks.filter((p, k) => p === ITEMS[k].answer).length;

  return (
    <Frame
      title="Try it: spot the device"
      caption="Practice with invented examples. The labels come from a 1930s teaching list by the Institute for Propaganda Analysis. They are useful for recognition, but they are not a tested scientific taxonomy, and real messages often mix several."
    >
      <details className="mb-4 text-sm">
        <summary className="cursor-pointer text-muted">Show the six labels</summary>
        <ul className="mt-2 space-y-1">
          {LABELS.map((l) => (
            <li key={l.id}>
              <strong>{l.name}</strong>: {l.gist}.
            </li>
          ))}
        </ul>
      </details>
      <ol className="space-y-5">
        {ITEMS.map((it, k) => {
          const pick = picks[k];
          const ok = pick === it.answer;
          return (
            <li key={k} className="rounded-lg border border-line p-3">
              <p className="text-sm">{it.text}</p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Choose a device for example ${k + 1}`}>
                {LABELS.map((l) => (
                  <Pill
                    key={l.id}
                    active={pick === l.id}
                    onClick={() => setPicks((p) => p.map((v, j) => (j === k ? l.id : v)))}
                  >
                    {l.name}
                  </Pill>
                ))}
              </div>
              {pick && (
                <p className="mt-2 text-sm" aria-live="polite">
                  <strong style={{ color: ok ? C.good : C.bad }}>{ok ? "Yes." : `Not quite: this is ${LABELS.find((l) => l.id === it.answer)?.name.toLowerCase()}.`}</strong>{" "}
                  {it.cue}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex items-center justify-between text-sm">
        <p>
          Score: <strong className="tabular-nums">{right}</strong> of {answered} answered ({ITEMS.length} in all)
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setPicks(ITEMS.map(() => null))}>
          Clear
        </button>
      </div>
    </Frame>
  );
}

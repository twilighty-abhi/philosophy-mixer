"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Fictional exchanges for practice in telling a sustained pattern apart from ordinary disagreement,
// ordinary memory differences and a one-off denial. Criteria follow the research brief's description.
const LABELS = [
  { id: "disagree", name: "Honest disagreement" },
  { id: "memory", name: "Memory difference" },
  { id: "single", name: "Single denial or lie" },
  { id: "pattern", name: "Sustained pattern" },
] as const;
type L = (typeof LABELS)[number]["id"];

const CASES: { text: string; answer: L; why: string }[] = [
  {
    text: "Priya and Tom argue about whether a film was any good. Tom says Priya is wrong about the ending's meaning. They are still arguing over dinner.",
    answer: "disagree",
    why: "Two views of the same thing. Nobody is attacking the other person's ability to perceive or remember.",
  },
  {
    text: "Jo is sure the meeting was on Tuesday. Ben is sure it was Wednesday. They check the calendar: it was Wednesday. Jo shrugs and laughs about it.",
    answer: "memory",
    why: "Human memory is fallible, and shared events are often remembered differently. Being wrong once, and checking, is normal.",
  },
  {
    text: "Kim asks Lee whether he ate the last of the cake. Lee says no, though he did. It never comes up again.",
    answer: "single",
    why: "A lie, but a one-off defensive one. It is not part of a sustained effort to make Kim doubt her own mind.",
  },
  {
    text: "Over months, whenever Dana mentions something Max said, Max insists it never happened and that Dana \"always imagines things\". He tells her friends she is \"not coping\" and discourages her from seeing them. Dana has started to wonder whether she can trust her own memory at all.",
    answer: "pattern",
    why: "Repeated denial of what happened, attacks on Dana's sanity, isolation from people who could confirm her memory, and growing self-doubt. These are the features researchers look for together.",
  },
  {
    text: "Sam tells Ali, \"You never told me about the dentist appointment.\" Ali is certain she did. It happens once, and Sam later finds her text and apologises.",
    answer: "memory",
    why: "A frustrating moment, but a single mismatch that is checked and resolved, with no attack on Ali's sanity.",
  },
];

export function GaslightingSorter() {
  const [picks, setPicks] = useState<(L | null)[]>(CASES.map(() => null));
  const done = picks.filter((p) => p !== null).length;
  const right = picks.filter((p, k) => p === CASES[k].answer).length;

  return (
    <Frame
      title="Try it: disagreement, memory, a lie, or a pattern?"
      caption="Invented exchanges for practice, not data. In real life the line is harder to draw, and the word gaslighting is sometimes used as a weapon in ordinary arguments, which is one reason careful definition matters."
    >
      <ol className="space-y-4">
        {CASES.map((c, k) => {
          const p = picks[k];
          return (
            <li key={k} className="rounded-lg border border-line p-3">
              <p className="text-sm">{c.text}</p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Label exchange ${k + 1}`}>
                {LABELS.map((l) => (
                  <Pill key={l.id} active={p === l.id} onClick={() => setPicks((ps) => ps.map((v, j) => (j === k ? l.id : v)))}>
                    {l.name}
                  </Pill>
                ))}
              </div>
              {p && (
                <p className="mt-2 text-sm" aria-live="polite">
                  <strong style={{ color: p === c.answer ? C.good : C.bad }}>
                    {p === c.answer ? "Yes." : `Researchers would more likely call this: ${LABELS.find((l) => l.id === c.answer)?.name.toLowerCase()}.`}
                  </strong>{" "}
                  {c.why}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex items-center justify-between text-sm">
        <p>
          <strong className="tabular-nums">{right}</strong> of {done} answered match ({CASES.length} in all)
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setPicks(CASES.map(() => null))}>
          Clear
        </button>
      </div>
    </Frame>
  );
}

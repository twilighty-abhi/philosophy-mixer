"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Kind = "thing" | "pure" | "situation";

const KINDS: { id: Kind; label: string }[] = [
  { id: "thing", label: "Bad faith: I am just a thing" },
  { id: "pure", label: "Bad faith: my past and situation don't count" },
  { id: "situation", label: "Not bad faith: an honest constraint" },
];

const LINES: { id: string; text: string; kind: Kind; why: string; owned: string }[] = [
  {
    id: "shy",
    text: "\"I'm just a shy person. I can't help it, so I never speak up in meetings.\"",
    kind: "thing",
    why: "Treating a habit as a fixed nature, like a stone's weight, so that no choice seems to be involved.",
    owned: "\"I find speaking up hard, and so far I have chosen not to. I could try once this week.\"",
  },
  {
    id: "nochoice",
    text: "\"I had no choice. My manager told me to sign it.\"",
    kind: "thing",
    why: "Sartre would say you did choose: to obey rather than refuse and take the consequences. Calling it 'no choice' hides that.",
    owned: "\"I chose to sign because refusing would have cost me. I own that trade-off.\"",
  },
  {
    id: "everyone",
    text: "\"Everyone pads their expenses. That's just how it works here.\"",
    kind: "thing",
    why: "Hiding inside what 'one' does, as if the crowd were choosing for you.",
    owned: "\"Others do it, and I am choosing whether to join them.\"",
  },
  {
    id: "fresh",
    text: "\"That was the old me. My past has nothing to do with who I am now.\"",
    kind: "pure",
    why: "The opposite form: pretending to be pure freedom, with no past or circumstances that you have to answer for.",
    owned: "\"I did that. I am choosing to act differently now, and the past is still mine.\"",
  },
  {
    id: "anything",
    text: "\"I could walk out of this life tomorrow, so none of my commitments really bind me.\"",
    kind: "pure",
    why: "Freedom is real, but you also have a body, a history and promises made. Ignoring all of that is a way of escaping responsibility too.",
    owned: "\"I could leave, and I am choosing whether to keep the commitments I made.\"",
  },
  {
    id: "rent",
    text: "\"I can't quit this job right now: I'm the only income for my children and there are no other jobs in town.\"",
    kind: "situation",
    why: "This names real limits honestly. Beauvoir's point is that situations, including poverty and oppression, really do restrict freedom. Admitting that is not self-deception.",
    owned: "Already honest. The choice that remains is how to act within the limits, and perhaps how to change them.",
  },
];

export function BadFaithDetector() {
  const [answers, setAnswers] = useState<Record<string, Kind>>({});
  const done = Object.keys(answers).length;
  const right = LINES.filter((l) => answers[l.id] === l.kind).length;

  return (
    <Frame
      title="Spot the bad faith"
      caption="Invented examples sorted using Sartre's two forms of bad faith and Beauvoir's idea of situation. Real cases are often mixed, and only the person speaking can know whether they are hiding something from themselves."
    >
      <ol className="space-y-3">
        {LINES.map((l, n) => {
          const a = answers[l.id];
          return (
            <li key={l.id} className="rounded-lg border border-line p-3 text-sm">
              <p>
                <span className="text-muted">{n + 1}.</span> {l.text}
              </p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Classify line ${n + 1}`}>
                {KINDS.map((k) => (
                  <Pill key={k.id} active={a === k.id} onClick={() => setAnswers({ ...answers, [l.id]: k.id })}>
                    {k.label}
                  </Pill>
                ))}
              </div>
              {a && (
                <div className="mt-2 space-y-1" aria-live="polite">
                  <p>
                    <strong style={{ color: a === l.kind ? C.good : C.bad }}>
                      {a === l.kind ? "Yes." : `Better: ${KINDS.find((k) => k.id === l.kind)!.label.toLowerCase()}.`}
                    </strong>{" "}
                    {l.why}
                  </p>
                  <p className="text-muted">
                    <span className="font-semibold">Owned version:</span> {l.owned}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p>{done < LINES.length ? `${done} of ${LINES.length} sorted.` : `${right} of ${LINES.length} matched. The last one is the line Beauvoir drew: not every limit is an excuse.`}</p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setAnswers({})}>
          Start again
        </button>
      </div>
    </Frame>
  );
}

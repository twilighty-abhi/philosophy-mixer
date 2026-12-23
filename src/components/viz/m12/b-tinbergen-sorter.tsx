"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Sort explanations of one behaviour into Tinbergen's (1963) four questions.
// The explanations are invented examples for practice, not findings about any real person.

type Q = "mech" | "dev" | "func" | "evo";

const LABEL: Record<Q, string> = {
  mech: "Mechanism",
  dev: "Development",
  func: "Function",
  evo: "Evolution",
};

const HINT: Record<Q, string> = {
  mech: "What triggers it now?",
  dev: "How did it arise over her life?",
  func: "What does it achieve?",
  evo: "How did it arise in the species?",
};

const ITEMS: { text: string; q: Q; why: string }[] = [
  {
    text: "As she reads the invitation, her heart rate rises and she feels a wave of dread.",
    q: "mech",
    why: "A bodily and emotional trigger operating right now: a mechanism answer.",
  },
  {
    text: "She was teased at parties as a child and learned to keep away from them.",
    q: "dev",
    why: "A story about how the pattern arose across her own life: development.",
  },
  {
    text: "Staying home spares her an anxious evening and lets her recover after a long week.",
    q: "func",
    why: "This says what the behaviour achieves for her: function.",
  },
  {
    text: "Wariness of unfamiliar groups may once have helped our ancestors avoid danger.",
    q: "evo",
    why: "A claim about the history of the species: evolution. Notice the word \"may\": answers to this question are the hardest to test.",
  },
  {
    text: "Her friend cancelled at the last minute, and that tipped the decision tonight.",
    q: "mech",
    why: "An external trigger in the present situation is still a mechanism answer.",
  },
  {
    text: "Each party she skipped made the next one feel harder to face.",
    q: "dev",
    why: "A change that built up over time in her life: development.",
  },
  {
    text: "Saying no protects time for the few friendships she cares about most.",
    q: "func",
    why: "Another account of what the behaviour does for her: function.",
  },
];

export function TinbergenSorter() {
  const [picks, setPicks] = useState<(Q | null)[]>(ITEMS.map(() => null));
  const done = picks.filter((p) => p !== null).length;
  const right = picks.filter((p, i) => p === ITEMS[i].q).length;

  return (
    <Frame
      title="Sort it: four questions about one behaviour"
      caption="Invented explanations of one person avoiding a party, for practice. None cancels the others: a full account can answer all four questions at once."
    >
      <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
        {(Object.keys(LABEL) as Q[]).map((q) => (
          <div key={q} className="rounded-lg border border-line p-2">
            <p className="font-semibold">{LABEL[q]}</p>
            <p className="text-muted">{HINT[q]}</p>
          </div>
        ))}
      </div>
      <ol className="mt-3 space-y-3 text-sm">
        {ITEMS.map((item, i) => {
          const pick = picks[i];
          return (
            <li key={i} className="rounded-lg border border-line p-3">
              <p>{item.text}</p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Which question does this answer: ${item.text}`}>
                {(Object.keys(LABEL) as Q[]).map((q) => {
                  const chosen = pick === q;
                  const correct = pick !== null && q === item.q;
                  return (
                    <button
                      key={q}
                      type="button"
                      aria-pressed={chosen}
                      disabled={pick !== null}
                      onClick={() => setPicks((p) => p.map((v, j) => (j === i ? q : v)))}
                      className="rounded-full border px-3 py-1 disabled:cursor-default"
                      style={{
                        borderColor: correct ? C.good : chosen ? C.bad : undefined,
                        color: correct ? C.good : chosen ? C.bad : undefined,
                        fontWeight: correct || chosen ? 600 : undefined,
                      }}
                    >
                      {LABEL[q]}
                    </button>
                  );
                })}
              </div>
              {pick !== null && (
                <p className="mt-2 text-muted" aria-live="polite">
                  {pick === item.q ? "Right. " : `Not quite: ${LABEL[item.q]}. `}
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

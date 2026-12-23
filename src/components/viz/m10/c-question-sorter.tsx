"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Kind = "phil" | "emp" | "both";
type Item = { q: string; answer: Kind; why: string };

const LABEL: Record<Kind, string> = {
  phil: "Philosophical",
  emp: "Empirical",
  both: "Both",
};

const ITEMS: Item[] = [
  {
    q: "At about what age do most children pass the verbal false-belief task?",
    answer: "emp",
    why: "You answer this by testing children. It is a question about how an ability develops.",
  },
  {
    q: "Can I ever be justified in believing that anyone besides me has experiences?",
    answer: "phil",
    why: "No experiment settles this, because every experiment you run is observed from your own point of view. It is a question about justification.",
  },
  {
    q: "Do 15-month-old infants look longer when someone acts against what that person should believe?",
    answer: "emp",
    why: "This is a measurable question about looking time, and labs have tried to replicate it.",
  },
  {
    q: "Is the argument from analogy weakened because it rests on a single case?",
    answer: "phil",
    why: "This is about whether an argument is good, which is a question of reasoning, not data.",
  },
  {
    q: "Do we understand other people by using an inner theory, or by simulating them with our own mind?",
    answer: "both",
    why: "Theory-theory and simulation theory began as philosophical accounts, but they make claims about how a real ability works, which experiments can bear on.",
  },
  {
    q: "If a child passes every false-belief task, does that prove she has experiences, and is not only processing information?",
    answer: "phil",
    why: "Passing a task is behaviour. Whether behaviour proves experience is the problem of other minds again.",
  },
  {
    q: "Does the chimpanzee have a theory of mind?",
    answer: "emp",
    why: "This is the question Premack and Woodruff asked in 1978, and they tested it by studying a chimpanzee. Interpreting such tests is harder than it looks, as the next lesson shows.",
  },
];

export function OtherMindsQuestionSorter() {
  const [picks, setPicks] = useState<(Kind | null)[]>(ITEMS.map(() => null));
  const answered = picks.filter((p) => p !== null).length;
  const right = picks.filter((p, i) => p === ITEMS[i].answer).length;

  return (
    <Frame
      title="Sort it: philosophical or empirical?"
      caption="An exercise, not data. Some questions can be answered by observation and experiment (empirical). Others are about meaning or justification, and no experiment alone settles them (philosophical)."
    >
      <ol className="space-y-3">
        {ITEMS.map((it, i) => {
          const p = picks[i];
          return (
            <li key={i} className="rounded-md border border-line p-3 text-sm">
              <p>{it.q}</p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Answer for question ${i + 1}`}>
                {(Object.keys(LABEL) as Kind[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={p === k}
                    onClick={() => setPicks((ps) => ps.map((v, j) => (j === i ? k : v)))}
                    className={`rounded-full border px-3 py-1 ${p === k ? "border-foreground bg-foreground text-background" : "border-line"}`}
                  >
                    {LABEL[k]}
                  </button>
                ))}
              </div>
              {p !== null && (
                <p className="mt-2" aria-live="polite">
                  <strong style={{ color: p === it.answer ? C.good : C.bad }}>
                    {p === it.answer ? "Yes." : `Best answer: ${LABEL[it.answer]}.`}
                  </strong>{" "}
                  {it.why}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          Matched the suggested answer: <strong className="tabular-nums">{right}</strong> of {answered} answered ({ITEMS.length} in all)
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setPicks(ITEMS.map(() => null))}>
          Clear
        </button>
      </div>
    </Frame>
  );
}

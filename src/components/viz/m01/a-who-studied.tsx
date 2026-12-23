"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Samples are taken from the module 1 research briefs. The "who might be missing" notes are
// prompts written for this course, not findings.
const STUDIES = [
  {
    id: "albert",
    name: "Little Albert (Watson and Rayner, 1920)",
    options: ["One infant", "Forty infants in two groups", "A class of nursery children"],
    answer: 0,
    missing: "Every other child. One infant, with no comparison child, cannot tell you how fears usually begin, in children or adults.",
  },
  {
    id: "woods",
    name: "Simple reaction time (Woods and colleagues, 2015)",
    options: ["University students only", "1,469 adults aged 18 to 65 from the community, plus 189 more", "Children aged 6 to 12"],
    answer: 1,
    missing: "Children, teenagers and anyone over 65. The age trend they found (about 0.55 ms slower per year) is only known inside that age range.",
  },
  {
    id: "garcia",
    name: "Taste aversion (Garcia and Koelling, 1966)",
    options: ["Pigeons", "Laboratory rats", "Hospital patients"],
    answer: 1,
    missing: "Humans, and other species. Whether the same pattern holds for people is a separate question that this study cannot answer.",
  },
  {
    id: "tay",
    name: "Needs and wellbeing (Tay and Diener, 2011)",
    options: ["People in 123 countries", "American college students", "Office workers in one company"],
    answer: 0,
    missing: "Very broad coverage. But country-level patterns can hide large differences between people within a country.",
  },
  {
    id: "ml2",
    name: "Many Labs 2 (Klein and colleagues, 2018)",
    options: ["One laboratory in the United States", "15,305 participants in 125 samples from 36 countries and territories", "Online volunteers in one country"],
    answer: 1,
    missing: "Thirty-six countries and territories is far more than most studies, but still not the whole world. Ask which countries, and which kinds of people within them.",
  },
];

export function WhoWasStudied() {
  const [picks, setPicks] = useState<(number | null)[]>(STUDIES.map(() => null));
  const right = picks.filter((p, i) => p === STUDIES[i].answer).length;
  const done = picks.every((p) => p !== null);

  return (
    <Frame
      title="Retrieval check: who was actually studied?"
      caption="Every study in this module so far. Pick who took part, from memory, then read the prompt about who is missing. The samples come from the studies; the prompts are questions to practise, not findings."
    >
      <ul className="space-y-3">
        {STUDIES.map((s, i) => {
          const p = picks[i];
          return (
            <li key={s.id} className="rounded-lg border border-line p-3 text-sm">
              <p className="font-semibold">{s.name}</p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Who took part in ${s.name}?`}>
                {s.options.map((o, j) => (
                  <button
                    key={j}
                    type="button"
                    aria-pressed={p === j}
                    disabled={p !== null}
                    onClick={() => setPicks((x) => x.map((v, k) => (k === i ? j : v)))}
                    className={`rounded-full border px-3 py-1 text-xs ${
                      p === null ? "border-line hover:border-foreground/40" : j === s.answer ? "font-semibold" : p === j ? "line-through" : "opacity-50"
                    }`}
                    style={p !== null && (j === s.answer || p === j) ? { borderColor: j === s.answer ? C.good : C.bad } : undefined}
                  >
                    {o}
                  </button>
                ))}
              </div>
              {p !== null && (
                <p className="mt-2">
                  <span style={{ color: p === s.answer ? C.good : C.bad }}>{p === s.answer ? "Right. " : "Not quite. "}</span>
                  <span className="text-muted">Who might be missing? </span>
                  {s.missing}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      {done && (
        <p className="mt-3 text-sm" aria-live="polite">
          You recalled <strong>{right}</strong> of {STUDIES.length} samples.{" "}
          <button type="button" className="text-accent underline underline-offset-2" onClick={() => setPicks(STUDIES.map(() => null))}>
            Try again
          </button>
        </p>
      )}
    </Frame>
  );
}

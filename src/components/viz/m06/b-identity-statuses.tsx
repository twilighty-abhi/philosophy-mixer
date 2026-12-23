"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Status = "achievement" | "moratorium" | "foreclosure" | "diffusion";

// Marcia's four identity statuses as a 2 x 2 grid: explored (yes/no) by committed (yes/no).
// The vignettes are invented teaching examples, not cases from a study.
const CELLS: { key: Status; label: string; explored: boolean; committed: boolean }[] = [
  { key: "foreclosure", label: "Foreclosure", explored: false, committed: true },
  { key: "achievement", label: "Achievement", explored: true, committed: true },
  { key: "diffusion", label: "Diffusion", explored: false, committed: false },
  { key: "moratorium", label: "Moratorium", explored: true, committed: false },
];

const CASES: { name: string; text: string; answer: Status; why: string }[] = [
  {
    name: "Priya",
    text: "Both of Priya's parents are doctors. She is studying medicine, has never seriously considered anything else, and feels completely sure.",
    answer: "foreclosure",
    why: "Committed, but without exploring alternatives: the choice was taken over from her family.",
  },
  {
    name: "Lena",
    text: "Lena is comparing law, journalism and politics. She is doing work experience in each and talking to people in all three, but has not decided.",
    answer: "moratorium",
    why: "Actively exploring, not yet committed.",
  },
  {
    name: "Sam",
    text: "Sam has not given careers or beliefs much thought and is not looking into them. He drifts from one short-term job to the next.",
    answer: "diffusion",
    why: "Neither exploring nor committed.",
  },
  {
    name: "Tom",
    text: "Tom tried engineering, then music, then spent a year volunteering. After weighing what he learned, he has chosen teaching and is training for it.",
    answer: "achievement",
    why: "He explored real alternatives and then committed.",
  },
  {
    name: "Ana",
    text: "Ana grew up religious. At university she questioned her faith seriously, read widely and argued with friends, and decided to stay religious.",
    answer: "achievement",
    why: "Same belief she started with, but reached after exploring. Status depends on how a commitment was reached, not on what it is.",
  },
];

export function IdentityStatuses() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<Status | null>(null);
  const [placed, setPlaced] = useState<Record<string, Status>>({});
  const c = CASES[i];
  const done = i >= CASES.length - 1 && picked !== null;
  const score = Object.entries(placed).filter(([n, s]) => CASES.find((x) => x.name === n)?.answer === s).length;

  function choose(s: Status) {
    if (picked) return;
    setPicked(s);
    setPlaced((p) => ({ ...p, [c.name]: s }));
  }

  return (
    <Frame
      title="Try it: place each person on Marcia's grid"
      caption="The four statuses come from crossing two questions: has the person explored alternatives, and have they committed? The people here are invented examples. A status describes where someone is now, not a permanent label."
    >
      <div className="rounded-lg border border-line p-3 text-sm">
        <p className="text-muted">
          Person {i + 1} of {CASES.length}
        </p>
        <p className="mt-1">
          <strong>{c.name}.</strong> {c.text}
        </p>
      </div>
      <div className="mt-3 grid grid-cols-[auto_1fr_1fr] gap-2 text-sm">
        <span />
        <span className="text-center text-muted">Not explored</span>
        <span className="text-center text-muted">Explored</span>
        {[true, false].map((committed) => (
          <div key={String(committed)} className="contents">
            <span className="self-center pr-1 text-right text-muted">{committed ? "Committed" : "Not committed"}</span>
            {CELLS.filter((cell) => cell.committed === committed).map((cell) => {
              const isAnswer = picked && cell.key === c.answer;
              const isWrongPick = picked === cell.key && cell.key !== c.answer;
              const who = Object.entries(placed)
                .filter(([, s]) => s === cell.key)
                .map(([n]) => n);
              return (
                <button
                  key={cell.key}
                  type="button"
                  onClick={() => choose(cell.key)}
                  disabled={picked !== null}
                  aria-label={`${cell.label}: ${cell.explored ? "explored" : "not explored"}, ${cell.committed ? "committed" : "not committed"}`}
                  className="min-h-20 rounded-lg border p-2 text-left disabled:cursor-default"
                  style={{
                    borderColor: isAnswer ? C.good : isWrongPick ? C.bad : undefined,
                    borderWidth: isAnswer || isWrongPick ? 2 : 1,
                  }}
                >
                  <span className="font-semibold">{cell.label}</span>
                  {who.length > 0 && <span className="mt-1 block text-xs text-muted">{who.join(", ")}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-3 text-sm" aria-live="polite">
        {picked && (
          <p>
            <strong style={{ color: picked === c.answer ? C.good : C.bad }}>{picked === c.answer ? "Right." : "Not quite."}</strong>{" "}
            {c.name} fits <strong>{CELLS.find((x) => x.key === c.answer)?.label.toLowerCase()}</strong>. {c.why}
          </p>
        )}
        {done && (
          <p className="mt-2">
            You placed {score} of {CASES.length} as the framework would.
          </p>
        )}
      </div>
      <div className="mt-2 flex gap-3 text-sm">
        {picked && !done && (
          <button
            type="button"
            className="text-accent underline underline-offset-2"
            onClick={() => {
              setI(i + 1);
              setPicked(null);
            }}
          >
            Next person
          </button>
        )}
        {done && (
          <button
            type="button"
            className="text-accent underline underline-offset-2"
            onClick={() => {
              setI(0);
              setPicked(null);
              setPlaced({});
            }}
          >
            Start again
          </button>
        )}
      </div>
    </Frame>
  );
}

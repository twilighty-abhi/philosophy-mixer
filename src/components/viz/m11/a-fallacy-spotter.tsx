"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Fallacy spotter. Short invented arguments; the learner labels each one, including
// the option that it is reasonable in context. Feedback explains the diagnosis.
const LABELS = [
  "Ad hominem",
  "Straw man",
  "False dilemma",
  "Begging the question",
  "Slippery slope",
  "Appeal to authority",
  "Hasty generalisation",
  "Reasonable in context",
] as const;
type Label = (typeof LABELS)[number];

type Item = { text: string; answer: Label; why: string };

const ITEMS: Item[] = [
  {
    text: "\"You can't trust his climate figures. He drives a huge car.\"",
    answer: "Ad hominem",
    why: "What he drives says nothing about whether the figures are right. The figures have to be checked on their own terms.",
  },
  {
    text: "\"The witness was paid by the other side and has twice been convicted of lying under oath. The jury should treat her account with caution.\"",
    answer: "Reasonable in context",
    why: "This attacks the person, but here the person's word is the evidence, so her honesty is directly relevant. Questioning a source's reliability is not a fallacy when the source is what you are relying on.",
  },
  {
    text: "\"My opponent wants to trim the police budget by five percent. Clearly she wants to hand the streets to criminals.\"",
    answer: "Straw man",
    why: "A modest cut is replaced with an extreme position nobody stated, and the extreme version is then attacked.",
  },
  {
    text: "\"Either we approve this plan tonight, or the company goes under.\"",
    answer: "False dilemma",
    why: "Two options are presented as the only ones. Delaying a week, changing the plan or finding another plan are not considered.",
  },
  {
    text: "\"This guidebook never makes mistakes. It says so on the first page.\"",
    answer: "Begging the question",
    why: "The book's reliability is the thing in question, and the only support offered assumes that reliability.",
  },
  {
    text: "\"If we give one student an extension, soon nobody will hand anything in on time and the whole course will collapse.\"",
    answer: "Slippery slope",
    why: "Each step is asserted, not shown. Without evidence that one extension really leads to the next, the chain is speculation.",
  },
  {
    text: "\"A famous footballer says this diet cures anxiety, so it must work.\"",
    answer: "Appeal to authority",
    why: "Fame is not expertise. The footballer is not an authority on diet or anxiety, so his endorsement adds almost nothing.",
  },
  {
    text: "\"The national medical body and nearly every researcher in the field say this vaccine is safe, so I will trust that.\"",
    answer: "Reasonable in context",
    why: "Relying on relevant experts who broadly agree is a good short cut for a non-specialist. It can be wrong, but it is not a fallacy.",
  },
  {
    text: "\"My grandfather smoked every day and lived to 95, so smoking can't be that bad for you.\"",
    answer: "Hasty generalisation",
    why: "One case is used to override the pattern across very many people.",
  },
  {
    text: "\"The engineers ran the full pressure test twice and found no sign of a leak, so the pipe is probably sound.\"",
    answer: "Reasonable in context",
    why: "This is an argument from ignorance (no leak found, so no leak). It is strong here because the search was thorough and would very likely have found a leak if there was one.",
  },
];

export function FallacySpotter() {
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState<(Label | null)[]>(ITEMS.map(() => null));
  const item = ITEMS[i];
  const pick = picks[i];
  const score = picks.filter((p, k) => p === ITEMS[k].answer).length;
  const answered = picks.filter(Boolean).length;

  function choose(l: Label) {
    if (pick) return;
    setPicks((p) => p.map((x, k) => (k === i ? l : x)));
  }

  const W = 640;
  const H = 40;
  const step = (W - 40) / ITEMS.length;

  return (
    <Frame
      title="Fallacy spotter"
      caption="All passages are invented for practice. Three of the ten are reasonable in context: the skill is telling a bad pattern from a good argument that looks similar."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Progress: ${answered} of ${ITEMS.length} answered, ${score} correct. Currently on passage ${i + 1}.`}
      >
        {ITEMS.map((it, k) => {
          const p = picks[k];
          const fill = p === null ? "none" : p === it.answer ? C.good : C.bad;
          return (
            <g key={k}>
              <circle cx={20 + step * k + step / 2} cy={20} r={k === i ? 12 : 9} fill={fill} stroke={k === i ? "currentColor" : C.soft} strokeWidth={k === i ? 2 : 1.2} />
              <text x={20 + step * k + step / 2} y={24} textAnchor="middle" fontSize="11" fill={p === null ? C.soft : "#fff"}>
                {k + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-3 text-sm text-muted">
        Passage {i + 1} of {ITEMS.length}
      </p>
      <p className="mt-1 text-base font-medium">{item.text}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {LABELS.map((l) => {
          const isAns = pick && l === item.answer;
          const isWrong = pick === l && l !== item.answer;
          return (
            <button
              key={l}
              type="button"
              onClick={() => choose(l)}
              aria-pressed={pick === l}
              disabled={!!pick && pick !== l && l !== item.answer}
              className="rounded-full border border-line px-3 py-1 text-sm disabled:opacity-40"
              style={{ borderColor: isAns ? C.good : isWrong ? C.bad : undefined, color: isAns ? C.good : isWrong ? C.bad : undefined }}
            >
              {l}
            </button>
          );
        })}
      </div>
      {pick && (
        <p className="mt-3 text-sm" aria-live="polite">
          <strong style={{ color: pick === item.answer ? C.good : C.bad }}>{pick === item.answer ? "Yes." : `Best answer: ${item.answer}.`}</strong> {item.why}
        </p>
      )}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex gap-2">
          <button type="button" onClick={() => setI((k) => Math.max(0, k - 1))} disabled={i === 0} className="rounded-lg border border-line px-3 py-1 disabled:opacity-40">
            Previous
          </button>
          <button type="button" onClick={() => setI((k) => Math.min(ITEMS.length - 1, k + 1))} disabled={i === ITEMS.length - 1} className="rounded-lg border border-foreground px-3 py-1 disabled:opacity-40">
            Next
          </button>
        </div>
        <span>
          Score: <strong className="tabular-nums">{score}</strong> of {answered} answered
          {answered > 0 && (
            <button type="button" className="ml-3 text-accent underline underline-offset-2" onClick={() => { setPicks(ITEMS.map(() => null)); setI(0); }}>
              Start again
            </button>
          )}
        </span>
      </div>
    </Frame>
  );
}

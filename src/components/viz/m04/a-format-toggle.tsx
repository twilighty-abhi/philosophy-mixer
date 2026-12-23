"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// One invented screening problem written two ways. The learner answers in each format,
// then sees the answer worked out as counts and as an icon array of 1,000 people.

const TEXT = {
  prob: "A condition affects 1% of people. If someone has it, the test is positive 80% of the time. If someone does not have it, the test is still positive 10% of the time. A person tests positive. What is the chance, in per cent, that they have the condition?",
  freq: "Out of every 1,000 people, 10 have the condition. Of those 10, 8 test positive. Of the 990 who do not have it, 99 also test positive. A person tests positive. Out of all the people who test positive, how many have the condition? Give it as a percentage.",
};

const TRUE_POS = 8;
const FALSE_POS = 99;
const ANSWER = (TRUE_POS / (TRUE_POS + FALSE_POS)) * 100;

export function FormatToggle() {
  const [format, setFormat] = useState<"prob" | "freq">("prob");
  const [answers, setAnswers] = useState<{ prob: string; freq: string }>({ prob: "", freq: "" });
  const [shown, setShown] = useState(false);

  const cols = 40;
  const cell = 15;
  const rows = 25;
  const W = cols * cell;
  const H = rows * cell;

  return (
    <Frame
      title="Same problem, two formats"
      caption="An invented example to show the idea. Across 35 published articles, a meta-analysis (McDowell and Jacobs 2017) found that giving such problems as natural frequencies consistently raises the share of correct answers."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={format === "prob"} onClick={() => setFormat("prob")}>
          Percentages
        </Pill>
        <Pill active={format === "freq"} onClick={() => setFormat("freq")}>
          Natural frequencies
        </Pill>
      </div>
      <p className="mt-3 rounded-lg border border-line p-3 text-sm">{TEXT[format]}</p>
      <label className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Your answer in this format:</span>
        <input
          type="number"
          min={0}
          max={100}
          value={answers[format]}
          onChange={(e) => setAnswers((a) => ({ ...a, [format]: e.target.value }))}
          className="w-24 rounded-md border border-line bg-transparent px-2 py-1 font-mono"
        />
        <span>%</span>
        <button type="button" onClick={() => setShown(true)} className="ml-2 text-accent underline underline-offset-2">
          Show the answer
        </button>
      </label>
      {shown && (
        <div className="mt-4 space-y-3 text-sm" aria-live="polite">
          <p>
            The answer is <strong>8 out of 107</strong>, about <strong>{ANSWER.toFixed(1)}%</strong>.
            {answers.prob !== "" && ` Your percentage-format answer: ${answers.prob}%.`}
            {answers.freq !== "" && ` Your frequency-format answer: ${answers.freq}%.`}
          </p>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full"
            role="img"
            aria-label="1,000 people as small squares. 10 have the condition, 8 of whom test positive. 99 people without the condition also test positive."
          >
            {Array.from({ length: cols * rows }, (_, i) => {
              const sick = i < 10;
              const pos = sick ? i < TRUE_POS : i - 10 < FALSE_POS;
              const fill = sick ? C.bad : pos ? C.b : C.grid;
              return (
                <rect
                  key={i}
                  x={(i % cols) * cell + 1.5}
                  y={Math.floor(i / cols) * cell + 1.5}
                  width={cell - 3}
                  height={cell - 3}
                  rx={2}
                  fill={fill}
                  fillOpacity={sick && !pos ? 0.35 : 1}
                  stroke={pos ? "currentColor" : "none"}
                  strokeWidth={1.2}
                />
              );
            })}
          </svg>
          <p className="flex flex-wrap gap-4 text-muted">
            <span className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.bad }} /> has the condition (10)
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} /> no condition, but tests positive (99)
            </span>
            <span>Outlined squares test positive: 8 + 99 = 107.</span>
          </p>
        </div>
      )}
    </Frame>
  );
}

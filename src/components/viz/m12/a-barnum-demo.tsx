"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Generic statements written for this course. They are deliberately vague: each one
// could fit almost anyone, which is what makes a "reading" built from them feel personal.
const STATEMENTS = [
  "You sometimes doubt yourself, but you hide it well.",
  "You can be sociable, yet you also value time on your own.",
  "You are more critical of yourself than most people realise.",
  "You have ideas and plans you have not yet acted on.",
  "At times you have wondered whether you made the right choice about something important.",
  "You like some variety, and you get restless when things stay the same for too long.",
  "You are honest with people, though you have learned not to say everything you think.",
  "You have abilities you have not yet fully used.",
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const COLOURS = ["Blue", "Green", "Red", "Yellow", "Black", "Other"];

type Stage = "quiz" | "reading" | "reveal";

export function BarnumDemo() {
  const [stage, setStage] = useState<Stage>("quiz");
  const [month, setMonth] = useState<string | null>(null);
  const [colour, setColour] = useState<string | null>(null);
  const [rating, setRating] = useState<number | null>(null);
  const [swap, setSwap] = useState<Record<number, boolean>>({});

  const ready = month && colour;
  const swapped = Object.keys(swap).length;
  const universal = Object.values(swap).filter(Boolean).length;

  function restart() {
    setStage("quiz");
    setMonth(null);
    setColour(null);
    setRating(null);
    setSwap({});
  }

  return (
    <Frame
      title="Try it: a personal reading"
      caption="A classroom-style demonstration, in the spirit of Forer's 1949 study. The statements were written for this course. The reading does not use your answers at all."
    >
      {stage === "quiz" && (
        <div className="space-y-3">
          <p className="text-sm">Answer two quick questions and you will get a short personality profile.</p>
          <div>
            <p className="text-sm text-muted">Month you were born</p>
            <div className="mt-1 flex flex-wrap gap-1">
              {MONTHS.map((m) => (
                <Pill key={m} active={month === m} onClick={() => setMonth(m)}>
                  {m}
                </Pill>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm text-muted">Colour you are drawn to</p>
            <div className="mt-1 flex flex-wrap gap-1">
              {COLOURS.map((c) => (
                <Pill key={c} active={colour === c} onClick={() => setColour(c)}>
                  {c}
                </Pill>
              ))}
            </div>
          </div>
          <button
            type="button"
            disabled={!ready}
            onClick={() => setStage("reading")}
            className="rounded-full border border-foreground bg-foreground px-4 py-1 text-sm text-background disabled:opacity-40"
          >
            Show my profile
          </button>
        </div>
      )}

      {stage === "reading" && (
        <div className="space-y-3">
          <p className="text-sm text-muted">
            Your profile ({month}, {colour?.toLowerCase()}):
          </p>
          <ul className="list-disc space-y-1 pl-5">
            {STATEMENTS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div>
            <p className="text-sm">How well does this describe you? (1 = not at all, 5 = perfectly)</p>
            <div className="mt-1 flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <Pill key={n} active={rating === n} onClick={() => setRating(n)}>
                  {n}
                </Pill>
              ))}
            </div>
          </div>
          <button
            type="button"
            disabled={rating === null}
            onClick={() => setStage("reveal")}
            className="rounded-full border border-foreground bg-foreground px-4 py-1 text-sm text-background disabled:opacity-40"
          >
            Submit rating
          </button>
        </div>
      )}

      {stage === "reveal" && (
        <div className="space-y-3">
          <p>
            You rated it <strong>{rating} out of 5</strong>. Every reader of this lesson gets exactly the same profile, whatever month and colour they pick.
            Your answers were never used.
          </p>
          <p className="text-sm">
            Now run the <strong>swap test</strong>. For each statement, ask: would it also fit a random classmate, colleague or relative?
          </p>
          <ul className="space-y-2">
            {STATEMENTS.map((s, i) => (
              <li key={s} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line p-2">
                <span className="min-w-48 flex-1 text-sm">{s}</span>
                <span className="flex gap-1">
                  <Pill active={swap[i] === true} onClick={() => setSwap((w) => ({ ...w, [i]: true }))}>
                    Fits almost anyone
                  </Pill>
                  <Pill active={swap[i] === false} onClick={() => setSwap((w) => ({ ...w, [i]: false }))}>
                    Only fits me
                  </Pill>
                </span>
              </li>
            ))}
          </ul>
          <svg
            viewBox="0 0 600 40"
            className="w-full"
            role="img"
            aria-label={`${universal} of ${swapped} statements judged so far fit almost anyone.`}
          >
            {STATEMENTS.map((_, i) => (
              <rect
                key={i}
                x={i * 75 + 2}
                y={6}
                width={71}
                height={26}
                rx={4}
                fill={swap[i] === undefined ? C.grid : swap[i] ? C.b : C.a}
                style={{ transition: "fill 300ms" }}
              />
            ))}
          </svg>
          <p className="text-sm" aria-live="polite">
            {swapped < STATEMENTS.length
              ? `Judged ${swapped} of ${STATEMENTS.length}.`
              : `${universal} of ${STATEMENTS.length} statements would fit almost anyone. A reading built from statements like these will feel personal to nearly everyone who receives it.`}
          </p>
          <button type="button" onClick={restart} className="text-sm text-accent underline underline-offset-2">
            Start again
          </button>
        </div>
      )}
    </Frame>
  );
}

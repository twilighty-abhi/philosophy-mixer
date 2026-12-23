"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Cell = "pos-reinf" | "neg-reinf" | "pos-pun" | "neg-pun";

const CELLS: { key: Cell; name: string; how: string; effect: string; colour: string }[] = [
  { key: "pos-reinf", name: "Positive reinforcement", how: "Add something wanted", effect: "behaviour goes up", colour: C.good },
  { key: "neg-reinf", name: "Negative reinforcement", how: "Remove something unpleasant", effect: "behaviour goes up", colour: C.good },
  { key: "pos-pun", name: "Positive punishment", how: "Add something unpleasant", effect: "behaviour goes down", colour: C.bad },
  { key: "neg-pun", name: "Negative punishment", how: "Remove something wanted", effect: "behaviour goes down", colour: C.bad },
];

// Everyday examples written for this course to practise the four categories.
const CASES: { text: string; answer: Cell; why: string }[] = [
  { text: "Your car's seatbelt alarm stops beeping as soon as you buckle up, and you start buckling up faster.", answer: "neg-reinf", why: "Something unpleasant (the beep) is removed, and the behaviour (buckling up) increases." },
  { text: "A dog gets a treat each time it sits on command, and sits more often.", answer: "pos-reinf", why: "Something wanted (the treat) is added, and sitting increases." },
  { text: "A teenager loses phone privileges for a week after coming home late.", answer: "neg-pun", why: "Something wanted (the phone) is taken away to make the behaviour less likely." },
  { text: "You touch a hot pan, get burned, and stop touching pans without a cloth.", answer: "pos-pun", why: "Something unpleasant (the burn) is added, and the behaviour decreases." },
  { text: "A headache goes away when you take a painkiller, so you reach for one sooner next time.", answer: "neg-reinf", why: "Relief from something unpleasant makes the behaviour more likely. That is reinforcement, not punishment." },
  { text: "A footballer is taken off the pitch for a foul and commits fewer fouls afterwards.", answer: "neg-pun", why: "Something wanted (playing time) is removed, and the behaviour decreases." },
];

export function ConsequenceMatrix() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<Cell | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= CASES.length;
  const c = CASES[Math.min(i, CASES.length - 1)];

  return (
    <Frame
      title="Sort it: which kind of consequence?"
      caption="Positive and negative mean adding and removing, not good and bad. Reinforcement always makes a behaviour more likely; punishment always makes it less likely."
    >
      {!done ? (
        <>
          <p className="text-sm text-muted">
            Case {i + 1} of {CASES.length}
          </p>
          <p className="mt-1">{c.text}</p>
        </>
      ) : (
        <p>
          You sorted {score} of {CASES.length} correctly on the first try.{" "}
          <button
            type="button"
            className="text-accent underline underline-offset-2"
            onClick={() => {
              setI(0);
              setPicked(null);
              setScore(0);
            }}
          >
            Start again
          </button>
        </p>
      )}
      <div className="mt-3 grid grid-cols-[auto_1fr_1fr] gap-2 text-sm">
        <span />
        <span className="text-center text-muted">Add (positive)</span>
        <span className="text-center text-muted">Remove (negative)</span>
        {(["Raises behaviour (reinforcement)", "Lowers behaviour (punishment)"] as const).map((row, r) => (
          <div key={row} className="contents">
            <span className="self-center text-muted">{row}</span>
            {[CELLS[r * 2], CELLS[r * 2 + 1]].map((cell) => {
              const isAnswer = picked !== null && cell.key === c.answer;
              const isWrongPick = picked === cell.key && cell.key !== c.answer;
              return (
                <button
                  key={cell.key}
                  type="button"
                  disabled={done || picked !== null}
                  aria-label={`${cell.name}: ${cell.how}, ${cell.effect}`}
                  onClick={() => {
                    setPicked(cell.key);
                    if (cell.key === c.answer) setScore((s) => s + 1);
                  }}
                  className="rounded-lg border border-line p-3 text-left disabled:cursor-default"
                  style={{
                    borderColor: isAnswer ? C.good : isWrongPick ? C.bad : undefined,
                    borderWidth: isAnswer || isWrongPick ? 2 : 1,
                  }}
                >
                  <span className="block font-medium">{cell.name}</span>
                  <span className="block text-muted">{cell.how}</span>
                  <span className="block" style={{ color: cell.colour }}>
                    {cell.effect}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
      {picked !== null && !done && (
        <div className="mt-3 text-sm" aria-live="polite">
          <p>
            <strong style={{ color: picked === c.answer ? C.good : C.bad }}>{picked === c.answer ? "Right." : "Not quite."}</strong> {c.why}
          </p>
          <button
            type="button"
            className="mt-2 rounded-full border border-foreground bg-foreground px-4 py-1 text-background"
            onClick={() => {
              setI(i + 1);
              setPicked(null);
            }}
          >
            {i + 1 < CASES.length ? "Next case" : "See score"}
          </button>
        </div>
      )}
    </Frame>
  );
}

"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Card = { face: string; correct: boolean; why: string };
type Round = { name: string; rule: string; setting: string; cards: Card[] };

const ROUNDS: Round[] = [
  {
    name: "Version 1: letters and numbers",
    setting: "Each card has a letter on one side and a number on the other.",
    rule: "If a card has a vowel on one side, then it has an even number on the other side.",
    cards: [
      { face: "E", correct: true, why: "A vowel: if the other side is odd, the rule is broken. Turn it." },
      { face: "K", correct: false, why: "Not a vowel, so the rule says nothing about it. Whatever is on the back cannot break the rule." },
      { face: "4", correct: false, why: "The rule does not say only vowels have even numbers. A consonant behind the 4 breaks nothing." },
      { face: "7", correct: true, why: "An odd number: if there is a vowel on the back, the rule is broken. Turn it." },
    ],
  },
  {
    name: "Version 2: a bar",
    setting: "Each card is a person in a bar. One side shows their drink, the other side their age.",
    rule: "If a person is drinking beer, then they must be 18 or older.",
    cards: [
      { face: "Drinking beer", correct: true, why: "If this person is under 18, the rule is broken. Check their age." },
      { face: "Drinking cola", correct: false, why: "The rule says nothing about cola drinkers. Their age does not matter." },
      { face: "25 years old", correct: false, why: "An adult may drink anything. Nothing on the back can break the rule." },
      { face: "16 years old", correct: true, why: "If this person is drinking beer, the rule is broken. Check their drink." },
    ],
  },
];

export function EvopsychWasonTask() {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<boolean[][]>([
    [false, false, false, false],
    [false, false, false, false],
  ]);
  const [checked, setChecked] = useState<boolean[]>([false, false]);

  const r = ROUNDS[round];
  const mine = picked[round];
  const done = checked[round];
  const right = (i: number) => mine.every((p, j) => p === ROUNDS[i].cards[j].correct);

  function toggle(j: number) {
    if (done) return;
    setPicked((p) => p.map((row, i) => (i === round ? row.map((v, k) => (k === j ? !v : v)) : row)));
  }

  return (
    <Frame
      title="Try it: the Wason selection task"
      caption="Both versions have exactly the same logical form: 'if P then Q'. In each, the cards to turn are P and not-Q. Cosmides (1989) reported that people solve the task much more often when it is about catching someone breaking a social rule. Your own two answers are just one person's result, not data."
    >
      <div className="flex flex-wrap gap-2">
        {ROUNDS.map((x, i) => (
          <button
            key={x.name}
            type="button"
            aria-pressed={round === i}
            onClick={() => setRound(i)}
            className={`rounded-full border px-3 py-1 text-sm ${round === i ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {x.name}
            {checked[i] ? (right(i) ? " (solved)" : " (missed)") : ""}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">{r.setting}</p>
      <p className="mt-1 font-semibold">Rule: {r.rule}</p>
      <p className="mt-1 text-sm">Which cards must you turn over to find out whether the rule is being broken? Select only the ones you need.</p>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {r.cards.map((c, j) => {
          const on = mine[j];
          const border = done ? (c.correct ? C.good : on ? C.bad : "transparent") : on ? C.a : "transparent";
          return (
            <button
              key={c.face}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(j)}
              className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-line bg-background p-3 text-center"
              style={{ outline: `3px solid ${border}`, outlineOffset: "-3px" }}
            >
              <span className={`${c.face.length > 2 ? "text-base" : "text-3xl"} font-semibold`}>{c.face}</span>
              <span className="mt-1 text-xs text-muted">{on ? "turn over" : "leave"}</span>
            </button>
          );
        })}
      </div>
      {!done ? (
        <button
          type="button"
          className="mt-3 rounded-full border border-foreground bg-foreground px-4 py-1 text-sm text-background"
          onClick={() => setChecked((c) => c.map((v, i) => (i === round ? true : v)))}
        >
          Check my answer
        </button>
      ) : (
        <div className="mt-3 text-sm">
          <p className="font-semibold" style={{ color: right(round) ? C.good : C.bad }}>
            {right(round) ? "Correct." : "Not quite."} The cards to turn are the ones outlined in green.
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {r.cards.map((c) => (
              <li key={c.face}>
                <strong>{c.face}:</strong> {c.why}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-3">
            {round === 0 && (
              <button type="button" className="text-accent underline underline-offset-2" onClick={() => setRound(1)}>
                Now try version 2
              </button>
            )}
            <button
              type="button"
              className="text-accent underline underline-offset-2"
              onClick={() => {
                setPicked((p) => p.map((row, i) => (i === round ? [false, false, false, false] : row)));
                setChecked((c) => c.map((v, i) => (i === round ? false : v)));
              }}
            >
              Reset this version
            </button>
          </div>
        </div>
      )}
    </Frame>
  );
}

"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// The four-card selection task, in an abstract and an everyday (permission) form.
// Both have the same logical structure: P, not-P, Q, not-Q. The correct cards are
// always P and not-Q.
type Card = { face: string; must: boolean; why: string };
type Version = { key: string; label: string; rule: string; setup: string; cards: Card[] };

const VERSIONS: Version[] = [
  {
    key: "abstract",
    label: "Abstract version",
    setup: "Each card has a letter on one side and a number on the other.",
    rule: "If a card has a vowel on one side, it has an even number on the other.",
    cards: [
      { face: "E", must: true, why: "E is a vowel. If its other side is odd, the rule is broken. You must check it." },
      { face: "K", must: false, why: "K is not a vowel, so the rule says nothing about it. Whatever is on the back, the rule survives." },
      { face: "4", must: false, why: "The trap. The rule does not say that only vowels have even numbers. A consonant behind the 4 breaks nothing." },
      { face: "7", must: true, why: "7 is odd. If a vowel is on the back, the rule is broken. You must check it. This is the card most people miss." },
    ],
  },
  {
    key: "everyday",
    label: "Everyday version",
    setup: "You are checking a bar. Each card is a person: one side shows their drink, the other their age.",
    rule: "If a person is drinking beer, they must be over the legal drinking age (say, 18).",
    cards: [
      { face: "Beer", must: true, why: "This person might be under age. You must check their age." },
      { face: "Cola", must: false, why: "Anyone can drink cola. Their age does not matter." },
      { face: "25 years old", must: false, why: "An adult can drink anything. No need to check their drink." },
      { face: "16 years old", must: true, why: "If this person has a beer, the rule is broken. You must check their drink." },
    ],
  },
];

type Result = { picked: boolean[]; correct: boolean };

export function WasonSelection() {
  const [vi, setVi] = useState(0);
  const [picked, setPicked] = useState<boolean[][]>(VERSIONS.map(() => [false, false, false, false]));
  const [results, setResults] = useState<(Result | null)[]>(VERSIONS.map(() => null));
  const v = VERSIONS[vi];
  const res = results[vi];
  const sel = picked[vi];

  function toggle(i: number) {
    if (res) return;
    setPicked((p) => p.map((row, r) => (r === vi ? row.map((b, j) => (j === i ? !b : b)) : row)));
  }

  function check() {
    const correct = v.cards.every((c, i) => c.must === sel[i]);
    setResults((r) => r.map((x, k) => (k === vi ? { picked: sel, correct } : x)));
  }

  function reset() {
    setResults((r) => r.map((x, k) => (k === vi ? null : x)));
    setPicked((p) => p.map((row, r) => (r === vi ? [false, false, false, false] : row)));
  }

  const W = 640;
  const H = 170;
  const cw = 120;
  const gap = (W - 4 * cw) / 5;

  return (
    <Frame
      title="The four-card problem, two ways"
      caption="Both versions have exactly the same logical shape. Do the abstract one first, honestly, then the everyday one, and compare. Your results are your own, not study data."
    >
      <div className="flex flex-wrap gap-2">
        {VERSIONS.map((x, i) => (
          <Pill key={x.key} active={vi === i} onClick={() => setVi(i)}>
            {x.label}
            {results[i] ? (results[i]!.correct ? " ✓" : " ✗") : ""}
          </Pill>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">{v.setup}</p>
      <p className="mt-1 font-medium">Rule: {v.rule}</p>
      <p className="mt-1 text-sm">Which cards must you turn over to find out whether the rule is being broken? Select all you need, and no more.</p>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {v.cards.map((c, i) => {
          const on = sel[i];
          const border = res ? (c.must ? C.good : on ? C.bad : undefined) : on ? "currentColor" : undefined;
          return (
            <button
              key={c.face}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(i)}
              className="flex h-24 items-center justify-center rounded-xl border-2 border-line text-lg font-semibold"
              style={{ borderColor: border, background: on ? "color-mix(in oklab, currentColor 8%, transparent)" : undefined }}
            >
              {c.face}
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-sm">
        {!res ? (
          <button type="button" onClick={check} className="rounded-lg border border-foreground px-4 py-1.5">
            Check my choice
          </button>
        ) : (
          <button type="button" onClick={reset} className="text-accent underline underline-offset-2">
            Try this version again
          </button>
        )}
      </div>
      {res && (
        <div className="mt-3 space-y-2 text-sm" aria-live="polite">
          <p>
            <strong style={{ color: res.correct ? C.good : C.bad }}>{res.correct ? "Correct." : "Not quite."}</strong> The cards to turn are{" "}
            <strong>{v.cards.filter((c) => c.must).map((c) => c.face).join(" and ")}</strong>.
          </p>
          <ul className="space-y-1">
            {v.cards.map((c) => (
              <li key={c.face}>
                <strong>{c.face}:</strong> {c.why}
              </li>
            ))}
          </ul>
        </div>
      )}
      {results.every(Boolean) && (
        <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full" role="img" aria-label={`Your results: abstract version ${results[0]!.correct ? "correct" : "wrong"}, everyday version ${results[1]!.correct ? "correct" : "wrong"}.`}>
          {VERSIONS.map((x, i) => {
            const r = results[i]!;
            const x0 = gap + i * 2 * (cw + gap);
            return (
              <g key={x.key}>
                <text x={x0 + cw} y={20} textAnchor="middle" fontSize="13" fill="currentColor">
                  {x.label}
                </text>
                {x.cards.map((c, j) => (
                  <g key={c.face}>
                    <rect x={x0 + j * (cw / 2 + 2)} y={36} width={cw / 2 - 4} height={60} rx="6" fill={r.picked[j] ? (c.must ? C.good : C.bad) : "none"} opacity={r.picked[j] ? 0.8 : 1} stroke={c.must ? C.good : C.grid} strokeWidth="2" />
                    <text x={x0 + j * (cw / 2 + 2) + cw / 4 - 2} y={71} textAnchor="middle" fontSize="11" fill="currentColor">
                      {c.face.replace(" years old", "")}
                    </text>
                  </g>
                ))}
                <text x={x0 + cw} y={124} textAnchor="middle" fontSize="13" fill={r.correct ? C.good : C.bad} fontWeight="700">
                  {r.correct ? "Correct" : "Wrong"}
                </text>
              </g>
            );
          })}
          <text x={W / 2} y={158} textAnchor="middle" fontSize="11" fill={C.soft}>
            Filled = you picked it. Green outline = must be turned. Same logical pattern in both: P, not-P, Q, not-Q.
          </text>
        </svg>
      )}
    </Frame>
  );
}

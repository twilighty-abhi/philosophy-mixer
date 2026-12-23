"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Selection task in abstract and drinking-age form. After a choice, each card shows
// what could be on its hidden side and whether that could break the rule. For the
// abstract version, the learner's choice is compared with the typical spread of
// answers in early studies (secondary figures, from the lesson's brief).
type Card = { face: string; role: "P" | "not-P" | "Q" | "not-Q"; hidden: string; canBreak: boolean };
type Version = { key: string; label: string; setup: string; rule: string; cards: Card[] };

const VERSIONS: Version[] = [
  {
    key: "abstract",
    label: "Letters and numbers",
    setup: "Each card has a letter on one side and a number on the other.",
    rule: "If a card has a vowel on one side, it has an even number on the other.",
    cards: [
      { face: "E", role: "P", hidden: "an even or an odd number", canBreak: true },
      { face: "K", role: "not-P", hidden: "any number", canBreak: false },
      { face: "4", role: "Q", hidden: "a vowel or a consonant", canBreak: false },
      { face: "7", role: "not-Q", hidden: "a vowel or a consonant", canBreak: true },
    ],
  },
  {
    key: "drinks",
    label: "Drinks and ages",
    setup: "Each card is a person in a bar: their drink on one side, their age on the other.",
    rule: "If a person is drinking beer, they must be over 18.",
    cards: [
      { face: "Beer", role: "P", hidden: "any age", canBreak: true },
      { face: "Cola", role: "not-P", hidden: "any age", canBreak: false },
      { face: "25 years", role: "Q", hidden: "any drink", canBreak: false },
      { face: "16 years", role: "not-Q", hidden: "any drink", canBreak: true },
    ],
  },
];

// Typical spread for the abstract task (Johnson-Laird and Wason 1970, as quoted in a review).
const SPREAD: { key: string; label: string; share: number }[] = [
  { key: "P,Q", label: "Vowel and even number (E and 4)", share: 46 },
  { key: "P", label: "Vowel only (E)", share: 33 },
  { key: "P,Q,not-Q", label: "E, 4 and 7", share: 7 },
  { key: "P,not-Q", label: "Vowel and odd number (E and 7): correct", share: 4 },
];

export function WasonLab() {
  const [vi, setVi] = useState(0);
  const [sel, setSel] = useState<boolean[][]>(VERSIONS.map(() => [false, false, false, false]));
  const [done, setDone] = useState<boolean[]>(VERSIONS.map(() => false));
  const v = VERSIONS[vi];
  const s = sel[vi];
  const checked = done[vi];
  const correct = v.cards.every((c, i) => c.canBreak === s[i]);
  const key = v.cards.filter((_, i) => s[i]).map((c) => c.role).join(",");

  function toggle(i: number) {
    if (checked) return;
    setSel((all) => all.map((row, r) => (r === vi ? row.map((b, j) => (j === i ? !b : b)) : row)));
  }
  function setChecked(b: boolean) {
    setDone((d) => d.map((x, k) => (k === vi ? b : x)));
    if (!b) setSel((all) => all.map((row, r) => (r === vi ? [false, false, false, false] : row)));
  }

  const W = 640;
  const H = 150;
  const cw = 130;
  const gap = (W - 4 * cw) / 5;

  const barW = 640;
  const barH = 30 * SPREAD.length + 10;

  return (
    <Frame
      title="The selection task: pick, then see what could be hiding"
      caption="Try the letters version honestly first, then the drinks version. The two have the same logical form: the cards to turn are always the P card and the not-Q card. The comparison spread is from secondary sources."
    >
      <div className="flex flex-wrap gap-2">
        {VERSIONS.map((x, i) => (
          <Pill key={x.key} active={vi === i} onClick={() => setVi(i)}>
            {x.label}
            {done[i] ? " (done)" : ""}
          </Pill>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">{v.setup}</p>
      <p className="mt-1 font-medium">Rule: {v.rule}</p>
      <p className="mt-1 text-sm">Which cards must you turn over to find out whether the rule has been broken? Choose all you need and no more.</p>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {v.cards.map((c, i) => (
          <button
            key={c.face}
            type="button"
            aria-pressed={s[i]}
            onClick={() => toggle(i)}
            className="flex h-20 items-center justify-center rounded-xl border-2 border-line text-lg font-semibold"
            style={{
              borderColor: checked ? (c.canBreak ? C.good : s[i] ? C.bad : undefined) : s[i] ? "currentColor" : undefined,
              background: s[i] ? "color-mix(in oklab, currentColor 8%, transparent)" : undefined,
            }}
          >
            {c.face}
          </button>
        ))}
      </div>
      <div className="mt-3 text-sm">
        {!checked ? (
          <button type="button" onClick={() => setChecked(true)} disabled={!s.some(Boolean)} className="rounded-lg border border-foreground px-4 py-1.5 disabled:opacity-40">
            Check my choice
          </button>
        ) : (
          <button type="button" onClick={() => setChecked(false)} className="text-accent underline underline-offset-2">
            Try this version again
          </button>
        )}
      </div>
      {checked && (
        <>
          <p className="mt-3 text-sm" aria-live="polite">
            <strong style={{ color: correct ? C.good : C.bad }}>{correct ? "Correct." : "Not quite."}</strong> Only a card that could hide a case of
            &quot;P true and Q false&quot; can break the rule. That means the <strong>{v.cards[0].face}</strong> card and the <strong>{v.cards[3].face}</strong> card.
          </p>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mt-2 w-full"
            role="img"
            aria-label={`For each card, whether its hidden side could break the rule: ${v.cards.map((c) => `${c.face} ${c.canBreak ? "could" : "could not"}`).join(", ")}.`}
          >
            {v.cards.map((c, i) => {
              const x = gap + i * (cw + gap);
              const col = c.canBreak ? C.good : C.soft;
              return (
                <g key={c.face}>
                  <rect x={x} y={8} width={cw} height={60} rx={10} fill="none" stroke={col} strokeWidth={c.canBreak ? 3 : 1.5} />
                  <text x={x + cw / 2} y={45} textAnchor="middle" fontSize="18" fontWeight={600} fill="currentColor">
                    {c.face}
                  </text>
                  <text x={x + cw / 2} y={88} textAnchor="middle" fontSize="11" fill={C.soft}>
                    {c.role} card
                  </text>
                  <text x={x + cw / 2} y={106} textAnchor="middle" fontSize="11" fill={C.soft}>
                    behind: {c.hidden}
                  </text>
                  <text x={x + cw / 2} y={130} textAnchor="middle" fontSize="12" fontWeight={600} fill={col}>
                    {c.canBreak ? "could break the rule" : "cannot break it"}
                  </text>
                </g>
              );
            })}
          </svg>
          {vi === 0 && (
            <div className="mt-3">
              <p className="text-sm font-medium">How people usually answer the letters version (summary of early studies)</p>
              <svg viewBox={`0 0 ${barW} ${barH}`} className="mt-1 w-full" role="img" aria-label={`Typical answers: ${SPREAD.map((r) => `${r.label} ${r.share}%`).join("; ")}.`}>
                {SPREAD.map((r, i) => {
                  const mine = r.key === key;
                  const y = 6 + i * 30;
                  const x0 = 300;
                  const bw = ((barW - x0 - 50) * r.share) / 50;
                  return (
                    <g key={r.key}>
                      <text x={x0 - 8} y={y + 15} textAnchor="end" fontSize="12" fill="currentColor" fontWeight={mine ? 700 : 400}>
                        {mine ? "You: " : ""}
                        {r.label}
                      </text>
                      <rect x={x0} y={y + 3} width={bw} height={18} rx={3} fill={r.key === "P,not-Q" ? C.good : mine ? C.b : C.a} />
                      <text x={x0 + bw + 6} y={y + 16} fontSize="12" fill={C.soft}>
                        {r.share}%
                      </text>
                    </g>
                  );
                })}
              </svg>
              <p className="text-xs text-muted">
                Figures from Johnson-Laird and Wason (1970) as quoted in a later review, not checked against the original. They do not add to 100 because other answers are left out.
                {SPREAD.some((r) => r.key === key) ? "" : " Your answer was one of the rarer ones not shown."}
              </p>
            </div>
          )}
        </>
      )}
    </Frame>
  );
}

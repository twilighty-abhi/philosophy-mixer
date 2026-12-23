"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// A classroom demonstration of the repetition (illusory truth) effect, not a study.
// Every statement is about an invented country, so none has a right answer.
// One set is shown in round 1; in round 2 both sets are rated for truth and compared.
const SET_A = [
  "Velmora's national bird is the grey heron.",
  "The Velmoran parliament meets in a converted railway station.",
  "Most Velmoran towns hold a market on Thursdays.",
  "Velmora's oldest university was founded by a guild of glassmakers.",
  "The Velmoran currency has a coin with a hole in the middle.",
  "Velmora's longest river freezes over about once a decade.",
  "Children in Velmora start school in the spring, not the autumn.",
  "Velmora's flag was designed by a schoolteacher.",
];
const SET_B = [
  "Velmora's capital has more bridges than any other city in the region.",
  "The Velmoran alphabet has two letters that are never used at the start of a word.",
  "Velmora's most popular sport is played on a frozen lake.",
  "The Velmoran national anthem has no words.",
  "Velmora grows most of the region's pears.",
  "Velmoran trains are painted green to mark the state railway.",
  "Velmora's tallest mountain was first climbed by a postman.",
  "Velmora's parliament votes by standing up, not by pressing buttons.",
];

// Fixed interleaving for round 2: true = an item from the round 1 set.
const ORDER = [true, false, false, true, false, true, true, false, true, false, true, false, false, true, false, true];

type Phase = "intro" | "one" | "two" | "done";

function round2(oldSet: string[], newSet: string[]) {
  let o = 0;
  let n = 0;
  return ORDER.map((isOld) => (isOld ? { text: oldSet[o++], old: true } : { text: newSet[n++], old: false }));
}

const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

const W = 560;
const H = 220;
const PAD = { l: 40, r: 16, t: 16, b: 40 };

export function IllusoryTruthDemo() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [oldIsA, setOldIsA] = useState(true);
  const [i, setI] = useState(0);
  const [ratings, setRatings] = useState<{ old: boolean; v: number }[]>([]);

  const oldSet = oldIsA ? SET_A : SET_B;
  const newSet = oldIsA ? SET_B : SET_A;
  const items = round2(oldSet, newSet);

  function start() {
    // Which set counts as "seen before" is chosen at random each time, so the result is not tied to the wording of one set.
    setOldIsA(Math.random() < 0.5);
    setI(0);
    setRatings([]);
    setPhase("one");
  }

  function interest() {
    if (i + 1 < oldSet.length) setI(i + 1);
    else {
      setI(0);
      setPhase("two");
    }
  }

  function truth(v: number) {
    const next = [...ratings, { old: items[i].old, v }];
    setRatings(next);
    if (i + 1 < items.length) setI(i + 1);
    else setPhase("done");
  }

  const oldMean = mean(ratings.filter((r) => r.old).map((r) => r.v));
  const newMean = mean(ratings.filter((r) => !r.old).map((r) => r.v));
  const diff = oldMean - newMean;
  const y = (v: number) => PAD.t + (1 - (v - 1) / 5) * (H - PAD.t - PAD.b);
  const bars = [
    { label: "Seen in round 1", v: oldMean, col: C.a },
    { label: "New in round 2", v: newMean, col: C.b },
  ];

  return (
    <Frame
      title="Try it: does seeing a statement once make it feel truer?"
      caption="A demonstration, not a study. All 16 statements are about an invented country, Velmora, so none is true or false. With only 8 items in each group your own result is noisy: no difference, or a reversed one, is entirely possible. The research finding is an average across many people and many items."
    >
      {phase === "intro" && (
        <div className="space-y-3 text-sm">
          <p>
            Round 1: read 8 short statements and say how <em>interesting</em> each one is. Round 2: rate 16 statements for how likely they are to be
            <em> true</em>. Some will be from round 1. Every statement is invented, so there is nothing to know: go with your gut.
          </p>
          <button type="button" onClick={start} className="rounded-full border border-foreground bg-foreground px-4 py-1.5 text-background">
            Start round 1
          </button>
        </div>
      )}

      {phase === "one" && (
        <div className="space-y-3">
          <p className="text-sm text-muted">Round 1, statement {i + 1} of {oldSet.length}. How interesting is this?</p>
          <p className="text-lg" aria-live="polite">{oldSet[i]}</p>
          <div className="flex flex-wrap gap-2">
            {["Dull", "A little interesting", "Quite interesting", "Very interesting"].map((l) => (
              <Pill key={l} onClick={interest}>
                {l}
              </Pill>
            ))}
          </div>
        </div>
      )}

      {phase === "two" && (
        <div className="space-y-3">
          <p className="text-sm text-muted">Round 2, statement {i + 1} of {items.length}. How likely is this to be true?</p>
          <p className="text-lg" aria-live="polite">{items[i].text}</p>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5, 6].map((v) => (
              <Pill key={v} onClick={() => truth(v)}>
                {v === 1 ? "1 definitely false" : v === 6 ? "6 definitely true" : String(v)}
              </Pill>
            ))}
          </div>
        </div>
      )}

      {phase === "done" && (
        <div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full"
            role="img"
            aria-label={`Your average truth rating on a 1 to 6 scale: ${oldMean.toFixed(2)} for statements seen in round 1 and ${newMean.toFixed(2)} for new statements.`}
          >
            {[1, 2, 3, 4, 5, 6].map((g) => (
              <g key={g}>
                <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
                <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                  {g}
                </text>
              </g>
            ))}
            {bars.map((b, k) => {
              const bw = 120;
              const x = PAD.l + 60 + k * 220;
              return (
                <g key={b.label}>
                  <rect x={x} y={y(b.v)} width={bw} height={y(1) - y(b.v)} fill={b.col} rx="3" />
                  <text x={x + bw / 2} y={y(b.v) - 6} textAnchor="middle" fontSize="13" fill="currentColor">
                    {b.v.toFixed(2)}
                  </text>
                  <text x={x + bw / 2} y={H - 16} textAnchor="middle" fontSize="12" fill={C.soft}>
                    {b.label}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="mt-2 text-sm">
            Your repetition effect: <strong className="tabular-nums">{diff >= 0 ? "+" : ""}{diff.toFixed(2)}</strong> points on a 6-point scale.{" "}
            {diff > 0.2
              ? "The statements you had seen once got higher truth ratings, which is the direction the research finds."
              : diff < -0.2
                ? "Your new statements got higher ratings. With so few items, that can easily happen by chance."
                : "Almost no difference this time. With so few items, a small real effect can easily be hidden by noise."}
          </p>
          <button type="button" onClick={start} className="mt-2 text-sm text-accent underline underline-offset-2">
            Run it again
          </button>
        </div>
      )}
    </Frame>
  );
}

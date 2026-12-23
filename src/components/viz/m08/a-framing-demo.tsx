"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// A version of Tversky and Kahneman's (1981) disease problem. The wording is a paraphrase.
// The gamble is constructed to have the same expected outcome as the sure option. Original
// figures: 72% chose the sure option when outcomes were framed as lives saved (N = 152),
// 22% when framed as lives lost (N = 155).

type Choice = "sure" | "gamble" | null;

const W = 640;
const H = 200;
const PAD = { l: 44, r: 12, t: 14, b: 40 };

export function FramingDemo() {
  const [gain, setGain] = useState<Choice>(null);
  const [loss, setLoss] = useState<Choice>(null);
  const done = gain !== null && loss !== null;
  const y = (v: number) => PAD.t + (1 - v / 100) * (H - PAD.t - PAD.b);

  const groups = [
    { label: "Framed as lives saved", orig: 72, you: gain === "sure" ? 100 : 0 },
    { label: "Framed as lives lost", orig: 22, you: loss === "sure" ? 100 : 0 },
  ];
  const gw = (W - PAD.l - PAD.r) / 2;
  const bw = 64;

  const pattern =
    gain === loss
      ? "You chose the same kind of option both times. Since the two versions describe identical programmes, that is the consistent answer, and it is easier when you see both versions side by side."
      : gain === "sure"
        ? "You took the sure option when it was described as lives saved and the gamble when it was described as lives lost: the same reversal most people in the original study showed."
        : "You reversed in the opposite direction from the typical pattern: gamble for lives saved, sure option for lives lost.";

  return (
    <Frame
      title="Try it: does the wording change your choice?"
      caption="A paraphrase of the 1981 disease problem. In the original, the two versions were answered by different groups, which hides the trick; seeing both makes it easier to stay consistent. Original figures: 72% chose the sure option in the lives-saved version (152 people) and 22% in the lives-lost version (155 people)."
    >
      <p className="text-sm">A new disease is expected to kill 600 people. You must choose between two programmes.</p>

      <div className="mt-3 rounded-lg border border-line p-4 text-sm">
        <p className="font-semibold">Version 1</p>
        <p className="mt-1">Programme A: 200 people will be saved.</p>
        <p>Programme B: a one-in-three chance that all 600 are saved, and a two-in-three chance that nobody is saved.</p>
        <div className="mt-2 flex gap-2">
          <Pill active={gain === "sure"} onClick={() => setGain("sure")}>
            Choose A
          </Pill>
          <Pill active={gain === "gamble"} onClick={() => setGain("gamble")}>
            Choose B
          </Pill>
        </div>
      </div>

      {gain !== null && (
        <div className="mt-3 rounded-lg border border-line p-4 text-sm">
          <p className="font-semibold">Version 2</p>
          <p className="mt-1">Programme C: 400 people will die.</p>
          <p>Programme D: a one-in-three chance that nobody dies, and a two-in-three chance that all 600 die.</p>
          <div className="mt-2 flex gap-2">
            <Pill active={loss === "sure"} onClick={() => setLoss("sure")}>
              Choose C
            </Pill>
            <Pill active={loss === "gamble"} onClick={() => setLoss("gamble")}>
              Choose D
            </Pill>
          </div>
        </div>
      )}

      {done && (
        <>
          <p className="mt-3 text-sm">
            <strong>A and C are the same programme. B and D are the same gamble.</strong> Out of 600, &quot;200 saved&quot; means &quot;400 die&quot;.
          </p>
          <div className="mt-2 flex flex-wrap gap-4 text-sm">
            <span className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
              Original study: chose the sure option
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
              You
            </span>
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mt-2 w-full"
            role="img"
            aria-label={`Sure option chosen: lives-saved version, original 72%, you ${gain === "sure" ? "chose it" : "did not"}; lives-lost version, original 22%, you ${loss === "sure" ? "chose it" : "did not"}.`}
          >
            {[0, 25, 50, 75, 100].map((g) => (
              <g key={g}>
                <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
                <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                  {g}%
                </text>
              </g>
            ))}
            {groups.map((g, i) => {
              const cx = PAD.l + gw * i + gw / 2;
              return (
                <g key={g.label}>
                  <rect x={cx - bw - 2} y={y(g.orig)} width={bw} height={H - PAD.b - y(g.orig)} rx={3} fill={C.a} />
                  <text x={cx - bw / 2 - 2} y={y(g.orig) - 5} textAnchor="middle" fontSize="12" fill="currentColor">
                    {g.orig}%
                  </text>
                  <rect x={cx + 2} y={y(g.you)} width={bw} height={Math.max(H - PAD.b - y(g.you), 0)} rx={3} fill={C.b} />
                  <text x={cx + bw / 2 + 2} y={(g.you ? y(g.you) : y(0)) - 5} textAnchor="middle" fontSize="12" fill="currentColor">
                    {g.you ? "sure" : "gamble"}
                  </text>
                  <text x={cx} y={H - 16} textAnchor="middle" fontSize="12" fill="currentColor">
                    {g.label}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="mt-2 text-sm" aria-live="polite">
            {pattern}
          </p>
          <button
            type="button"
            className="mt-2 text-sm text-accent underline underline-offset-2"
            onClick={() => {
              setGain(null);
              setLoss(null);
            }}
          >
            Start again
          </button>
        </>
      )}
    </Frame>
  );
}

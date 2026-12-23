"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Matrix = { id: string; prompt: string; inRow: number[]; outRow: number[] };

const range = (a: number, b: number, step: number) => Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step);

// Allocation matrices constructed for this course in the style of the minimal group studies.
// They are not Tajfel's own matrices. Matrix 1 pits "maximum difference" (left) against
// "most for my group" and "most in total" (right). Matrix 2 pits fairness (middle) against
// favouring your own group (right) or the other group (left).
const MATRICES: Matrix[] = [
  { id: "m1", prompt: "Choose one column. The top number goes to a member of your group, the bottom number to a member of the other group.", inRow: range(7, 19, 1), outRow: range(1, 25, 2) },
  { id: "m2", prompt: "Same again with a different set of options.", inRow: range(1, 25, 2), outRow: range(25, 1, -2).slice(0, 13) },
];

function Painting({ seed, label }: { seed: number; label: string }) {
  const shapes = Array.from({ length: 7 }, (_, i) => {
    const k = (seed * 37 + i * 53) % 97;
    return { x: 10 + (k * 7) % 100, y: 10 + (k * 11) % 60, r: 6 + (k % 14), c: [C.a, C.b, C.good, C.bad][(k + i) % 4] };
  });
  return (
    <svg viewBox="0 0 130 90" className="w-full" role="img" aria-label={`Abstract painting ${label}`}>
      <rect x="1" y="1" width="128" height="88" rx="6" fill="none" stroke={C.soft} />
      {shapes.map((s, i) =>
        seed % 2 ? (
          <circle key={i} cx={s.x + 5} cy={s.y + 5} r={s.r} fill={s.c} opacity="0.7" />
        ) : (
          <rect key={i} x={s.x} y={s.y} width={s.r * 1.6} height={s.r * 1.1} fill={s.c} opacity="0.7" transform={`rotate(${(i * 23) % 60 - 30} ${s.x} ${s.y})`} />
        ),
      )}
    </svg>
  );
}

export function MinimalGroupsGame() {
  const [group, setGroup] = useState<"X" | "Y" | null>(null);
  const [picks, setPicks] = useState<(number | null)[]>([null, null]);
  const step = picks.findIndex((p) => p === null);
  const done = group !== null && step === -1;

  const m1 = picks[0] !== null ? { inn: MATRICES[0].inRow[picks[0]], out: MATRICES[0].outRow[picks[0]] } : null;
  const m2 = picks[1] !== null ? { inn: MATRICES[1].inRow[picks[1]], out: MATRICES[1].outRow[picks[1]] } : null;

  function reset() {
    setGroup(null);
    setPicks([null, null]);
  }

  return (
    <Frame
      title="Try it: a minimal groups game"
      caption="A try-it built for this course in the style of the minimal group studies, not their actual materials. The groups are based on nothing that matters, and you never meet anyone. Tajfel and colleagues found that boys in this kind of situation favoured their own group, and that the strongest pull was towards making the difference between the groups as large as possible, even at a cost to their own group's total."
    >
      {group === null ? (
        <div className="text-sm">
          <p>Which of these two abstract paintings do you prefer? Go with your first impression.</p>
          <div className="mt-3 grid max-w-md grid-cols-2 gap-3">
            {(["X", "Y"] as const).map((g, i) => (
              <button key={g} type="button" onClick={() => setGroup(g)} className="rounded-lg border border-line p-2 hover:border-foreground/40">
                <Painting seed={i + 3} label={g} />
                <span className="mt-1 block">Painting {g}</span>
              </button>
            ))}
          </div>
        </div>
      ) : !done ? (
        <div className="text-sm">
          <p>
            You are in the <strong>{group} group</strong> (people who preferred painting {group}). You will now share out points between two people you will never meet. You only know which group each is in. You do not get any points yourself.
          </p>
          <p className="mt-3 font-medium">
            Matrix {step + 1} of 2. {MATRICES[step].prompt}
          </p>
          <div className="mt-2 overflow-x-auto">
            <div className="flex gap-1" role="group" aria-label={`Allocation matrix ${step + 1}`}>
              <div className="flex shrink-0 flex-col justify-around pr-2 text-xs text-muted">
                <span>Your group</span>
                <span>Other group</span>
              </div>
              {MATRICES[step].inRow.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPicks((p) => p.map((x, j) => (j === step ? i : x)))}
                  aria-label={`Your group ${v}, other group ${MATRICES[step].outRow[i]}`}
                  className="flex w-9 shrink-0 flex-col items-center gap-1 rounded-md border border-line py-1 tabular-nums hover:border-foreground/40"
                >
                  <span style={{ color: C.a }}>{v}</span>
                  <span style={{ color: C.b }}>{MATRICES[step].outRow[i]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-sm">
          <p>
            You were in the <strong>{group} group</strong>. Here is what your choices did.
          </p>
          {m1 && (
            <div className="rounded-lg border border-line p-3">
              <p className="font-medium">
                Matrix 1: your group {m1.inn}, other group {m1.out}.
              </p>
              <p className="mt-1 text-muted">
                The far right (19 and 25) gave your group member the most points and the largest total, but the other group even more. The far left (7 and 1) gave your member fewer points, but the biggest lead over the other group.{" "}
                {m1.inn > m1.out
                  ? `You chose a column where your group finished ahead, giving up ${19 - m1.inn} points your member could have had. That is the maximum-difference pull Tajfel found.`
                  : "You chose a column where the other group got at least as much, putting absolute gain or the total ahead of beating them."}
              </p>
            </div>
          )}
          {m2 && (
            <div className="rounded-lg border border-line p-3">
              <p className="font-medium">
                Matrix 2: your group {m2.inn}, other group {m2.out}.
              </p>
              <p className="mt-1 text-muted">
                {m2.inn === m2.out
                  ? "You chose the exactly equal split, ignoring the group labels altogether."
                  : m2.inn > m2.out
                    ? `You favoured your own group by ${m2.inn - m2.out} points, though the groups were based on a painting preference.`
                    : `You gave the other group ${m2.out - m2.inn} more points than your own.`}
              </p>
            </div>
          )}
          <button type="button" className="text-accent underline underline-offset-2" onClick={reset}>
            Play again
          </button>
        </div>
      )}
    </Frame>
  );
}

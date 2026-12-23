"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Cell = { cue: string; outcome: string; learned: boolean };

// Pattern reported by Garcia and Koelling (1966), as described in the module 1 brief.
const CELLS: Cell[] = [
  { cue: "Sweet taste", outcome: "Illness", learned: true },
  { cue: "Sweet taste", outcome: "Shock", learned: false },
  { cue: "Light and sound", outcome: "Illness", learned: false },
  { cue: "Light and sound", outcome: "Shock", learned: true },
];

export function GarciaKoellingGrid() {
  const [guess, setGuess] = useState<(boolean | null)[]>(CELLS.map(() => null));
  const [shown, setShown] = useState(false);
  const ready = guess.every((g) => g !== null);
  const correct = guess.filter((g, i) => g === CELLS[i].learned).length;

  return (
    <Frame
      title="Predict it: which pairings do rats learn?"
      caption="The pattern of results from Garcia and Koelling (1966). Rats met a taste cue (saccharin) and a light-and-sound cue, and then either became ill (from a toxin or X-rays) or received a shock. Which cue did they learn to link with which outcome?"
    >
      <div className="grid grid-cols-[auto_1fr_1fr] gap-2 text-sm">
        <div />
        <p className="text-center font-semibold">followed by illness</p>
        <p className="text-center font-semibold">followed by shock</p>
        {["Sweet taste", "Light and sound"].map((cue) => (
          <div key={cue} className="contents">
            <p className="self-center pr-2 font-semibold">{cue}</p>
            {CELLS.map((c, i) =>
              c.cue !== cue ? null : (
                <div
                  key={i}
                  className="rounded-lg border p-3 text-center"
                  style={{ borderColor: shown ? (c.learned ? C.good : C.bad) : undefined }}
                >
                  <div className="flex justify-center gap-2" role="group" aria-label={`${c.cue} followed by ${c.outcome}: do rats learn it?`}>
                    {[true, false].map((v) => (
                      <button
                        key={String(v)}
                        type="button"
                        aria-pressed={guess[i] === v}
                        disabled={shown}
                        onClick={() => setGuess((g) => g.map((x, j) => (j === i ? v : x)))}
                        className={`rounded-full border px-3 py-1 text-xs ${guess[i] === v ? "border-foreground bg-foreground text-background" : "border-line"}`}
                      >
                        {v ? "Learned" : "Not learned"}
                      </button>
                    ))}
                  </div>
                  {shown && (
                    <p className="mt-2 text-xs font-semibold" style={{ color: c.learned ? C.good : C.bad }}>
                      {c.learned ? "Learned readily" : "Not learned"}
                    </p>
                  )}
                </div>
              ),
            )}
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        {!shown ? (
          <button type="button" disabled={!ready} onClick={() => setShown(true)} className="rounded-lg border border-foreground px-4 py-2 disabled:opacity-40">
            Show the result
          </button>
        ) : (
          <p aria-live="polite">
            You got <strong>{correct}</strong> of 4. If any stimulus could be linked with any outcome, all four should have been learned. Instead rats linked taste with
            illness, and light and sound with shock, but not the other way round.
          </p>
        )}
      </div>
    </Frame>
  );
}

"use client";

import { useState } from "react";
import { C, Frame, rng } from "../shared";

const N = 8;
const SWAPPED = new Set([2, 5, 7]);
const GRID = 5;
const REASONS = ["The shading and colour", "The overall shape", "It looked more balanced", "Just a feeling"];

type Response = { picked: 0 | 1; shown: 0 | 1; answer: string; noticed: boolean };

// Each trial is a pair of similar abstract patterns: B is A with a few cells flipped.
function makePair(trial: number) {
  const rand = rng(1000 + trial * 17);
  const a = Array.from({ length: GRID * GRID }, () => rand() < 0.45);
  const b = [...a];
  let flips = 0;
  while (flips < 7) {
    const i = Math.floor(rand() * a.length);
    if (b[i] === a[i]) {
      b[i] = !a[i];
      flips++;
    }
  }
  const hue = Math.floor(rand() * 360);
  return { cells: [a, b], hue };
}

const PAIRS = Array.from({ length: N }, (_, i) => makePair(i));

function Pattern({ cells, hue, label, size = 140 }: { cells: boolean[]; hue: number; label: string; size?: number }) {
  const s = 100 / GRID;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={label}>
      <rect x="0" y="0" width="100" height="100" fill="none" stroke={C.grid} />
      {cells.map((on, i) =>
        on ? (
          <rect
            key={i}
            x={(i % GRID) * s + 2}
            y={Math.floor(i / GRID) * s + 2}
            width={s - 4}
            height={s - 4}
            rx="3"
            fill={`hsl(${hue} 60% ${40 + ((i * 7) % 25)}%)`}
          />
        ) : null,
      )}
    </svg>
  );
}

export function IntrospectionChoiceBlindness() {
  const [trial, setTrial] = useState(0);
  const [stage, setStage] = useState<"choose" | "justify" | "done">("choose");
  const [picked, setPicked] = useState<0 | 1>(0);
  const [responses, setResponses] = useState<Response[]>([]);

  const pair = PAIRS[Math.min(trial, N - 1)];
  const shown: 0 | 1 = SWAPPED.has(trial) ? (picked === 0 ? 1 : 0) : picked;

  function choose(side: 0 | 1) {
    setPicked(side);
    setStage("justify");
  }

  function answer(text: string, noticed: boolean) {
    setResponses((r) => [...r, { picked, shown, answer: text, noticed }]);
    if (trial + 1 >= N) setStage("done");
    else {
      setTrial(trial + 1);
      setStage("choose");
    }
  }

  function restart() {
    setTrial(0);
    setStage("choose");
    setResponses([]);
  }

  const swapResults = responses.map((r, i) => ({ ...r, i })).filter((r) => SWAPPED.has(r.i));
  const detected = swapResults.filter((r) => r.noticed).length;
  const justified = swapResults.length - detected;
  const falseAlarms = responses.filter((r, i) => !SWAPPED.has(i) && r.noticed).length;

  return (
    <Frame
      title="Try it: a choice-blindness walkthrough"
      caption="A walkthrough of the procedure, not a replication. The original study used photographs of faces and a card swap done by sleight of hand. Here the patterns are made up, the swap happens on screen, and you already know this lesson is about missing things, all of which change how likely you are to notice."
    >
      {stage === "choose" && (
        <div className="text-sm">
          <p>
            Pair {trial + 1} of {N}. Which pattern do you find more attractive? Look for a moment, then choose.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-6">
            {[0, 1].map((side) => (
              <button
                key={side}
                type="button"
                onClick={() => choose(side as 0 | 1)}
                className="rounded-lg border border-line p-2 hover:border-foreground/40"
                aria-label={`Choose the ${side === 0 ? "left" : "right"} pattern`}
              >
                <Pattern cells={pair.cells[side]} hue={pair.hue} label={`${side === 0 ? "Left" : "Right"} pattern of pair ${trial + 1}`} />
                <span className="mt-1 block text-muted">{side === 0 ? "Left" : "Right"}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {stage === "justify" && (
        <div className="text-sm">
          <p>Here is the pattern you chose. What made you prefer it?</p>
          <div className="mt-3 flex justify-center">
            <Pattern cells={pair.cells[shown]} hue={pair.hue} label={`The pattern presented as your choice for pair ${trial + 1}`} />
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {REASONS.map((r) => (
              <button key={r} type="button" onClick={() => answer(r, false)} className="rounded-full border border-line px-3 py-1 hover:border-foreground/40">
                {r}
              </button>
            ))}
          </div>
          <div className="mt-3 text-center">
            <button type="button" onClick={() => answer("Said it was not my choice", true)} className="text-accent underline underline-offset-2">
              Wait, that is not the one I chose
            </button>
          </div>
        </div>
      )}

      {stage === "done" && (
        <div className="text-sm">
          <p>
            <strong>The reveal.</strong> On pairs 3, 6 and 8 you were shown the pattern you did <em>not</em> choose. You flagged{" "}
            <strong className="tabular-nums">{detected}</strong> of those 3 swaps
            {justified > 0 && (
              <>
                , and gave a reason for the unchosen pattern <strong className="tabular-nums">{justified}</strong> time{justified === 1 ? "" : "s"}
              </>
            )}
            .{falseAlarms > 0 && ` You also flagged ${falseAlarms} pair${falseAlarms === 1 ? "" : "s"} that had not been swapped.`}
          </p>
          <ul className="mt-3 space-y-3">
            {swapResults.map((r) => (
              <li key={r.i} className="flex flex-wrap items-center gap-4">
                <span className="w-16 text-muted">Pair {r.i + 1}</span>
                <span className="flex flex-col items-center">
                  <Pattern cells={PAIRS[r.i].cells[r.picked]} hue={PAIRS[r.i].hue} label={`Pair ${r.i + 1}: the pattern you chose`} size={70} />
                  <span className="text-muted">you chose</span>
                </span>
                <span className="flex flex-col items-center">
                  <Pattern cells={PAIRS[r.i].cells[r.shown]} hue={PAIRS[r.i].hue} label={`Pair ${r.i + 1}: the pattern you were shown`} size={70} />
                  <span className="text-muted">you were shown</span>
                </span>
                <span className="flex-1">{r.noticed ? "You spotted the swap." : `Your reason: "${r.answer}"`}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-muted">
            If you gave a reason for a pattern you never picked, notice that the reason probably felt just as genuine as your other reasons. That is the point of the original study.
          </p>
          <button type="button" className="mt-2 text-accent underline underline-offset-2" onClick={restart}>
            Start again
          </button>
        </div>
      )}
    </Frame>
  );
}

"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, pct, rng } from "../shared";

// Illustrative model: a "reader" makes vague guesses, a share of which happen to hit.
// Afterwards, the listener remembers most hits and few misses. The memory rates are
// invented to show the logic of keeping a full tally; they are not measured values.
const REMEMBER_HIT = 0.9;
const REMEMBER_MISS = 0.2;

export function HitTally() {
  const [guesses, setGuesses] = useState(30);
  const [hitRate, setHitRate] = useState(0.3);
  const [seed, setSeed] = useState(3);
  const [view, setView] = useState<"memory" | "tally">("memory");

  const items = useMemo(() => {
    const rand = rng(seed);
    return Array.from({ length: guesses }, () => {
      const hit = rand() < hitRate;
      const remembered = rand() < (hit ? REMEMBER_HIT : REMEMBER_MISS);
      return { hit, remembered };
    });
  }, [guesses, hitRate, seed]);

  const hits = items.filter((i) => i.hit).length;
  const rem = items.filter((i) => i.remembered);
  const remHits = rem.filter((i) => i.hit).length;
  const trueRate = guesses ? hits / guesses : 0;
  const memRate = rem.length ? remHits / rem.length : 0;

  const cols = 10;
  const cell = 56;
  const rows = Math.ceil(guesses / cols);
  const W = cols * cell;
  const H = rows * cell;

  return (
    <Frame
      title="What you remember versus what happened"
      caption="An illustrative model, not data: the memory rates are made up. It shows why the protection rule is to ask for a full tally of hits and misses, rather than trusting your memory of a reading."
    >
      <div className="space-y-2">
        <Slider label="Guesses in the reading" value={guesses} min={10} max={50} step={5} onChange={setGuesses} />
        <Slider label="Share of guesses that hit" value={hitRate} min={0.1} max={0.6} step={0.05} onChange={setHitRate} format={(v) => pct(v)} />
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <Pill active={view === "memory"} onClick={() => setView("memory")}>
          What you remember afterwards
        </Pill>
        <Pill active={view === "tally"} onClick={() => setView("tally")}>
          The full tally
        </Pill>
        <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded-full border border-line px-3 py-1 text-sm hover:border-foreground/40">
          New reading
        </button>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={
          view === "tally"
            ? `Full tally: ${hits} hits out of ${guesses} guesses, ${pct(trueRate)}.`
            : `Remembered: ${remHits} hits out of ${rem.length} remembered guesses, ${pct(memRate)}.`
        }
      >
        {items.map((it, i) => {
          const x = (i % cols) * cell + 4;
          const y = Math.floor(i / cols) * cell + 4;
          const faded = view === "memory" && !it.remembered;
          return (
            <g key={i} opacity={faded ? 0.08 : 1} style={{ transition: "opacity 400ms" }}>
              <rect x={x} y={y} width={cell - 8} height={cell - 8} rx={6} fill={it.hit ? C.good : C.grid} stroke={it.hit ? "none" : C.soft} />
              <text x={x + (cell - 8) / 2} y={y + (cell - 8) / 2 + 5} textAnchor="middle" fontSize="14" fill={it.hit ? "#fff" : C.soft}>
                {it.hit ? "hit" : "miss"}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
        <p>
          Actual hit rate: <strong className="tabular-nums">{pct(trueRate)}</strong>
          <span className="text-muted">
            {" "}
            ({hits} of {guesses})
          </span>
        </p>
        <p>
          Hit rate as remembered: <strong className="tabular-nums">{pct(memRate)}</strong>
          <span className="text-muted">
            {" "}
            ({remHits} of {rem.length})
          </span>
        </p>
      </div>
    </Frame>
  );
}

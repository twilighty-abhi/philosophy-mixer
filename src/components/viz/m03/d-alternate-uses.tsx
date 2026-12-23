"use client";

import { useEffect, useState } from "react";
import { C, Frame, Pill } from "../shared";

const LIMIT = 120;
const W = 640;
const H = 200;
const PAD = { l: 120, r: 40, t: 16, b: 16 };

type Idea = { text: string; rating: 1 | 2 | 3; best: boolean };

const RATING_LABEL: Record<number, string> = {
  1: "Common",
  2: "Somewhat unusual",
  3: "Rare and still works",
};

// Two invented respondents, used only to show how the two scoring rules behave.
const EXAMPLES: { name: string; ideas: Idea[] }[] = [
  {
    name: "Invented A: many ordinary ideas",
    ideas: Array.from({ length: 10 }, (_, i) => ({ text: `idea ${i + 1}`, rating: 1 as const, best: i < 2 })).map((d, i) =>
      i === 0 ? { ...d, rating: 2 as const } : d,
    ),
  },
  {
    name: "Invented B: a few unusual ideas",
    ideas: [
      { text: "pigment", rating: 3, best: true },
      { text: "bed warmer", rating: 3, best: true },
      { text: "ant bridge", rating: 2, best: false },
    ],
  },
];

function scores(ideas: Idea[]) {
  const sum = ideas.reduce((s, d) => s + d.rating, 0);
  const best = ideas.filter((d) => d.best);
  const topTwo = best.length ? best.reduce((s, d) => s + d.rating, 0) / best.length : 0;
  return { fluency: ideas.length, sum, topTwo };
}

export function CreativityAlternateUses() {
  const [left, setLeft] = useState(LIMIT);
  const [running, setRunning] = useState(false);
  const [draft, setDraft] = useState("");
  const [ideas, setIdeas] = useState<Idea[]>([]);

  useEffect(() => {
    if (!running || left <= 0) return;
    const id = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(id);
  }, [running, left]);

  const timeUp = left <= 0;
  const canType = running && !timeUp;

  function add() {
    const t = draft.trim();
    if (!t || !canType) return;
    setIdeas((xs) => [...xs, { text: t, rating: 1, best: false }]);
    setDraft("");
  }

  function setRating(i: number, r: 1 | 2 | 3) {
    setIdeas((xs) => xs.map((d, j) => (j === i ? { ...d, rating: r } : d)));
  }

  function toggleBest(i: number) {
    setIdeas((xs) => {
      const picked = xs.filter((d) => d.best).length;
      return xs.map((d, j) => {
        if (j !== i) return d;
        if (!d.best && picked >= 2) return d;
        return { ...d, best: !d.best };
      });
    });
  }

  function reset() {
    setIdeas([]);
    setDraft("");
    setLeft(LIMIT);
    setRunning(false);
  }

  const rows = [{ name: "You", ideas }, ...EXAMPLES].map((r) => ({ name: r.name, ...scores(r.ideas) }));
  const maxSum = Math.max(10, ...rows.map((r) => r.sum));
  const rowH = (H - PAD.t - PAD.b) / rows.length;
  const half = (W - PAD.l - PAD.r) / 2 - 10;
  const xSum = (v: number) => PAD.l + (v / maxSum) * half;
  const x2 = PAD.l + half + 20;
  const xTop = (v: number) => x2 + (v / 3) * half;
  const mins = Math.floor(left / 60);
  const secs = String(left % 60).padStart(2, "0");

  return (
    <Frame
      title="Try it: uses for a brick, scored two ways"
      caption="Your ratings are self-ratings, not a validated score. The two comparison respondents are invented to show the scoring problem: adding up originality rewards whoever writes the most, while rating only the best two ideas does not. Silvia and colleagues (2008) found the top-two method gave more reliable and valid scores."
    >
      <div className="flex flex-wrap items-center gap-3 text-sm">
        {!running && !timeUp && (
          <button type="button" className="rounded-full border border-foreground bg-foreground px-3 py-1 text-background" onClick={() => setRunning(true)}>
            Start the 2-minute timer
          </button>
        )}
        <span className="font-mono tabular-nums" aria-live="polite">
          {timeUp ? "Time is up" : `${mins}:${secs} left`}
        </span>
        <button type="button" className="text-accent underline underline-offset-2" onClick={reset}>
          Reset
        </button>
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          add();
        }}
      >
        <label className="sr-only" htmlFor="aut-input">
          A use for a brick
        </label>
        <input
          id="aut-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          disabled={!canType}
          placeholder={canType ? "Type a use for a brick and press Enter" : timeUp ? "Time is up: now rate your ideas below" : "Press start first"}
          className="min-w-0 flex-1 rounded-lg border border-line bg-transparent px-3 py-1.5 text-sm disabled:opacity-60"
        />
        <button type="submit" disabled={!canType} className="rounded-lg border border-line px-3 py-1.5 text-sm disabled:opacity-50">
          Add
        </button>
      </form>

      {ideas.length > 0 && (
        <div className="mt-3 text-sm">
          <p className="text-muted">
            {timeUp ? "Rate each idea, then tick your best two." : "Keep going. You can rate them when the timer ends."}
          </p>
          <ul className="mt-2 space-y-1.5">
            {ideas.map((d, i) => (
              <li key={i} className="flex flex-wrap items-center gap-2">
                <span className="min-w-32 flex-1">{d.text}</span>
                <label className="flex items-center gap-1 text-muted">
                  <span className="sr-only">Originality of {d.text}</span>
                  <select
                    value={d.rating}
                    onChange={(e) => setRating(i, Number(e.target.value) as 1 | 2 | 3)}
                    className="rounded border border-line bg-transparent px-1 py-0.5"
                  >
                    {[1, 2, 3].map((r) => (
                      <option key={r} value={r}>
                        {r}: {RATING_LABEL[r]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex items-center gap-1">
                  <input type="checkbox" checked={d.best} onChange={() => toggleBest(i)} />
                  best two
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`Scores compared. ${rows.map((r) => `${r.name}: ${r.fluency} ideas, summed originality ${r.sum}, top-two average ${r.topTwo.toFixed(1)}`).join(". ")}.`}
      >
        <text x={PAD.l} y={PAD.t - 4} fontSize="11" fill={C.soft}>
          Summed originality (rewards quantity)
        </text>
        <text x={x2} y={PAD.t - 4} fontSize="11" fill={C.soft}>
          Average of best two (1 to 3)
        </text>
        {rows.map((r, i) => {
          const yc = PAD.t + i * rowH + rowH / 2;
          return (
            <g key={r.name}>
              <text x={PAD.l - 8} y={yc + 4} textAnchor="end" fontSize="11" fill="currentColor">
                {i === 0 ? "You" : i === 1 ? "Invented A" : "Invented B"}
              </text>
              <line x1={PAD.l} x2={PAD.l + half} y1={yc} y2={yc} stroke={C.grid} />
              <rect x={PAD.l} y={yc - 10} width={Math.max(0, xSum(r.sum) - PAD.l)} height="20" fill={C.b} rx="3" />
              <text x={xSum(r.sum) + 4} y={yc + 4} fontSize="11" fill={C.soft}>
                {r.sum}
              </text>
              <line x1={x2} x2={x2 + half} y1={yc} y2={yc} stroke={C.grid} />
              <rect x={x2} y={yc - 10} width={Math.max(0, xTop(r.topTwo) - x2)} height="20" fill={C.a} rx="3" />
              <text x={xTop(r.topTwo) + 4} y={yc + 4} fontSize="11" fill={C.soft}>
                {r.topTwo ? r.topTwo.toFixed(1) : "-"}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2 text-sm">
        <Pill active={false} onClick={() => setIdeas((xs) => xs.map((d) => ({ ...d, best: false })))}>
          Clear best-two ticks
        </Pill>
        <span className="self-center text-muted">Fluency (number of ideas): you {ideas.length}, A 10, B 3.</span>
      </div>
    </Frame>
  );
}

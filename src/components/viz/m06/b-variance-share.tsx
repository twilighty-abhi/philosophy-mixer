"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Item = { label: string; percent: number; note?: string };

// A grid of 1,000 cells. Each cell is 0.1% of the differences between people.
// Shows what share of the variation a number accounts for. Values come from the lesson.
const COLS = 50;
const ROWS = 20;
const CELL = 12;

export function VarianceShare({
  title = "How much of the variation is that?",
  caption,
  items,
}: {
  title?: string;
  caption?: string;
  items: Item[];
}) {
  const [i, setI] = useState(0);
  const item = items[Math.min(i, items.length - 1)];
  const filled = Math.round(item.percent * 10);
  const W = COLS * CELL;
  const H = ROWS * CELL;
  return (
    <Frame title={title} caption={caption}>
      {items.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {items.map((it, k) => (
            <Pill key={it.label} active={k === i} onClick={() => setI(k)}>
              {it.label}
            </Pill>
          ))}
        </div>
      )}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${item.label}: ${item.percent}% of the variation, shown as ${filled} coloured squares out of 1,000.`}
      >
        {Array.from({ length: COLS * ROWS }, (_, k) => {
          const col = k % COLS;
          const row = Math.floor(k / COLS);
          return (
            <rect
              key={k}
              x={col * CELL + 1}
              y={row * CELL + 1}
              width={CELL - 2}
              height={CELL - 2}
              rx={2}
              fill={k < filled ? C.b : C.grid}
              style={{ transition: "fill 250ms ease" }}
            />
          );
        })}
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        <strong className="tabular-nums">{item.percent}%</strong> of the variation: {filled} of 1,000 squares.
        {item.note && <span className="text-muted"> {item.note}</span>}
      </p>
    </Frame>
  );
}

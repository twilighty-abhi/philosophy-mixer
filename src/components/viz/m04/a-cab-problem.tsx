"use client";

import { useState } from "react";
import { C, Frame, Slider, pct } from "../shared";

// The cab problem as 100 cabs. Each cab is coloured by its true colour; a thick ring marks the
// cabs the witness would call "blue". The answer is the share of ringed cabs that are really blue.

const BLUE = C.a;
const GREEN = C.good;

export function CabProblem() {
  const [base, setBase] = useState(15);
  const [acc, setAcc] = useState(80);

  const blue = base;
  const green = 100 - base;
  const blueHit = Math.round((blue * acc) / 100);
  const greenFalse = Math.round((green * (100 - acc)) / 100);
  const exact = (base * acc) / (base * acc + (100 - base) * (100 - acc));

  // Order the cabs so the groups sit together: blue called blue, blue called green, green called blue, green called green.
  const cabs: { blue: boolean; calledBlue: boolean }[] = [];
  for (let i = 0; i < blue; i++) cabs.push({ blue: true, calledBlue: i < blueHit });
  for (let i = 0; i < green; i++) cabs.push({ blue: false, calledBlue: i < greenFalse });

  const cell = 30;
  const W = cell * 10 + 4;

  return (
    <Frame
      title="The cab problem as 100 cabs"
      caption="A worked calculation, not data from a study. With the original numbers (15% blue cabs, a witness who is right 80% of the time), the witness calls 29 cabs blue and only 12 of those really are."
    >
      <div className="space-y-2">
        <Slider label="Blue cabs in the city" value={base} min={1} max={50} step={1} onChange={setBase} format={(v) => `${v}%`} />
        <Slider label="Witness accuracy" value={acc} min={50} max={100} step={1} onChange={setAcc} format={(v) => `${v}%`} />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
        <svg
          viewBox={`0 0 ${W} ${W}`}
          className="w-full max-w-72"
          role="img"
          aria-label={`100 cabs: ${blue} blue and ${green} green. The witness calls ${blueHit + greenFalse} cabs blue, of which ${blueHit} really are blue.`}
        >
          {cabs.map((c, i) => {
            const x = 2 + (i % 10) * cell;
            const y = 2 + Math.floor(i / 10) * cell;
            return (
              <rect
                key={i}
                x={x + 4}
                y={y + 7}
                width={cell - 8}
                height={cell - 14}
                rx={4}
                fill={c.blue ? BLUE : GREEN}
                fillOpacity={c.calledBlue ? 0.9 : 0.3}
                stroke={c.calledBlue ? "currentColor" : "none"}
                strokeWidth={2.5}
              />
            );
          })}
        </svg>
        <div className="space-y-2 text-sm">
          <p className="flex items-center gap-2">
            <span className="inline-block h-3 w-4 rounded-sm" style={{ background: BLUE }} /> blue cab
            <span className="ml-3 inline-block h-3 w-4 rounded-sm" style={{ background: GREEN }} /> green cab
          </p>
          <p className="text-muted">Outlined cabs are the ones the witness would call blue.</p>
          <p>
            Blue cabs called blue: <strong className="tabular-nums">{blueHit}</strong>
            <br />
            Green cabs wrongly called blue: <strong className="tabular-nums">{greenFalse}</strong>
          </p>
          <p aria-live="polite">
            When the witness says &ldquo;blue&rdquo;, the cab really is blue{" "}
            <strong className="tabular-nums">{pct(exact)}</strong> of the time, not {acc}%.
          </p>
        </div>
      </div>
    </Frame>
  );
}

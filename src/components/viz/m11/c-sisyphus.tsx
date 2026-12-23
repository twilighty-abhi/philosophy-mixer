"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

const FRAMES: Record<string, { label: string; text: string; camus: string }> = {
  toil: {
    label: "Pure toil",
    text: "\"Again. It will roll down again. Nothing I do here means anything.\"",
    camus: "Despair: the task is seen clearly, but only as a punishment. Camus rejects despair as an answer.",
  },
  reward: {
    label: "Hope of a reward",
    text: "\"If I push enough times, perhaps the gods will release me, or the stone will stay at the top.\"",
    camus: "Hope: the meaning is placed somewhere outside the task. Camus rejects this kind of hope as an escape from the absurd.",
  },
  chosen: {
    label: "Owning the struggle",
    text: "\"This rock is my task. I know it will roll down. I go back down to it anyway, and the effort is mine.\"",
    camus: "Revolt: no hidden reward, no illusion, and the struggle owned. This is the Sisyphus Camus asks us to imagine happy.",
  },
};

const W = 600;
const H = 220;
const STEPS = 5;
// Slope from bottom-left (60, 190) to top-right (520, 50).
const at = (t: number) => ({ x: 60 + t * 460, y: 190 - t * 140 });

export function Sisyphus() {
  const [frame, setFrame] = useState("toil");
  const [pos, setPos] = useState(0);
  const [climbs, setClimbs] = useState(0);
  const atTop = pos >= STEPS;
  const p = at(pos / STEPS);
  const f = FRAMES[frame];

  function push() {
    if (atTop) {
      setPos(0);
      return;
    }
    const next = pos + 1;
    setPos(next);
    if (next >= STEPS) setClimbs((c) => c + 1);
  }

  return (
    <Frame
      title="Sisyphus: the same task, three ways of carrying it"
      caption="An illustration of Camus's reading of the myth. The task never changes: only how Sisyphus takes it."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(FRAMES).map(([k, v]) => (
          <Pill key={k} active={frame === k} onClick={() => setFrame(k)}>
            {v.label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Sisyphus and the boulder, ${atTop ? "at the top, about to roll back down" : `step ${pos} of ${STEPS} up the hill`}. Ascents so far: ${climbs}. Frame: ${f.label}.`}
      >
        <polygon points={`40,200 540,200 540,${at(1).y + 14} ${at(0).x - 20},${at(0).y + 14}`} fill={C.grid} />
        <line x1={at(0).x - 20} y1={at(0).y + 14} x2={540} y2={at(1).y + 14} stroke={C.soft} strokeWidth={2} />
        <g style={{ transform: `translate(${p.x}px, ${p.y}px)` }} className="transition-transform duration-500 motion-reduce:transition-none">
          <circle cx={0} cy={-8} r={20} fill={C.soft} />
          <circle cx={-34} cy={-4} r={6} fill="currentColor" />
          <line x1={-34} y1={2} x2={-26} y2={22} stroke="currentColor" strokeWidth={3} />
          <line x1={-30} y1={8} x2={-18} y2={-2} stroke="currentColor" strokeWidth={3} />
          <line x1={-26} y1={22} x2={-38} y2={34} stroke="currentColor" strokeWidth={3} />
        </g>
        {atTop && (
          <text x={W / 2} y={30} textAnchor="middle" fontSize="13" fill={C.bad}>
            At the top. It will roll back down.
          </text>
        )}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
        <button type="button" className="rounded-full border border-line px-3 py-1 hover:border-foreground/40" onClick={push}>
          {atTop ? "Let it roll, and walk back down" : "Push"}
        </button>
        <span className="text-muted">Ascents: {climbs}</span>
      </div>
      <div className="mt-3 space-y-1 text-sm" aria-live="polite">
        <p>
          <em>{f.text}</em>
        </p>
        <p className="text-muted">{f.camus}</p>
      </div>
    </Frame>
  );
}

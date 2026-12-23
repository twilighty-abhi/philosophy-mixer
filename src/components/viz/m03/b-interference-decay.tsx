"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, pct } from "../shared";

const W = 640;
const H = 300;

// Illustrative model, not fitted to data. It shows what each theory predicts for
// recall of list A, given what happens before and after it is learned.
// Decay: recall depends only on time since learning.
// Interference: recall depends on competing material (before = proactive,
// after = retroactive) and, more weakly, on ordinary waking activity.
function decayPrediction(hours: number) {
  return Math.exp(-hours / 30);
}

function interferencePrediction(before: number, after: number, hours: number, asleep: boolean) {
  const everyday = (asleep ? 0.004 : 0.03) * hours;
  return 1 / (1 + 0.22 * before + 0.35 * after + everyday);
}

export function InterferenceDecay() {
  const [before, setBefore] = useState(0);
  const [after, setAfter] = useState(0);
  const [hours, setHours] = useState(8);
  const [asleep, setAsleep] = useState(false);

  const d = decayPrediction(hours);
  const i = interferencePrediction(before, after, hours, asleep);

  // Timeline layout
  const tl = { x0: 30, x1: W - 30, y: 40 };
  const blocks: { label: string; kind: "before" | "a" | "gap" | "after" | "test" }[] = [];
  for (let k = 0; k < before; k++) blocks.push({ label: `B${k + 1}`, kind: "before" });
  blocks.push({ label: "List A", kind: "a" });
  blocks.push({ label: `${hours} h ${asleep ? "asleep" : "awake"}`, kind: "gap" });
  for (let k = 0; k < after; k++) blocks.push({ label: `C${k + 1}`, kind: "after" });
  blocks.push({ label: "Test A", kind: "test" });
  const weights = blocks.map((b) => (b.kind === "gap" ? 3 : b.kind === "a" || b.kind === "test" ? 1.4 : 0.9));
  const total = weights.reduce((s, w) => s + w, 0);
  const unitW = (tl.x1 - tl.x0) / total;
  let cursor = tl.x0;
  const placed = blocks.map((b, k) => {
    const w = weights[k] * unitW;
    const out = { ...b, x: cursor, w };
    cursor += w;
    return out;
  });
  const fill = (k: string) =>
    k === "a" ? C.a : k === "test" ? C.good : k === "gap" ? (asleep ? "color-mix(in oklab, #6366f1 30%, transparent)" : C.grid) : C.b;

  // Bars
  const barTop = 110;
  const barBottom = H - 40;
  const barH = barBottom - barTop;
  const bars = [
    { label: "Decay theory predicts", v: d, colour: C.soft },
    { label: "Interference theory predicts", v: i, colour: C.a },
  ];

  return (
    <Frame
      title="Try it: decay or interference?"
      caption="An illustrative model, not real data. The two theories make the same prediction in many situations. They come apart when time is held fixed and what happens in that time changes, for example asleep versus awake, or learning other lists."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={!asleep} onClick={() => setAsleep(false)}>
          Gap spent awake
        </Pill>
        <Pill active={asleep} onClick={() => setAsleep(true)}>
          Gap spent asleep
        </Pill>
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Hours until the test" value={hours} min={1} max={24} step={1} onChange={setHours} format={(v) => `${v} h`} />
        <Slider label="Other lists learned before A" value={before} min={0} max={4} step={1} onChange={setBefore} />
        <Slider label="Other lists learned after A" value={after} min={0} max={4} step={1} onChange={setAfter} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Timeline: ${before} other lists before list A, ${hours} hours ${asleep ? "asleep" : "awake"}, ${after} other lists after. Decay theory predicts ${pct(d)} recall of list A; interference theory predicts ${pct(i)}.`}
      >
        <text x={tl.x0} y={18} fontSize="12" fill={C.soft}>
          What happens, in order
        </text>
        {placed.map((b, k) => (
          <g key={k}>
            <rect x={b.x + 2} y={tl.y - 14} width={b.w - 4} height={28} rx="5" fill={fill(b.kind)} opacity={b.kind === "gap" ? 1 : 0.85} />
            <text
              x={b.x + b.w / 2}
              y={tl.y + 4}
              textAnchor="middle"
              fontSize="11"
              fill={b.kind === "gap" ? "currentColor" : "#fff"}
            >
              {b.label}
            </text>
          </g>
        ))}
        <text x={tl.x0} y={tl.y + 34} fontSize="11" fill={C.soft}>
          B = learned before A (can cause proactive interference). C = learned after A (can cause retroactive interference).
        </text>
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={70} x2={W - 30} y1={barBottom - g * barH} y2={barBottom - g * barH} stroke={C.grid} />
            <text x={62} y={barBottom - g * barH + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {pct(g)}
            </text>
          </g>
        ))}
        <text x={20} y={barTop - 8} fontSize="11" fill={C.soft}>
          Predicted recall of list A
        </text>
        {bars.map((b, k) => {
          const cx = 70 + ((W - 100) / 2) * k + (W - 100) / 4;
          const bw = 110;
          return (
            <g key={b.label}>
              <rect x={cx - bw / 2} y={barBottom - b.v * barH} width={bw} height={b.v * barH} rx="4" fill={b.colour} />
              <text x={cx} y={barBottom - b.v * barH - 6} textAnchor="middle" fontSize="13" fill="currentColor">
                {pct(b.v)}
              </text>
              <text x={cx} y={barBottom + 18} textAnchor="middle" fontSize="12" fill="currentColor">
                {b.label}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-sm">
        {before === 0 && after === 0
          ? "Add other lists before or after A. Decay theory does not care what you learned; only the clock matters."
          : "Decay theory's bar has not moved, because the time is the same. Interference theory's bar drops, because the other memories compete with A."}{" "}
        {asleep
          ? "Asleep, there is little new input to compete, so interference theory predicts better recall than the same hours awake."
          : "Switch the gap to asleep: same hours, so decay predicts no change."}
      </p>
    </Frame>
  );
}

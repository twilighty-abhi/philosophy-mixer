"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Arithmetic of a polythetic rule ("at least five of nine criteria", the example in the w5-l3 brief).
// Criteria are numbered, not named: this shows how the counting rule works, not real diagnostic criteria.
const N = 9;
const NEED = 5;

function choose(n: number, k: number) {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
}

const PRESETS: Record<string, { label: string; a: number[]; b: number[] }> = {
  min: { label: "Least overlap", a: [0, 1, 2, 3, 4], b: [4, 5, 6, 7, 8] },
  some: { label: "Some overlap", a: [0, 1, 2, 3, 4], b: [2, 3, 4, 5, 6] },
  same: { label: "Identical", a: [0, 1, 2, 3, 4], b: [0, 1, 2, 3, 4] },
};

const W = 640;
const H = 150;

export function PersonalityCriteriaOverlap() {
  const [a, setA] = useState<number[]>(PRESETS.min.a);
  const [b, setB] = useState<number[]>(PRESETS.min.b);
  const [preset, setPreset] = useState("min");

  const shared = a.filter((i) => b.includes(i)).length;
  const aMeets = a.length >= NEED;
  const bMeets = b.length >= NEED;

  function toggle(who: "a" | "b", i: number) {
    const set = who === "a" ? setA : setB;
    set((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i].sort((p, q) => p - q)));
    setPreset("custom");
  }

  const colW = (W - 120) / N;
  const cx = (i: number) => 110 + colW * i + colW / 2;

  return (
    <Frame
      title="Try it: same label, different people"
      caption={`An illustration of the counting rule, not real criteria. With a rule of at least ${NEED} of ${N} criteria there are ${choose(N, NEED)} different ways to meet exactly five, and two people who both qualify can share as few as one criterion.`}
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(PRESETS).map(([k, p]) => (
          <Pill
            key={k}
            active={preset === k}
            onClick={() => {
              setA(p.a);
              setB(p.b);
              setPreset(k);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Person A has ${a.length} of 9 criteria (${aMeets ? "meets" : "does not meet"} the threshold). Person B has ${b.length} (${bMeets ? "meets" : "does not meet"}). They share ${shared}.`}
      >
        {Array.from({ length: N }, (_, i) => {
          const both = a.includes(i) && b.includes(i);
          return (
            <g key={i}>
              {both && <rect x={cx(i) - colW / 2 + 3} y={14} width={colW - 6} height={96} rx="8" fill={C.grid} />}
              <text x={cx(i)} y={H - 16} textAnchor="middle" fontSize="12" fill={C.soft}>
                {i + 1}
              </text>
              <circle cx={cx(i)} cy={40} r="13" fill={a.includes(i) ? C.a : "none"} stroke={C.a} strokeWidth="1.5" />
              <circle cx={cx(i)} cy={86} r="13" fill={b.includes(i) ? C.b : "none"} stroke={C.b} strokeWidth="1.5" />
            </g>
          );
        })}
        <text x={10} y={44} fontSize="13" fill="currentColor">
          Person A
        </text>
        <text x={10} y={90} fontSize="13" fill="currentColor">
          Person B
        </text>
        <text x={10} y={H - 16} fontSize="12" fill={C.soft}>
          Criterion
        </text>
      </svg>
      <div className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
        {(["a", "b"] as const).map((who) => {
          const s = who === "a" ? a : b;
          return (
            <div key={who}>
              <p className="mb-1 text-muted">Person {who.toUpperCase()}: click criteria to toggle</p>
              <div className="flex flex-wrap gap-1">
                {Array.from({ length: N }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={s.includes(i)}
                    aria-label={`Person ${who.toUpperCase()}, criterion ${i + 1}`}
                    onClick={() => toggle(who, i)}
                    className={`h-8 w-8 rounded-md border text-xs ${s.includes(i) ? "border-foreground bg-foreground text-background" : "border-line"}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-sm" aria-live="polite">
        A: {a.length} of {N} ({aMeets ? "meets the threshold" : "below the threshold"}). B: {b.length} of {N} (
        {bMeets ? "meets the threshold" : "below the threshold"}). Shared criteria: <strong className="tabular-nums">{shared}</strong>.
        {aMeets && bMeets && shared <= 2 ? " Same label, very different pictures." : ""}
        {a.length === NEED - 1 || b.length === NEED - 1 ? " One criterion short: under a category system, no diagnosis, though the person may be struggling almost as much." : ""}
      </p>
    </Frame>
  );
}

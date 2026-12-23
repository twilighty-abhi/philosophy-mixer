"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill } from "../shared";

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

function allSequences(n: number) {
  const out: string[] = [];
  for (let k = 0; k < 2 ** n; k++) {
    let s = "";
    for (let i = n - 1; i >= 0; i--) s += (k >> i) & 1 ? "T" : "H";
    out.push(s);
  }
  return out;
}

function afterHeads(s: string) {
  let after = 0;
  let heads = 0;
  for (let i = 0; i < s.length - 1; i++) {
    if (s[i] === "H") {
      after++;
      if (s[i + 1] === "H") heads++;
    }
  }
  return { after, heads };
}

/**
 * The streak-selection bias behind Miller and Sanjurjo (2018). For every possible sequence of
 * fair flips, take the share of flips after a head that are heads, then average across sequences.
 */
export function StreakSelectionBias({ title = "Try it: what follows a head?" }: { title?: string }) {
  const [n, setN] = useState(4);
  const [sim, setSim] = useState<{ n: number; share: number; used: number } | null>(null);

  const rows = useMemo(
    () =>
      allSequences(n).map((s) => {
        const { after, heads } = afterHeads(s);
        return { s, after, heads };
      }),
    [n],
  );
  const used = rows.filter((r) => r.after > 0);
  // Exact average of heads/after over the sequences where it is defined, as a fraction.
  const L = used.reduce((acc, r) => (acc * r.after) / gcd(acc, r.after), 1);
  let num = 0;
  for (const r of used) num += (r.heads * L) / r.after;
  const den = L * used.length;
  const g = gcd(num, den);
  const fracNum = num / g;
  const fracDen = den / g;
  const avg = num / den;

  function simulate() {
    let total = 0;
    let count = 0;
    for (let k = 0; k < 10000; k++) {
      let s = "";
      for (let i = 0; i < n; i++) s += Math.random() < 0.5 ? "H" : "T";
      const { after, heads } = afterHeads(s);
      if (after > 0) {
        total += heads / after;
        count++;
      }
    }
    setSim({ n, share: total / count, used: count });
  }

  return (
    <Frame
      title={title}
      caption="Exact arithmetic over every possible sequence of a fair coin. Every flip is independent, yet the average share of heads after a head is below 50%. Sequences with no flip after a head are left out, because the share cannot be calculated for them."
    >
      <div className="flex flex-wrap gap-2">
        {[3, 4].map((k) => (
          <Pill
            key={k}
            active={n === k}
            onClick={() => {
              setN(k);
              setSim(null);
            }}
          >
            {k} flips
          </Pill>
        ))}
        <Pill onClick={simulate}>Simulate 10,000 sequences</Pill>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-4">
        {rows.map((r) => (
          <div key={r.s} className={`flex items-center justify-between gap-2 rounded px-2 py-0.5 ${r.after === 0 ? "opacity-40" : ""}`}>
            <span className="font-mono tracking-wider">
              {r.s.split("").map((c, i) => (
                <span key={i} style={{ color: c === "H" ? C.a : C.b }}>
                  {c}
                </span>
              ))}
            </span>
            <span className="font-mono tabular-nums text-muted">{r.after === 0 ? "left out" : `${r.heads}/${r.after}`}</span>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 640 60" className="mt-4 w-full" role="img" aria-label={`Average share of heads after a head for ${n} flips: ${fracNum}/${fracDen}, about ${(avg * 100).toFixed(1)}%, against the 50% most people expect.`}>
        <rect x={20} y={18} width={600} height={16} rx={4} fill={C.grid} />
        <rect x={20} y={18} width={600 * avg} height={16} rx={4} fill={C.a} />
        <line x1={320} x2={320} y1={10} y2={42} stroke="currentColor" strokeDasharray="3 3" />
        <text x={320} y={54} textAnchor="middle" fontSize="11" fill={C.soft}>
          50%
        </text>
        <text x={20 + 600 * avg} y={54} textAnchor="end" fontSize="11" fill={C.a}>
          {(avg * 100).toFixed(1)}%
        </text>
      </svg>
      <p className="mt-2 text-sm">
        {used.length} of {rows.length} sequences have at least one flip after a head. Averaging their shares gives{" "}
        <strong className="tabular-nums">
          {fracNum}/{fracDen}, about {(avg * 100).toFixed(1)}%
        </strong>
        , not 50%.
        {sim && sim.n === n && (
          <span>
            {" "}
            Your simulation of 10,000 random sequences ({sim.used} usable) gave <strong className="tabular-nums">{(sim.share * 100).toFixed(1)}%</strong>.
          </span>
        )}
      </p>
    </Frame>
  );
}

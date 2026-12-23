"use client";

import { useMemo, useState } from "react";
import { C, Frame, rng } from "../shared";

const N = 40;
type Flip = "H" | "T";

function stats(seq: Flip[]) {
  if (seq.length === 0) return { longest: 0, switches: 0, rate: 0 };
  let longest = 1;
  let run = 1;
  let switches = 0;
  for (let i = 1; i < seq.length; i++) {
    if (seq[i] === seq[i - 1]) run++;
    else {
      run = 1;
      switches++;
    }
    longest = Math.max(longest, run);
  }
  return { longest, switches, rate: seq.length > 1 ? switches / (seq.length - 1) : 0 };
}

// Positions that belong to a run of 4 or more, for highlighting.
function inLongRun(seq: Flip[]) {
  const mark = seq.map(() => false);
  let start = 0;
  for (let i = 1; i <= seq.length; i++) {
    if (i === seq.length || seq[i] !== seq[start]) {
      if (i - start >= 4) for (let j = start; j < i; j++) mark[j] = true;
      start = i;
    }
  }
  return mark;
}

function Row({ seq, label }: { seq: Flip[]; label: string }) {
  const mark = inLongRun(seq);
  const cell = 15;
  const w = N * cell;
  return (
    <svg viewBox={`0 0 ${w} 40`} className="w-full" role="img" aria-label={`${label}: ${seq.length ? seq.join("") : "empty"}`}>
      {Array.from({ length: N }, (_, i) => {
        const f = seq[i];
        const cx = i * cell + cell / 2;
        return (
          <g key={i}>
            {mark[i] && <rect x={i * cell} y={4} width={cell} height={30} fill={C.bad} opacity="0.15" />}
            <circle cx={cx} cy={19} r={6} fill={f === "H" ? C.a : f === "T" ? C.b : "none"} stroke={f ? "none" : C.grid} />
            {f && (
              <text x={cx} y={23} textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">
                {f}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** The learner makes up 40 "random" flips and compares their streaks with a real random sequence. */
export function CoinStreakGenerator({ title = "Try it: can you fake randomness?" }: { title?: string }) {
  const [mine, setMine] = useState<Flip[]>([]);
  const [real, setReal] = useState<Flip[]>([]);

  // Reference values from 5,000 simulated fair sequences of 40 flips (seeded, so stable).
  const ref = useMemo(() => {
    const rand = rng(2024);
    const longs: number[] = [];
    let atLeast5 = 0;
    for (let k = 0; k < 5000; k++) {
      const s: Flip[] = Array.from({ length: N }, () => (rand() < 0.5 ? "H" : "T"));
      const l = stats(s).longest;
      longs.push(l);
      if (l >= 5) atLeast5++;
    }
    longs.sort((a, b) => a - b);
    return { median: longs[2500], share5: atLeast5 / 5000 };
  }, []);

  const sm = stats(mine);
  const sr = stats(real);
  const add = (f: Flip) => setMine((m) => (m.length < N ? [...m, f] : m));

  return (
    <Frame
      title={title}
      caption={`Reference values come from a simulation of 5,000 fair sequences of 40 flips. In those, the typical longest run was ${ref.median} and ${Math.round(ref.share5 * 100)}% had a run of 5 or more. About half of all neighbouring pairs switch. Runs of 4 or more are shaded.`}
    >
      <p className="text-sm text-muted">Type 40 flips that you think look random. Do not use a real coin.</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => add("H")} className="rounded-full border border-line px-4 py-1 font-mono hover:border-foreground/40" disabled={mine.length >= N}>
          H
        </button>
        <button type="button" onClick={() => add("T")} className="rounded-full border border-line px-4 py-1 font-mono hover:border-foreground/40" disabled={mine.length >= N}>
          T
        </button>
        <button type="button" onClick={() => setMine((m) => m.slice(0, -1))} className="text-sm text-accent underline underline-offset-2">
          Undo
        </button>
        <button type="button" onClick={() => setMine([])} className="text-sm text-accent underline underline-offset-2">
          Clear
        </button>
        <span className="text-sm text-muted tabular-nums">{mine.length} of {N}</span>
      </div>
      <div className="mt-3">
        <div className="text-sm font-medium">Your sequence</div>
        <Row seq={mine} label="Your sequence" />
      </div>
      <div className="mt-2">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="font-medium">A real random sequence</span>
          <button
            type="button"
            onClick={() => setReal(Array.from({ length: N }, () => (Math.random() < 0.5 ? "H" : "T")))}
            className="rounded-full border border-line px-3 py-1 hover:border-foreground/40"
          >
            {real.length ? "Flip 40 more" : "Flip 40 coins"}
          </button>
        </div>
        <Row seq={real} label="Random sequence" />
      </div>
      <table className="mt-3 w-full text-sm">
        <thead>
          <tr className="text-left text-muted">
            <th className="py-1 font-normal" />
            <th className="py-1 font-normal">Longest run</th>
            <th className="py-1 font-normal">Share of pairs that switch</th>
          </tr>
        </thead>
        <tbody className="tabular-nums">
          <tr>
            <td className="py-1">Yours</td>
            <td>{mine.length ? sm.longest : "-"}</td>
            <td>{mine.length > 1 ? `${Math.round(sm.rate * 100)}%` : "-"}</td>
          </tr>
          <tr>
            <td className="py-1">Random</td>
            <td>{real.length ? sr.longest : "-"}</td>
            <td>{real.length ? `${Math.round(sr.rate * 100)}%` : "-"}</td>
          </tr>
          <tr className="text-muted">
            <td className="py-1">Typical for 40 fair flips</td>
            <td>{ref.median}</td>
            <td>about 50%</td>
          </tr>
        </tbody>
      </table>
      {mine.length === N && (
        <p className="mt-2 text-sm">
          {sm.rate > 0.6 || sm.longest < ref.median
            ? "Your sequence switches more often, and has shorter runs, than real chance usually produces. That is what most people do."
            : "Your sequence has runs about as long as real chance produces. Most people's made-up sequences switch too often."}
        </p>
      )}
    </Frame>
  );
}

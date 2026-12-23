"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// Illustrative model, not fitted to data. Two accounts of why fear falls over repeated
// exposure sessions. Habituation: the fear itself wears down. Inhibitory learning (Craske and
// colleagues 2014): the original fear memory stays, and a new "safe" memory grows to compete
// with it. Under the second account, fear can come back after a long gap (spontaneous
// recovery) or in a new place (renewal), because the safe memory is weaker there.

type Account = "habituation" | "inhibitory";
type Test = "same" | "gap" | "new";

const TESTS: Record<Test, { label: string; keep: number }> = {
  same: { label: "Soon, same place", keep: 1 },
  gap: { label: "After a long gap", keep: 0.6 },
  new: { label: "In a new place", keep: 0.45 },
};

const START = 90;
const learned = (n: number) => 1 - Math.exp(-n / 3);

const W = 640;
const H = 260;
const PAD = { l: 44, r: 150, t: 16, b: 40 };

export function ExposureMemories() {
  const [account, setAccount] = useState<Account>("inhibitory");
  const [sessions, setSessions] = useState(6);
  const [test, setTest] = useState<Test>("same");

  const fearAt = (n: number) => START * (1 - 0.85 * learned(n));
  const safety = learned(sessions);
  const original = account === "habituation" ? 1 - 0.85 * safety : 1;
  const keep = account === "habituation" ? 1 : TESTS[test].keep;
  const testFear = START * (1 - 0.85 * safety * keep);

  const MAXN = 10;
  const x = (n: number) => PAD.l + (n / (MAXN + 1.5)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / 100) * (H - PAD.t - PAD.b);
  const pts = Array.from({ length: sessions + 1 }, (_, n) => [x(n), y(fearAt(n))]);
  const tx = x(sessions + 1.2);

  // Memory bars on the right.
  const bx = W - PAD.r + 30;
  const bh = H - PAD.t - PAD.b;
  const bar = (v: number) => v * bh;

  return (
    <Frame
      title="Try it: two accounts of how exposure works"
      caption="An illustrative model, not real data. The fall in fear across sessions is the same in both accounts; they differ in what is happening underneath. Return of fear after a gap or in a new place is a known finding from extinction research, and the inhibitory learning account explains it. Whether extra tactics built on that account improve clinical results is unsettled."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={account === "habituation"} onClick={() => setAccount("habituation")}>
          Habituation account
        </Pill>
        <Pill active={account === "inhibitory"} onClick={() => setAccount("inhibitory")}>
          Inhibitory learning account
        </Pill>
      </div>
      <div className="mt-3">
        <Slider label="Exposure sessions" value={sessions} min={0} max={MAXN} step={1} onChange={setSessions} />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted">Then meet the feared cue:</span>
        {(Object.keys(TESTS) as Test[]).map((k) => (
          <Pill key={k} active={test === k} onClick={() => setTest(k)}>
            {TESTS[k].label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${account === "habituation" ? "Habituation" : "Inhibitory learning"} account after ${sessions} sessions. Fear at the last session ${Math.round(fearAt(sessions))} out of 100. At the test, ${TESTS[test].label.toLowerCase()}, fear is ${Math.round(testFear)}. Original fear memory ${Math.round(original * 100)}%, safe memory ${Math.round(safety * 100)}%.`}
      >
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        {Array.from({ length: sessions + 1 }, (_, n) => (
          <text key={n} x={x(n)} y={H - PAD.b + 16} textAnchor="middle" fontSize="10" fill={C.soft}>
            {n === 0 ? "start" : n}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          Fear when meeting the cue at each session (0 to 100, made up)
        </text>
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={pts.map((p) => p.join(",")).join(" ")} />
        {pts.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={3.5} fill={C.a} />
        ))}
        <line x1={pts[pts.length - 1][0]} y1={pts[pts.length - 1][1]} x2={tx} y2={y(testFear)} stroke={C.b} strokeDasharray="4 4" />
        <circle cx={tx} cy={y(testFear)} r={6} fill={C.b} />
        <text x={tx} y={H - PAD.b + 16} textAnchor="middle" fontSize="10" fill={C.b}>
          test
        </text>

        {[
          { label: "Original", sub: "fear memory", v: original, c: C.bad },
          { label: "New safe", sub: "memory", v: account === "habituation" ? 0 : safety * keep, c: C.good },
        ].map((b, i) => (
          <g key={b.label}>
            <rect x={bx + i * 58} y={PAD.t} width={36} height={bh} rx={4} fill="none" stroke={C.grid} />
            <rect x={bx + i * 58} y={PAD.t + bh - bar(b.v)} width={36} height={bar(b.v)} rx={4} fill={b.c} opacity={0.85} />
            <text x={bx + i * 58 + 18} y={H - PAD.b + 14} textAnchor="middle" fontSize="10" fill="currentColor">
              {b.label}
            </text>
            <text x={bx + i * 58 + 18} y={H - PAD.b + 26} textAnchor="middle" fontSize="10" fill={C.soft}>
              {b.sub}
            </text>
          </g>
        ))}
      </svg>
      <p className="mt-2 text-sm">
        {account === "habituation"
          ? "In this account the fear memory itself wears down, so a test anywhere looks like the last session."
          : test === "same"
            ? "The original fear memory is still there, but the newer safe memory wins in the place it was learned."
            : "The original fear memory is untouched. The safe memory is weaker here, so some fear returns."}
      </p>
    </Frame>
  );
}

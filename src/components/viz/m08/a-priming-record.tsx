"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Replication record for framing and behavioural priming, using only the sample sizes and
// effects given in the module 8 research brief. Sample sizes are drawn on a log scale.

type Status = "replicated" | "failed" | "disputed";
type Row = {
  id: string;
  label: string;
  status: Status;
  orig?: { n: number; who: string };
  reps: { n: number; who: string; note?: string }[];
  noN?: string;
  original: string;
  replication: string;
};

const ROWS: Row[] = [
  {
    id: "framing",
    label: "Gain-loss framing",
    status: "replicated",
    orig: { n: 307, who: "Tversky and Kahneman 1981 (152 + 155)" },
    reps: [{ n: 6344, who: "Many Labs 1", note: "36 samples; 6,344 people took part in the whole 13-effect project" }],
    original: "72% chose the sure option when lives were framed as saved, 22% when framed as lost.",
    replication: "Replicated in Many Labs 1 (d about 0.6) and Many Labs 2 (about half the original strength). A meta-analysis of 136 papers finds a small to moderate effect.",
  },
  {
    id: "elderly",
    label: "Old-age words slow walking",
    status: "failed",
    orig: { n: 30, who: "Bargh, Chen and Burrows 1996" },
    reps: [
      { n: 120, who: "Doyen and colleagues 2012, experiment 1" },
      { n: 50, who: "Doyen and colleagues 2012, experiment 2" },
    ],
    original: "Primed students took 8.23 seconds to walk to the lift, against 7.3 seconds for controls.",
    replication: "With infrared timing, 120 students showed no effect. In a second experiment with 50 people, slower walking appeared only when the experimenters had been led to expect it.",
  },
  {
    id: "professor",
    label: "\"Professor\" primes raise trivia scores",
    status: "failed",
    reps: [
      { n: 475, who: "Shanks and colleagues 2013 (9 experiments)" },
      { n: 4493, who: "O'Donnell and colleagues 2018 (23 labs)" },
    ],
    original: "Dijksterhuis and van Knippenberg (1998) reported a 13.1% trivia advantage for people primed with \"professor\" over \"hooligan\". The original sample size is not given here.",
    replication: "No effect across 9 experiments with 475 people. A Registered Replication Report with 4,493 people in its main analysis found a difference of 0.14%.",
  },
  {
    id: "money",
    label: "Money reminders shift political views",
    status: "failed",
    reps: [],
    noN: "No sample sizes given here (4 replications; 36 labs)",
    original: "Caruso and colleagues (2013) reported that subtle reminders of money changed political and system-justifying attitudes.",
    replication: "Four high-powered attempts found a weighted d of 0.03, and the original authors had unreported null results. In Many Labs 1, only 1 of 36 labs found the first effect.",
  },
  {
    id: "meta",
    label: "Word primes and behaviour, pooled",
    status: "disputed",
    reps: [],
    noN: "Meta-analysis: 133 studies, 352 effects",
    original: "Weingarten and colleagues (2016) pooled studies in which incidentally presented words were followed by a behaviour.",
    replication: "A small average effect (d = 0.35 under random effects), which the authors judged robust and only minimally affected by publication bias. Sceptics question whether it reflects real behavioural priming.",
  },
];

const STATUS_COL: Record<Status, string> = { replicated: C.good, failed: C.bad, disputed: C.b };

const W = 640;
const ROW_H = 46;
const LABEL_W = 250;
const X0 = LABEL_W + 10;
const X1 = 625;
const LOG_MIN = 1; // 10
const LOG_MAX = 4; // 10,000

export function PrimingRecord() {
  const [sel, setSel] = useState("elderly");
  const row = ROWS.find((r) => r.id === sel)!;
  const H = 34 + ROWS.length * ROW_H;
  const x = (n: number) => X0 + ((Math.log10(n) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (X1 - X0);

  return (
    <Frame
      title="The replication record: framing versus behavioural priming"
      caption="Orange dots are original samples, blue dots are replication samples, on a log scale (each gridline is ten times the last). Only sizes given in this lesson are drawn. Select a row for the details."
    >
      <div className="flex flex-wrap gap-2 text-sm" role="group" aria-label="Choose a finding">
        {ROWS.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={r.id === sel}
            onClick={() => setSel(r.id)}
            className={`rounded-full border px-3 py-1 ${r.id === sel ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {r.label}
          </button>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Replication record. Selected: ${row.label}, status ${row.status}. ${row.orig ? `Original sample ${row.orig.n}. ` : ""}${row.reps.map((p) => `${p.who}: ${p.n} people`).join("; ")}`}
      >
        {[10, 100, 1000, 10000].map((n) => (
          <g key={n}>
            <line x1={x(n)} x2={x(n)} y1={20} y2={H - 4} stroke={C.grid} />
            <text x={x(n)} y={12} textAnchor="middle" fontSize="11" fill={C.soft}>
              {n.toLocaleString("en-GB")}
            </text>
          </g>
        ))}
        {ROWS.map((r, i) => {
          const cy = 34 + i * ROW_H + ROW_H / 2 - 6;
          const active = r.id === sel;
          return (
            <g key={r.id} onClick={() => setSel(r.id)} style={{ cursor: "pointer" }} opacity={active ? 1 : 0.6}>
              {active && <rect x={2} y={cy - ROW_H / 2 + 4} width={W - 4} height={ROW_H - 8} rx={6} fill="currentColor" fillOpacity={0.05} />}
              <text x={8} y={cy - 3} fontSize="12" fontWeight={active ? 600 : 400} fill="currentColor">
                {r.label}
              </text>
              <text x={8} y={cy + 13} fontSize="11" fill={STATUS_COL[r.status]}>
                {r.status}
              </text>
              {r.noN ? (
                <text x={X0} y={cy + 4} fontSize="11" fill={C.soft}>
                  {r.noN}
                </text>
              ) : (
                <>
                  {r.orig && r.reps.length > 0 && (
                    <line x1={x(r.orig.n)} x2={x(Math.max(...r.reps.map((p) => p.n)))} y1={cy} y2={cy} stroke={C.soft} strokeDasharray="3 3" />
                  )}
                  {r.orig && <circle cx={x(r.orig.n)} cy={cy} r={6} fill={C.b} />}
                  {r.reps.map((p) => (
                    <circle key={p.who} cx={x(p.n)} cy={cy} r={6} fill={C.a} />
                  ))}
                </>
              )}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 space-y-1 text-sm" aria-live="polite">
        <p>
          <strong>{row.label}</strong> <span style={{ color: STATUS_COL[row.status] }}>({row.status})</span>
        </p>
        <p>
          <strong>Original.</strong> {row.original}
          {row.orig && ` Sample: ${row.orig.n.toLocaleString("en-GB")} (${row.orig.who}).`}
        </p>
        <p>
          <strong>On repetition.</strong> {row.replication}
        </p>
        {row.reps.length > 0 && (
          <ul className="list-disc pl-5 text-muted">
            {row.reps.map((p) => (
              <li key={p.who}>
                {p.who}: {p.n.toLocaleString("en-GB")} people{p.note ? ` (${p.note})` : ""}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Frame>
  );
}

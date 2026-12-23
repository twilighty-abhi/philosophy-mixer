"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, rng } from "../shared";

// Shares choosing the helper (or prosocial agent), from the research brief for this lesson.
const ROWS: { label: string; who: string; pct: number; display?: string; n: string; kind: "orig" | "rep" | "meta" | "big"; note: string }[] = [
  {
    label: "6-month-olds",
    who: "Hamlin, Wynn and Bloom 2007",
    pct: 100,
    n: "12 of 12",
    kind: "orig",
    note: "Main choice experiment of the original study, as described in the ManyBabies 4 paper (the original was not opened by the fact-checkers).",
  },
  {
    label: "10-month-olds",
    who: "Hamlin, Wynn and Bloom 2007",
    pct: 87.5,
    n: "14 of 16",
    kind: "orig",
    note: "Same source as above.",
  },
  {
    label: "Original of the 2011 task",
    who: "Hamlin and Wynn 2011, as cited by Salvadori",
    pct: 75,
    n: "not given",
    kind: "orig",
    note: "The original figure that Salvadori and colleagues set out to replicate.",
  },
  { label: "Replication attempt 1", who: "Salvadori and colleagues 2015", pct: 62.5, n: "9-month-olds", kind: "rep", note: "Not significantly different from chance." },
  { label: "Replication attempt 2", who: "Salvadori and colleagues 2015", pct: 50, n: "9-month-olds", kind: "rep", note: "Exactly chance." },
  {
    label: "Meta-analysis",
    who: "Margoni and Surian 2018",
    pct: 66.7,
    display: "about 2 in 3",
    n: "infants 4 to 32 months",
    kind: "meta",
    note: "About two in three chose the prosocial agent, with evidence of publication bias. A later summary (secondary) gives 0.68, falling to 0.64 after adjusting for bias.",
  },
  { label: "15-month-olds", who: "Schlingloff, Csibra and Tatone 2020", pct: 50, n: "16 of 32", kind: "rep", note: "Run with procedural advice from Hamlin. Not replicated." },
  {
    label: "ManyBabies 4, social",
    who: "Lucca and colleagues 2025",
    pct: 49.34,
    n: "567 infants, 37 labs",
    kind: "big",
    note: "Preregistered, 5.5 to 10.5 months. 1,018 tested, 567 included. No different from chance.",
  },
  {
    label: "ManyBabies 4, nonsocial control",
    who: "Lucca and colleagues 2025",
    pct: 55.85,
    n: "same study",
    kind: "big",
    note: "Choice between a character that pushed an object up or down. Also no different from chance, or from the social condition.",
  },
];

const KIND = {
  orig: { label: "Original studies", colour: C.a },
  rep: { label: "Smaller replications", colour: C.b },
  meta: { label: "Meta-analysis (before ManyBabies 4)", colour: "#7c3aed" },
  big: { label: "ManyBabies 4", colour: C.bad },
};

const W = 640;
const ROWH = 26;
const LX = 230;
const RX = W - 60;
const H = ROWS.length * ROWH + 36;
const x = (p: number) => LX + (p / 100) * (RX - LX);

export function HelperHindererRecord() {
  const [sel, setSel] = useState(7);
  const r = ROWS[sel];
  return (
    <Frame
      title="Do babies prefer helpers? The record"
      caption="Share of infants choosing the helper in each study, from this lesson's research brief. The dashed line is chance: 50%, what you would expect if babies picked at random. The original percentages rest on small samples."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Helper choice rates: ${ROWS.map((q) => `${q.who}, ${q.label}: ${q.display ?? `${q.pct}%`}`).join("; ")}. Chance is 50%.`}>
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={6} y2={H - 26} stroke={g === 50 ? "currentColor" : C.grid} strokeDasharray={g === 50 ? "5 4" : undefined} opacity={g === 50 ? 0.7 : 1} />
            <text x={x(g)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}%{g === 50 ? " chance" : ""}
            </text>
          </g>
        ))}
        {ROWS.map((row, i) => {
          const cy = 16 + i * ROWH;
          const on = i === sel;
          return (
            <g key={i} onClick={() => setSel(i)} style={{ cursor: "pointer" }}>
              <text x={LX - 10} y={cy + 4} textAnchor="end" fontSize="12" fontWeight={on ? 600 : 400} fill={on ? "currentColor" : C.soft}>
                {row.label}
              </text>
              <rect x={x(0)} y={cy - 7} width={x(row.pct) - x(0)} height={14} rx="3" fill={KIND[row.kind].colour} opacity={on ? 0.95 : 0.55} />
              <text x={x(row.pct) + 6} y={cy + 4} fontSize="11" fill="currentColor">
                {row.display ?? `${row.pct % 1 === 0 ? row.pct : row.pct.toFixed(2).replace(/0$/, "")}%`}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Choose a result">
        {ROWS.map((row, i) => (
          <button key={i} type="button" aria-pressed={i === sel} onClick={() => setSel(i)} className={`rounded-full border px-2.5 py-0.5 text-xs ${i === sel ? "border-foreground bg-foreground text-background" : "border-line"}`}>
            {row.label}
          </button>
        ))}
      </div>
      <div className="mt-2 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        <p className="font-medium">
          {r.who}: {r.label}
        </p>
        <p className="text-muted">Sample: {r.n}</p>
        <p className="mt-1">{r.note}</p>
      </div>
      <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted">
        {Object.values(KIND).map((k) => (
          <span key={k.label} className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: k.colour }} />
            {k.label}
          </span>
        ))}
      </div>
    </Frame>
  );
}

// Exact two-sided binomial test against p = 0.5.
function binomP(k: number, n: number) {
  const logC: number[] = [0];
  for (let i = 1; i <= n; i++) logC[i] = logC[i - 1] + Math.log((n - i + 1) / i);
  const pmf = logC.map((l) => Math.exp(l + n * Math.log(0.5)));
  const obs = pmf[k];
  return Math.min(1, pmf.reduce((s, p) => (p <= obs * (1 + 1e-9) ? s + p : s), 0));
}

type Study = { k: number; n: number; sig: boolean };

export function InfantStudySimulator() {
  const [truth, setTruth] = useState(0.5);
  const [n, setN] = useState(16);
  const [studies, setStudies] = useState<Study[]>([]);
  const [onlySig, setOnlySig] = useState(false);
  const [seed, setSeed] = useState(1);
  const rand = useMemo(() => rng(seed), [seed]);

  function run(times: number) {
    const out: Study[] = [];
    for (let t = 0; t < times; t++) {
      let k = 0;
      for (let i = 0; i < n; i++) if (rand() < truth) k++;
      out.push({ k, n, sig: binomP(k, n) < 0.05 && k / n > 0.5 });
    }
    setStudies((s) => [...s, ...out].slice(-200));
  }

  const shown = onlySig ? studies.filter((s) => s.sig) : studies;
  const avg = shown.length ? shown.reduce((s, q) => s + q.k / q.n, 0) / shown.length : null;
  const W2 = 640;
  const H2 = 150;
  const px = (p: number) => 20 + p * (W2 - 40);

  return (
    <Frame
      title="Try it: small studies and the file drawer"
      caption="A simulation, not real data. Each dot is one imaginary study: a group of babies each picks the helper with the chance you set. Hide the studies that were not significant, as journals once tended to, and see what happens to the average."
    >
      <Slider label="True chance a baby picks the helper" value={truth} min={0.5} max={0.9} step={0.01} onChange={(v) => setTruth(v)} format={(v) => `${Math.round(v * 100)}%`} />
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Babies per study:</span>
        {[16, 32, 567].map((v) => (
          <Pill key={v} active={n === v} onClick={() => setN(v)}>
            {v}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-sm">
        <button type="button" onClick={() => run(1)} className="rounded-lg border border-line px-3 py-1.5 hover:border-foreground/40">
          Run 1 study
        </button>
        <button type="button" onClick={() => run(20)} className="rounded-lg border border-line px-3 py-1.5 hover:border-foreground/40">
          Run 20 studies
        </button>
        <Pill active={onlySig} onClick={() => setOnlySig((v) => !v)}>
          {onlySig ? "Showing only significant studies" : "Hide non-significant studies"}
        </Pill>
        <button
          type="button"
          onClick={() => {
            setStudies([]);
            setSeed((s) => s + 1);
          }}
          className="text-accent underline underline-offset-2"
        >
          Clear
        </button>
      </div>
      <svg viewBox={`0 0 ${W2} ${H2}`} className="mt-3 w-full" role="img" aria-label={`${shown.length} simulated studies shown. Average share choosing the helper: ${avg === null ? "none yet" : `${Math.round(avg * 100)}%`}. True value ${Math.round(truth * 100)}%.`}>
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={px(g)} x2={px(g)} y1={10} y2={H2 - 26} stroke={C.grid} />
            <text x={px(g)} y={H2 - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {Math.round(g * 100)}%
            </text>
          </g>
        ))}
        <line x1={px(truth)} x2={px(truth)} y1={10} y2={H2 - 26} stroke={C.good} strokeWidth="2" />
        {avg !== null && <line x1={px(avg)} x2={px(avg)} y1={10} y2={H2 - 26} stroke={C.bad} strokeWidth="2" strokeDasharray="5 3" />}
        {shown.map((s, i) => (
          <circle key={i} cx={px(s.k / s.n)} cy={18 + ((i * 37) % 90)} r={4} fill={s.sig ? C.a : C.soft} opacity={0.75} />
        ))}
      </svg>
      <div className="mt-1 flex flex-wrap gap-4 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-4" style={{ background: C.good }} /> true value
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-4" style={{ background: C.bad }} /> average of studies shown
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: C.a }} /> significant preference for helper
        </span>
      </div>
      <p className="mt-2 text-sm" aria-live="polite">
        {studies.length === 0
          ? "Leave the true chance at 50% (no real preference), choose 16 babies, and run 20 studies."
          : `${studies.filter((s) => s.sig).length} of ${studies.length} studies found a significant helper preference. Average of the studies shown: ${avg === null ? "none" : `${Math.round(avg * 100)}%`}.`}
      </p>
    </Frame>
  );
}

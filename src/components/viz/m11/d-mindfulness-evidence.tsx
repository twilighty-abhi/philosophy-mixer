"use client";

import { useState } from "react";
import { C, Frame, Pill, phi } from "../shared";

// All figures are from the research brief for lesson w7-l2. Effect sizes are shown
// as "size of improvement", so a reduction in anxiety (SMD -0.56) is drawn as 0.56.
type Row = { label: string; d: number | null; note?: string };
type Comparison = { key: string; name: string; source: string; rows: Row[]; summary: string };

const COMPARISONS: Comparison[] = [
  {
    key: "none",
    name: "vs no intervention",
    source: "Galante and colleagues 2021: 136 trials, 11,605 adults in non-clinical settings",
    rows: [
      { label: "Anxiety", d: 0.56 },
      { label: "Depression", d: 0.53 },
      { label: "Distress", d: 0.45 },
      { label: "Wellbeing", d: 0.33 },
    ],
    summary: "Against doing nothing, every outcome improved. But the prediction intervals crossed zero, so a new setting might show no benefit, and only the distress effect survived when higher-risk-of-bias trials were removed.",
  },
  {
    key: "nonspecific",
    name: "vs nonspecific active control",
    source: "Galante and colleagues 2021: comparisons with another activity that was not built to work in a specific way",
    rows: [
      { label: "Anxiety", d: null, note: "no significant difference" },
      { label: "Depression", d: 0.46 },
      { label: "Distress", d: null, note: "no significant difference" },
      { label: "Wellbeing", d: null, note: "no significant difference" },
    ],
    summary: "When the comparison group also took part in an activity, only depression still improved more with mindfulness.",
  },
  {
    key: "specific",
    name: "vs specific active control",
    source: "Galante and colleagues 2021: comparisons with other programmes designed to help",
    rows: [
      { label: "Anxiety", d: null, note: "no significant superiority" },
      { label: "Depression", d: null, note: "no significant superiority" },
      { label: "Distress", d: null, note: "no significant superiority" },
      { label: "Wellbeing", d: null, note: "no significant superiority" },
    ],
    summary: "Against other programmes that are meant to help, mindfulness was not better on any outcome.",
  },
  {
    key: "goyal",
    name: "Goyal 2014 (8 weeks)",
    source: "Goyal and colleagues 2014: 47 randomised trials with active controls, 3,515 participants",
    rows: [
      { label: "Anxiety", d: 0.38, note: "0.22 at 3 to 6 months" },
      { label: "Depression", d: 0.3, note: "0.23 at 3 to 6 months" },
      { label: "Pain", d: 0.33 },
      { label: "Positive mood, attention, sleep", d: null, note: "low evidence of no effect, or not enough evidence" },
    ],
    summary: "Moderate evidence of small improvements in anxiety, depression and pain, shrinking by 3 to 6 months. No evidence that meditation programmes beat any active treatment such as drugs, exercise or other behavioural therapies.",
  },
];

type HR = { label: string; sub: string; hr: number; lo: number; hi: number };
const RELAPSE: HR[] = [
  { label: "MBCT vs no MBCT", sub: "Kuyken 2016: 9 trials, 1,258 patients, 60 weeks", hr: 0.69, lo: 0.58, hi: 0.82 },
  { label: "MBCT vs active treatments", sub: "Kuyken 2016: including antidepressants", hr: 0.79, lo: 0.64, hi: 0.97 },
  { label: "MBCT vs maintenance antidepressants", sub: "PREVENT 2015: 424 patients, 24 months", hr: 0.89, lo: 0.67, hi: 1.18 },
];

const NULLS = [
  { title: "MYRIAD school trial (Montero-Marin 2022)", text: "84 secondary schools, 8,376 students aged 11 to 13. Compared with usual provision, students at risk of mental health problems had slightly worse depression-risk and wellbeing scores, differences described as small and not clinically relevant. The authors do not recommend the programme as a universal intervention in that format." },
  { title: "Brain structure (Kral 2022)", text: "218 meditation-naive adults: 70 waitlist, 75 MBSR, 73 matched active control. No change in gray matter volume, density or cortical thickness against either control. The authors say they failed to replicate earlier findings such as Hölzel 2011, which compared 16 MBSR participants with 17 waitlist controls." },
  { title: "PREVENT (Kuyken 2015)", text: "424 people with three or more past episodes of depression. MBCT with support to taper antidepressants did not differ from staying on antidepressants in time to relapse over 24 months (HR 0.89, 95% CI 0.67 to 1.18, p = 0.43). No better, and no worse." },
  { title: "Goyal 2014, the weak outcomes", text: "Low evidence of no effect, or not enough evidence, for positive mood, attention, substance use, eating habits, sleep and weight." },
];

const W = 640;

function EffectChart({ comp, pick, setPick }: { comp: Comparison; pick: number; setPick: (i: number) => void }) {
  const H = 40 + comp.rows.length * 46;
  const L = 190;
  const R = 30;
  const max = 0.7;
  const x = (v: number) => L + (v / max) * (W - L - R);
  const sel = comp.rows[pick] ?? comp.rows[0];
  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${comp.source}. ${comp.rows.map((r) => `${r.label}: ${r.d === null ? r.note : r.d.toFixed(2)}`).join(". ")}.`}
      >
        {[0, 0.2, 0.4, 0.6].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={14} y2={H - 22} stroke={C.grid} />
            <text x={x(g)} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g.toFixed(1)}
            </text>
          </g>
        ))}
        {comp.rows.map((r, i) => {
          const cy = 34 + i * 46;
          const active = i === pick;
          return (
            <g key={r.label}>
              <text x={L - 10} y={cy + 4} textAnchor="end" fontSize="12.5" fontWeight={active ? 700 : 400} fill="currentColor">
                {r.label}
              </text>
              {r.d !== null ? (
                <>
                  <rect x={x(0)} y={cy - 10} width={x(r.d) - x(0)} height={20} rx="3" fill={C.a} fillOpacity={active ? 0.9 : 0.55} />
                  <text x={x(r.d) + 6} y={cy + 4} fontSize="12" fill="currentColor">
                    {r.d.toFixed(2)}
                    {r.note ? ` (${r.note})` : ""}
                  </text>
                </>
              ) : (
                <text x={x(0) + 6} y={cy + 4} fontSize="12" fill={C.soft} fontStyle="italic">
                  {r.note}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="mt-1 flex flex-wrap gap-2 text-sm">
        <span className="text-muted">Explain one result:</span>
        {comp.rows.map((r, i) => (
          <Pill key={r.label} active={i === pick} onClick={() => setPick(i)}>
            {r.label}
          </Pill>
        ))}
      </div>
      <p className="mt-2 text-sm" aria-live="polite">
        {sel.d !== null ? (
          <>
            <strong>{sel.label}, {sel.d.toFixed(2)}.</strong> If you picked one person from each group at random, the chance that the mindfulness-group person is doing better on this measure is about{" "}
            <strong>{Math.round(phi(sel.d / Math.SQRT2) * 100)}%</strong>. With no effect at all it would be 50%.
          </>
        ) : (
          <>
            <strong>{sel.label}:</strong> {sel.note}.
          </>
        )}
      </p>
      <p className="mt-2 text-sm">{comp.summary}</p>
    </div>
  );
}

function RelapsePlot() {
  const H = 200;
  const L = 250;
  const R = 20;
  const lo = 0.5;
  const hi = 1.3;
  const x = (v: number) => L + ((v - lo) / (hi - lo)) * (W - L - R);
  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Hazard ratios for depressive relapse. ${RELAPSE.map((r) => `${r.label}: ${r.hr}, 95% interval ${r.lo} to ${r.hi}`).join(". ")}.`}
      >
        {[0.5, 0.7, 0.9, 1.1, 1.3].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={10} y2={H - 40} stroke={C.grid} />
            <text x={x(g)} y={H - 26} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g.toFixed(1)}
            </text>
          </g>
        ))}
        <line x1={x(1)} x2={x(1)} y1={10} y2={H - 40} stroke="currentColor" strokeDasharray="4 4" />
        <text x={x(1)} y={H - 10} textAnchor="middle" fontSize="11" fill="currentColor">
          1 = no difference
        </text>
        <text x={x(0.6)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
          ← fewer relapses with MBCT
        </text>
        {RELAPSE.map((r, i) => {
          const cy = 34 + i * 46;
          const crosses = r.hi >= 1;
          const col = crosses ? C.soft : C.good;
          return (
            <g key={r.label}>
              <text x={L - 12} y={cy} textAnchor="end" fontSize="12.5" fill="currentColor">
                {r.label}
              </text>
              <text x={L - 12} y={cy + 15} textAnchor="end" fontSize="10.5" fill={C.soft}>
                {r.sub}
              </text>
              <line x1={x(r.lo)} x2={x(r.hi)} y1={cy + 4} y2={cy + 4} stroke={col} strokeWidth="2.5" />
              <rect x={x(r.hr) - 6} y={cy - 2} width={12} height={12} fill={col} />
              <text x={x(r.hi) + 6} y={cy + 8} fontSize="11" fill="currentColor">
                {r.hr.toFixed(2)}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-sm">
        A <strong>hazard ratio</strong> below 1 means relapse happened at a lower rate in the MBCT group. The line is the 95% confidence interval. The first two lines sit wholly left of 1: fewer relapses. The PREVENT line crosses 1, so that trial found no clear difference between MBCT with tapering and staying on antidepressants.
      </p>
    </div>
  );
}

export function MindfulnessEvidence() {
  const [tab, setTab] = useState<"effects" | "relapse" | "null">("effects");
  const [comp, setComp] = useState("none");
  const [pick, setPick] = useState(0);
  const current = COMPARISONS.find((c) => c.key === comp) ?? COMPARISONS[0];
  return (
    <Frame
      title="What the mindfulness trials found"
      caption="Real figures from the studies in this lesson. Effect sizes are standardised mean differences, drawn as the size of improvement. The percentage translation assumes roughly bell-shaped scores in both groups; it is a way of reading the number, not an extra finding."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={tab === "effects"} onClick={() => setTab("effects")}>
          Stress, mood and pain
        </Pill>
        <Pill active={tab === "relapse"} onClick={() => setTab("relapse")}>
          Depressive relapse (MBCT)
        </Pill>
        <Pill active={tab === "null"} onClick={() => setTab("null")}>
          Little or no benefit
        </Pill>
      </div>
      {tab === "effects" && (
        <div className="mt-3">
          <label className="flex flex-wrap items-center gap-3 text-sm">
            <span className="text-muted">Compared with:</span>
            <select
              className="rounded-md border border-line bg-card px-2 py-1"
              value={comp}
              onChange={(e) => {
                setComp(e.target.value);
                setPick(0);
              }}
            >
              {COMPARISONS.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <p className="mt-2 text-sm text-muted">{current.source}</p>
          <EffectChart comp={current} pick={pick} setPick={setPick} />
        </div>
      )}
      {tab === "relapse" && <RelapsePlot />}
      {tab === "null" && (
        <ul className="mt-3 space-y-3 text-sm">
          {NULLS.map((n) => (
            <li key={n.title} className="rounded-lg border border-line p-3">
              <strong>{n.title}.</strong> {n.text}
            </li>
          ))}
        </ul>
      )}
    </Frame>
  );
}

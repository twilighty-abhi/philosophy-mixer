"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// Hazard ratios from Kivimaki and colleagues (2012), job strain and coronary heart disease:
// all studies 1.23 (95% CI 1.10 to 1.37), published 1.43, unpublished 1.16.
// The default starting rate is 2,358 events among 197,473 people, about 12 per 1,000.
const SETS = {
  all: { label: "All 13 cohorts", hr: 1.23, lo: 1.1, hi: 1.37 },
  published: { label: "Published studies only", hr: 1.43, lo: null, hi: null },
  unpublished: { label: "Unpublished studies only", hr: 1.16, lo: null, hi: null },
} as const;

type SetKey = keyof typeof SETS;

const COLS = 50;
const ROWS = 20;
const N = COLS * ROWS;

export function StressRiskTranslator() {
  const [set, setSet] = useState<SetKey>("all");
  const [base, setBase] = useState(12);
  const s = SETS[set];
  const withStrain = Math.min(N, Math.round(base * s.hr));
  const extra = withStrain - base;
  const cell = 12;
  const W = COLS * cell;
  const H = ROWS * cell;

  return (
    <Frame
      title="Job strain and heart disease: turning a ratio into people"
      caption="The ratios are real figures from Kivimäki and colleagues (2012). The starting rate of 12 in 1,000 is the share of people in that pooled study who had a coronary event during follow-up (2,358 of 197,473). Treating the hazard ratio as a simple multiplier is an approximation that works when events are rare, and it assumes job strain actually causes the extra cases, which an observational study cannot show."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(SETS) as SetKey[]).map((k) => (
          <Pill key={k} active={set === k} onClick={() => setSet(k)}>
            {SETS[k].label} ({SETS[k].hr.toFixed(2)})
          </Pill>
        ))}
      </div>
      <div className="mt-3">
        <Slider label="Events per 1,000 without job strain" value={base} min={2} max={100} step={1} onChange={setBase} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`1,000 people shown as dots. Without job strain ${base} have a coronary event; with job strain and a hazard ratio of ${s.hr.toFixed(2)}, about ${withStrain} do, so about ${extra} extra in every 1,000.`}
      >
        {Array.from({ length: N }, (_, i) => {
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          const fill = i < base ? C.a : i < withStrain ? C.bad : C.grid;
          return <circle key={i} cx={col * cell + cell / 2} cy={row * cell + cell / 2} r={cell * 0.36} fill={fill} />;
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full" style={{ background: C.a }} />
          Events that happen anyway: {base}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full" style={{ background: C.bad }} />
          Extra events linked to job strain: {extra}
        </span>
      </div>
      <p className="mt-2 text-sm">
        Out of 1,000 people with job strain, about <strong className="tabular-nums">{withStrain}</strong> have an event instead of{" "}
        <strong className="tabular-nums">{base}</strong>.
        {s.lo !== null && s.hi !== null && (
          <span className="text-muted">
            {" "}
            The 95% confidence interval (1.10 to 1.37) puts it between {Math.round(base * s.lo)} and {Math.round(base * s.hi)}.
          </span>
        )}
      </p>
    </Frame>
  );
}

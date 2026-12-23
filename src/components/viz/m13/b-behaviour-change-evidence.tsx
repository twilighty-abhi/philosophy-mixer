"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Behaviour-change approaches grouped by how large and how well supported their effects are,
// following the pattern across the lesson's sources. All figures are from those sources.
type Entry = { id: string; tier: number; label: string; short: string; detail: string; note?: string };

const TIERS = [
  { name: "Larger effects, high-quality evidence", colour: C.good },
  { name: "Moderate effects", colour: C.a },
  { name: "Small or fragile effects", colour: C.b },
  { name: "Weak effects", colour: C.bad },
];

const ENTRIES: Entry[] = [
  {
    id: "nrt",
    short: "Nicotine replacement",
    tier: 0,
    label: "Nicotine replacement (smoking)",
    detail: "A Cochrane review of 133 studies with 64,640 people: risk ratio for staying off cigarettes 1.55 (95% CI 1.49 to 1.61) against control, rated high quality. Patches 1.64, gum 1.49.",
  },
  {
    id: "drugs",
    short: "Varenicline, bupropion",
    tier: 0,
    label: "Varenicline and bupropion (smoking)",
    detail: "A Cochrane network meta-analysis of 267 studies with 101,804 people: odds ratios against placebo of 1.84 for nicotine replacement, 1.82 for bupropion and 2.88 for varenicline. Varenicline beat single nicotine replacement and bupropion, but not combination nicotine replacement (OR 1.06).",
  },
  {
    id: "ii",
    short: "If-then plans",
    tier: 1,
    label: "If-then plans",
    detail: "Implementation intentions gave a medium-to-large effect on reaching goals, d = 0.65 across 94 tests (Gollwitzer and Sheeran 2006), and the finding is recorded as replicated. Effects are smaller in real-world health settings. In children, a 2026 meta-analysis of 42 studies (12,957 children) found g = 0.31 (95% CI 0.21 to 0.41), with results varying a lot, and stronger in younger children.",
  },
  {
    id: "walk",
    short: "Group walking",
    tier: 2,
    label: "Community group walking",
    detail: "A 2026 meta-analysis of 17 trials: higher overall physical activity, g = 0.39 (95% CI 0.16 to 0.61; from 7 studies). The effect on depressive symptoms was uncertain, g = 0.18 (95% CI -0.11 to 0.47).",
    note: "Very recent and lightly scrutinised.",
  },
  {
    id: "oa",
    short: "Arthritis programmes",
    tier: 2,
    label: "Behaviour change plus exercise for arthritis",
    detail: "A 2026 meta-analysis of 12 studies with 1,162 people with knee or hip osteoarthritis: little to no difference in device-measured total activity. Certainty of evidence low to very low.",
    note: "Very recent and lightly scrutinised.",
  },
  {
    id: "weight",
    short: "Weight-loss programmes",
    tier: 2,
    label: "Behavioural weight-loss programmes",
    detail: "A 2026 meta-analysis of 65 trials (about 10,000 adults with overweight, followed for at least 6 months): weight loss g = -0.19, about 3.25 kg more than controls. No significant effect on keeping weight off after initial loss. Neither the number of behaviour-change techniques nor the type of programme made a difference.",
    note: "Very recent and lightly scrutinised.",
  },
  {
    id: "adherence",
    short: "Medication adherence",
    tier: 3,
    label: "Helping people take medicines as prescribed",
    detail: "A Cochrane review of 182 trials. They were too different to pool, and most were at high risk of bias. Of the 17 at lowest risk, only 5 improved both adherence and clinical outcomes, and even the most effective did not lead to large improvements.",
  },
];

const W = 640;
const H = 300;
const PAD = { l: 14, r: 14, t: 10 };
const BAND = 70;

export function BehaviourChangeEvidence() {
  const [sel, setSel] = useState("nrt");
  const entry = ENTRIES.find((e) => e.id === sel) ?? ENTRIES[0];
  return (
    <Frame
      title="Which ways of changing health behaviour have the strongest evidence?"
      caption="Grouped by the pattern across this lesson's sources, not by a formal grading system. The effect sizes use different measures (risk ratios, odds ratios, d, g) on different outcomes, so compare the tiers, not the exact numbers. Behavioural support for quitting smoking and stage-of-change programmes are not shown because no source covering them was read for this lesson."
    >
      <div className="flex flex-wrap gap-2">
        {ENTRIES.map((e) => (
          <Pill key={e.id} active={e.id === sel} onClick={() => setSel(e.id)}>
            {e.label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Four tiers of evidence. ${TIERS.map((t, i) => `${t.name}: ${ENTRIES.filter((e) => e.tier === i).map((e) => e.label).join(", ")}`).join(". ")}. Selected: ${entry.label}.`}
      >
        {TIERS.map((t, i) => {
          const y = PAD.t + i * BAND;
          const items = ENTRIES.filter((e) => e.tier === i);
          return (
            <g key={t.name}>
              <rect x={PAD.l} y={y} width={W - PAD.l - PAD.r} height={BAND - 10} rx={8} fill={t.colour} fillOpacity={0.1} stroke={t.colour} strokeOpacity={0.5} />
              <text x={PAD.l + 12} y={y + 20} fontSize="12" fontWeight="600" fill="currentColor">
                {t.name}
              </text>
              {items.map((e, k) => {
                const on = e.id === sel;
                const cx = PAD.l + 18 + k * 200;
                return (
                  <g key={e.id}>
                    <rect x={cx - 6} y={y + 30} width={190} height={22} rx={11} fill={on ? t.colour : "none"} fillOpacity={on ? 0.9 : 0} stroke={t.colour} strokeWidth={on ? 2 : 1} />
                    <text x={cx + 89} y={y + 45} textAnchor="middle" fontSize="11" fill={on ? "#fff" : "currentColor"}>
                      {e.short}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 rounded-lg border border-line p-3 text-sm">
        <p className="font-semibold">
          {entry.label} <span className="font-normal text-muted">· {TIERS[entry.tier].name.toLowerCase()}</span>
        </p>
        <p className="mt-1">{entry.detail}</p>
        {entry.note && <p className="mt-1 text-xs text-muted">{entry.note}</p>}
      </div>
    </Frame>
  );
}

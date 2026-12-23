"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Real results and certainty descriptions from the research brief for lesson w4-l3.
// Ratios are drawn on a log scale with 1 (no difference) marked.
type Ratio = { label: string; est: number; lo: number; hi: number; kind: string; lowerFavours: boolean };
type Method = {
  id: string;
  group: "harm" | "treat";
  name: string;
  what: string;
  base: string;
  findings: string[];
  ratios: Ratio[];
  certainty: string;
  tone: "good" | "mid" | "weak" | "none";
};

const METHODS: Method[] = [
  {
    id: "nsp",
    group: "harm",
    name: "Syringe services",
    what: "Needle and syringe programmes.",
    base: "Meta-analysis of 12 studies (Aspinall and colleagues 2014).",
    findings: ["Exposure associated with lower HIV transmission.", "The authors add that other harm reduction measures probably contributed."],
    ratios: [
      { label: "All 12 studies", est: 0.66, lo: 0.43, hi: 1.01, kind: "HIV transmission", lowerFavours: true },
      { label: "6 higher-quality studies", est: 0.42, lo: 0.22, hi: 0.81, kind: "HIV transmission", lowerFavours: true },
    ],
    certainty: "Not significant across all studies; significant in the six higher-quality studies.",
    tone: "mid",
  },
  {
    id: "naloxone",
    group: "harm",
    name: "Take-home naloxone",
    what: "Distributing naloxone to reverse opioid overdose.",
    base: "Systematic review of 22 observational studies; no meta-analysis was possible (McDonald and Strang 2016).",
    findings: ["Concluded that programmes reduce overdose deaths among participants and in communities.", "Few adverse events."],
    ratios: [],
    certainty: "Observational evidence only; no randomised trials in the review.",
    tone: "weak",
  },
  {
    id: "oat",
    group: "harm",
    name: "Opioid agonist therapy",
    what: "Methadone or buprenorphine.",
    base: "Randomised trials of methadone (Mattick and colleagues 2009); a larger meta-analysis of 36 cohorts (749,634 participants) plus 15 randomised trials (Santo and colleagues 2021).",
    findings: [
      "Methadone retained patients and reduced heroin use in randomised trials.",
      "No statistically significant effect on crime or deaths in the randomised trials.",
      "In mostly cohort data, deaths from all causes were about half as frequent during treatment as out of it.",
    ],
    ratios: [
      { label: "Heroin use, 6 randomised trials", est: 0.66, lo: 0.56, hi: 0.78, kind: "heroin use", lowerFavours: true },
      { label: "All-cause deaths, in vs out of treatment", est: 0.47, lo: 0.42, hi: 0.53, kind: "deaths", lowerFavours: true },
    ],
    certainty: "Randomised evidence for heroin use. The death result is mainly observational, so confounding is possible.",
    tone: "mid",
  },
  {
    id: "checking",
    group: "harm",
    name: "Drug checking",
    what: "Testing what is actually in a drug.",
    base: "Systematic review of 90 studies, 88% of them cross-sectional (Maghsoudi and colleagues 2022).",
    findings: ["Services appear to influence intentions and behaviour, particularly when results are unexpected."],
    ratios: [],
    certainty: "Weaker, mostly cross-sectional evidence.",
    tone: "weak",
  },
  {
    id: "education",
    group: "harm",
    name: "Safer-use education",
    what: "Information on reducing the risks of use.",
    base: "No review was read for this course.",
    findings: ["No claim is made here about how well it works."],
    ratios: [],
    certainty: "Not reviewed.",
    tone: "none",
  },
  {
    id: "aa",
    group: "treat",
    name: "AA and Twelve-Step Facilitation",
    what: "Peer-led mutual help, and a professional therapy that encourages AA involvement.",
    base: "Cochrane review of 27 studies, 10,565 participants (Kelly and colleagues 2020).",
    findings: [
      "Higher continuous abstinence at 12 months than other treatments such as CBT; the effect held at 24 and 36 months.",
      "About as good as other treatments on days abstinent, drinks per drinking day and alcohol-related consequences.",
      "Selection bias high in 11 studies, attrition bias high in 9.",
    ],
    ratios: [{ label: "Continuous abstinence at 12 months, 2 studies (1,936 people)", est: 1.21, lo: 1.03, hi: 1.42, kind: "abstinence", lowerFavours: false }],
    certainty: "High certainty for 12-month continuous abstinence; moderate for drinks per drinking day and consequences; very low for days abstinent.",
    tone: "good",
  },
  {
    id: "mi",
    group: "treat",
    name: "Motivational interviewing",
    what: "A collaborative conversation style that draws out a person's own reasons for change.",
    base: "Cochrane review of 93 studies, 22,776 participants (Schwenker and colleagues 2023).",
    findings: [
      "Against no intervention: standardised mean difference 0.48 straight after, 0.12 at medium term, no difference long term.",
      "Against usual treatment: mostly no or very small differences.",
      "69 of 93 studies at high risk of bias in at least one domain.",
    ],
    ratios: [],
    certainty: "Low or very low certainty.",
    tone: "weak",
  },
  {
    id: "cm",
    group: "treat",
    name: "Contingency management",
    what: "Small rewards for abstinence.",
    base: "Network meta-analysis of 50 trials, 6,942 participants, cocaine and amphetamine addiction only (De Crescenzo and colleagues 2018).",
    findings: ["Only contingency management combined with the community reinforcement approach beat usual care for abstinence."],
    ratios: [{ label: "Abstinence, with community reinforcement", est: 2.84, lo: 1.24, hi: 6.51, kind: "abstinence", lowerFavours: false }],
    certainty: "Limited by trial quality and lack of blinding; applies to stimulants only.",
    tone: "mid",
  },
];

const TONE: Record<Method["tone"], string> = { good: C.good, mid: C.a, weak: C.b, none: C.soft };

const W = 600;
const H = 70;
const PAD = { l: 16, r: 16 };
const LMIN = Math.log10(0.1);
const LMAX = Math.log10(10);
const x = (v: number) => PAD.l + ((Math.log10(v) - LMIN) / (LMAX - LMIN)) * (W - PAD.l - PAD.r);

function RatioRow({ r }: { r: Ratio }) {
  const crosses = r.lo <= 1 && r.hi >= 1;
  const col = crosses ? C.soft : C.good;
  const side = r.lowerFavours ? "left of 1 means less " + r.kind : "right of 1 means more " + r.kind;
  return (
    <div className="mt-2">
      <p className="text-sm">
        {r.label}: <strong className="tabular-nums">{r.est}</strong> <span className="text-muted tabular-nums">(95% CI {r.lo} to {r.hi})</span>
      </p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`${r.label}: ratio ${r.est}, interval ${r.lo} to ${r.hi}. ${crosses ? "The interval includes 1, so it is not statistically significant." : "The interval excludes 1."} On this outcome, ${side}.`}
      >
        {[0.1, 0.25, 0.5, 1, 2, 4, 10].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={8} y2={44} stroke={g === 1 ? "currentColor" : C.grid} strokeWidth={g === 1 ? 1.5 : 1} />
            <text x={x(g)} y={58} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <line x1={x(r.lo)} x2={x(r.hi)} y1={26} y2={26} stroke={col} strokeWidth="4" strokeLinecap="round" />
        <rect x={x(r.est) - 6} y={20} width={12} height={12} fill={col} />
      </svg>
      <p className="text-xs text-muted">
        {crosses ? "Interval includes 1: consistent with no difference." : "Interval excludes 1: statistically significant."} On this outcome, {side}.
      </p>
    </div>
  );
}

export function HarmReductionEvidence() {
  const [group, setGroup] = useState<"harm" | "treat">("harm");
  const list = METHODS.filter((m) => m.group === group);
  const [pick, setPick] = useState("nsp");
  const m = list.find((d) => d.id === pick) ?? list[0];

  return (
    <Frame
      title="The evidence, method by method"
      caption="Real results from the reviews in this lesson. Certainty descriptions are the reviews' own where they gave one (the Cochrane reviews of AA and motivational interviewing); otherwise they describe the type of evidence. Ratios are on a log scale. This summarises research; it is not treatment advice."
    >
      <div className="flex flex-wrap gap-2">
        <Pill
          active={group === "harm"}
          onClick={() => {
            setGroup("harm");
            setPick("nsp");
          }}
        >
          Harm reduction
        </Pill>
        <Pill
          active={group === "treat"}
          onClick={() => {
            setGroup("treat");
            setPick("aa");
          }}
        >
          Treatment and mutual help
        </Pill>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose a method">
        {list.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setPick(d.id)}
            aria-pressed={m.id === d.id}
            className={`rounded-full border-2 px-3 py-1 text-sm ${m.id === d.id ? "bg-foreground text-background" : ""}`}
            style={{ borderColor: TONE[d.tone] }}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-line p-4" aria-live="polite">
        <p className="font-semibold">{m.name}</p>
        <p className="text-sm text-muted">{m.what}</p>
        <p className="mt-2 text-sm">
          <span className="text-muted">Evidence base: </span>
          {m.base}
        </p>
        <ul className="mt-2 list-disc pl-5 text-sm">
          {m.findings.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        {m.ratios.map((r) => (
          <RatioRow key={r.label} r={r} />
        ))}
        <p className="mt-3 text-sm">
          <span className="mr-2 inline-block rounded-full border-2 px-2 py-0.5 text-xs font-semibold" style={{ borderColor: TONE[m.tone], color: m.tone === "none" ? undefined : TONE[m.tone] }}>
            Certainty
          </span>
          {m.certainty}
        </p>
      </div>
    </Frame>
  );
}

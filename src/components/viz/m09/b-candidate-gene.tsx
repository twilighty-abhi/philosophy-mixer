"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Real sample sizes from the studies in lesson w3-l1 (Caspi 2003, Culverhouse 2018, Border 2019).
const STUDIES = [
  {
    year: "2003",
    who: "Caspi and colleagues",
    lo: 847,
    hi: 847,
    n: "847 people",
    finding: "Reported that short-allele carriers were more likely to become depressed after stressful life events.",
    colour: C.b,
  },
  {
    year: "2018",
    who: "Culverhouse and colleagues",
    lo: 38802,
    hi: 38802,
    n: "38,802 people in 31 data sets",
    finding: "No significant stress-by-genotype interaction. Life stress was a strong risk factor; genotype alone had no effect.",
    colour: C.a,
  },
  {
    year: "2019",
    who: "Border and colleagues",
    lo: 62138,
    hi: 443264,
    n: "samples of 62,138 to 443,264 people",
    finding: "Preregistered test of 18 candidate genes: no clear support for any gene or any gene-by-environment interaction.",
    colour: C.a,
  },
];

const W = 640;
const H = 230;
const PAD = { l: 150, r: 24, t: 16, b: 40 };
const LOG_MIN = 2; // 100
const LOG_MAX = 6; // 1,000,000
const x = (n: number) => PAD.l + ((Math.log10(n) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (W - PAD.l - PAD.r);
const rowH = (H - PAD.t - PAD.b) / STUDIES.length;

export function CandidateGeneSampleSizes() {
  const [step, setStep] = useState(0);
  const shown = STUDIES.slice(0, step + 1);
  const cur = STUDIES[step];
  const ratio = Math.round(443264 / 847);

  return (
    <Frame
      title="The 5-HTTLPR story: sample sizes before and after"
      caption={`Real sample sizes from the three studies. The axis is logarithmic: each gridline is ten times the one before. The largest 2019 sample is about ${ratio} times the 2003 sample.`}
    >
      <div className="flex flex-wrap gap-2">
        {STUDIES.map((s, i) => (
          <Pill key={s.year} active={step === i} onClick={() => setStep(i)}>
            {s.year}: {s.who}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Sample sizes on a logarithmic scale. ${shown.map((s) => `${s.year}, ${s.who}: ${s.n}`).join(". ")}.`}
      >
        {[100, 1000, 10000, 100000, 1000000].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <text x={x(g)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g.toLocaleString("en-GB")}
            </text>
          </g>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
          people in the sample (log scale)
        </text>
        {STUDIES.map((s, i) => {
          const cy = PAD.t + rowH * i + rowH / 2;
          const on = i <= step;
          return (
            <g key={s.year} opacity={on ? 1 : 0.15}>
              <text x={PAD.l - 10} y={cy - 2} textAnchor="end" fontSize="12" fill="currentColor" fontWeight={i === step ? 700 : 400}>
                {s.who}
              </text>
              <text x={PAD.l - 10} y={cy + 13} textAnchor="end" fontSize="11" fill={C.soft}>
                {s.year}
              </text>
              <line x1={x(100)} x2={x(s.hi)} y1={cy} y2={cy} stroke={s.colour} strokeWidth="10" strokeLinecap="round" opacity={0.25} style={{ transition: "all 600ms ease" }} />
              {s.lo !== s.hi && <line x1={x(s.lo)} x2={x(s.hi)} y1={cy} y2={cy} stroke={s.colour} strokeWidth="10" strokeLinecap="round" />}
              <circle cx={x(s.lo)} cy={cy} r="7" fill={s.colour} />
              {s.lo !== s.hi && <circle cx={x(s.hi)} cy={cy} r="7" fill={s.colour} />}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 rounded-lg border border-line p-4 text-sm" aria-live="polite">
        <p>
          <strong>
            {cur.year}, {cur.who}
          </strong>{" "}
          <span className="text-muted">({cur.n})</span>
        </p>
        <p className="mt-1">{cur.finding}</p>
      </div>
      <div className="mt-2 flex gap-3 text-sm">
        <button type="button" className="text-accent underline underline-offset-2 disabled:opacity-40" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
          Previous
        </button>
        <button
          type="button"
          className="text-accent underline underline-offset-2 disabled:opacity-40"
          disabled={step === STUDIES.length - 1}
          onClick={() => setStep((s) => s + 1)}
        >
          Next study
        </button>
      </div>
    </Frame>
  );
}

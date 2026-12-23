"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Real events and numbers: the 1998 Lancet paper, its 2010 retraction, the 2011 BMJ
// investigation (Godlee, Smith and Marcovitch) and the 2014 meta-analysis (Taylor,
// Swerdfeger and Eslick). Odds ratios and intervals are from that meta-analysis.

type Event = { year: number; short: string; title: string; body: string };

const EVENTS: Event[] = [
  {
    year: 1998,
    short: "Paper",
    title: "1998: a paper on 12 children",
    body: "A paper in The Lancet described 12 children and was taken as linking the MMR vaccine to autism. Twelve children is far too few to show what causes a condition, but the paper helped start a vaccine scare that lasted decades.",
  },
  {
    year: 2010,
    short: "Retracted",
    title: "2010: The Lancet retracts the paper",
    body: "The journal formally retracted the paper, meaning it withdrew it from the scientific record. A retraction says the work should not be relied on.",
  },
  {
    year: 2011,
    short: "Investigation",
    title: "2011: the BMJ calls it fraudulent",
    body: "Editors at the BMJ (Godlee, Smith and Marcovitch) reported that none of the 12 cases could be reconciled with the descriptions in the paper, that the discrepancies all pointed one way, and that the lead author had an undisclosed conflict of interest through a lawsuit against vaccine manufacturers.",
  },
  {
    year: 2014,
    short: "Meta-analysis",
    title: "2014: over a million children, no link",
    body: "A meta-analysis pooled five cohort studies (1,256,407 children) and five case-control studies (9,920 children). It found no association between vaccines and autism.",
  },
];

// Odds ratios from Taylor and colleagues 2014. No interval is shown where the lesson's source gives none.
const ORS: { label: string; or: number; lo?: number; hi?: number }[] = [
  { label: "Any vaccination", or: 0.99, lo: 0.92, hi: 1.06 },
  { label: "MMR vaccine", or: 0.84, lo: 0.7, hi: 1.01 },
  { label: "Thimerosal", or: 1.0 },
  { label: "Mercury", or: 1.0 },
];

const W = 640;
const TL_H = 90;
const Y_START = 1996;
const Y_END = 2016;

function ForestPlot() {
  const H = 190;
  const PAD = { l: 140, r: 20, t: 14, b: 34 };
  const lo = 0.6;
  const hi = 1.4;
  const x = (v: number) => PAD.l + ((v - lo) / (hi - lo)) * (W - PAD.l - PAD.r);
  const row = (H - PAD.t - PAD.b) / ORS.length;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="mt-3 w-full"
      role="img"
      aria-label="Forest plot of odds ratios. Any vaccination 0.99 (0.92 to 1.06). MMR 0.84 (0.70 to 1.01). Thimerosal 1.00. Mercury 1.00. Every interval shown crosses 1, meaning no detectable association."
    >
      {[0.6, 0.8, 1, 1.2, 1.4].map((g) => (
        <g key={g}>
          <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={g === 1 ? "currentColor" : C.grid} strokeDasharray={g === 1 ? "4 3" : undefined} />
          <text x={x(g)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
            {g.toFixed(1)}
          </text>
        </g>
      ))}
      <text x={x(0.8)} y={H - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
        lower odds of autism
      </text>
      <text x={x(1.2)} y={H - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
        higher odds of autism
      </text>
      {ORS.map((o, i) => {
        const cy = PAD.t + row * i + row / 2;
        return (
          <g key={o.label}>
            <text x={8} y={cy + 4} fontSize="12" fill="currentColor">
              {o.label}
            </text>
            {o.lo !== undefined && o.hi !== undefined && <line x1={x(o.lo)} x2={x(o.hi)} y1={cy} y2={cy} stroke={C.a} strokeWidth="2.5" />}
            <rect x={x(o.or) - 5} y={cy - 5} width="10" height="10" fill={C.a} />
            <text x={W - PAD.r} y={cy + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {o.or.toFixed(2)}
              {o.lo !== undefined ? ` (${o.lo.toFixed(2)}-${o.hi?.toFixed(2)})` : ""}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function VaccineTimeline() {
  const [sel, setSel] = useState(0);
  const x = (yr: number) => 30 + ((yr - Y_START) / (Y_END - Y_START)) * (W - 60);
  const ev = EVENTS[sel];

  return (
    <Frame
      title="The vaccine claim, from publication to retraction"
      caption="Real events and real numbers. Odds ratios come from Taylor, Swerdfeger and Eslick (2014). An odds ratio of 1 means no difference; when the interval around it crosses 1, the data show no detectable association. No interval is drawn for thimerosal and mercury because only the point estimate is given here."
    >
      <svg viewBox={`0 0 ${W} ${TL_H}`} className="w-full" role="img" aria-label={`Timeline from 1998 to 2014. Selected: ${ev.title}.`}>
        <line x1={x(Y_START)} x2={x(Y_END)} y1={40} y2={40} stroke={C.soft} strokeWidth="2" />
        {[1996, 2000, 2004, 2008, 2012, 2016].map((yr) => (
          <text key={yr} x={x(yr)} y={78} textAnchor="middle" fontSize="11" fill={C.soft}>
            {yr}
          </text>
        ))}
        <line x1={x(1998)} x2={x(2010)} y1={40} y2={40} stroke={C.b} strokeWidth="4" />
        <text x={(x(1998) + x(2010)) / 2} y={60} textAnchor="middle" fontSize="11" fill={C.soft}>
          12 years in the record
        </text>
        {EVENTS.map((e, i) => (
          <g key={e.year}>
            <circle cx={x(e.year)} cy={40} r={i === sel ? 9 : 6} fill={i === sel ? C.a : C.soft} />
            <text x={x(e.year)} y={i % 2 === 0 ? 24 : 12} textAnchor="middle" fontSize="11" fill={i === sel ? "currentColor" : C.soft}>
              {e.year}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {EVENTS.map((e, i) => (
          <button
            key={e.year}
            type="button"
            aria-pressed={i === sel}
            onClick={() => setSel(i)}
            className={`rounded-full border px-3 py-1 text-sm ${i === sel ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {e.year} {e.short}
          </button>
        ))}
      </div>
      <div className="mt-3 text-sm">
        <p className="font-semibold">{ev.title}</p>
        <p className="mt-1">{ev.body}</p>
      </div>
      {sel === 3 && <ForestPlot />}
    </Frame>
  );
}

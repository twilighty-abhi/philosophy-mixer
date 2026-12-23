"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// How the word "gaslighting" travelled from a play to research scales. Dates are from the lesson's research brief.
// The clinical-adoption step has no confirmed date, so it is drawn as a span between the films and Stern (2007), not a point.
type Kind = "Fiction" | "Clinical and popular" | "Philosophy" | "Sociology" | "Measurement" | "Everyday language";

const KIND_COL: Record<Kind, string> = {
  Fiction: C.soft,
  "Clinical and popular": C.b,
  Philosophy: C.a,
  Sociology: C.a,
  Measurement: C.good,
  "Everyday language": C.bad,
};

const ITEMS: { year: number; label: string; kind: Kind; text: string; span?: [number, number] }[] = [
  {
    year: 1938,
    label: "Gas Light (play)",
    kind: "Fiction",
    text: "The play that gave the word. A husband manipulates his wife into doubting her own perceptions, among other things by dimming the gas lights and denying it.",
  },
  { year: 1940, label: "First film", kind: "Fiction", text: "The first of two film versions of the story." },
  { year: 1944, label: "Second film", kind: "Fiction", text: "The second film version of the story." },
  {
    year: 1975,
    span: [1944, 2007],
    label: "Clinicians adopt the term",
    kind: "Clinical and popular",
    text: "Clinicians and scholars began using the word for a pattern of manipulation in relationships. No date is confirmed for this step, so it is drawn as a span between the films and the popular books that later spread the term.",
  },
  {
    year: 2007,
    label: "Stern, The Gaslight Effect",
    kind: "Clinical and popular",
    text: "A clinician's popular book that helped spread the term. It is not a research study.",
  },
  {
    year: 2014,
    label: "Abramson",
    kind: "Philosophy",
    text: "A philosophical analysis: gaslighting aims to make someone feel their reactions are crazy or unreasonable, undermining their standing as an independent person with a legitimate point of view. No abstract is available online, so this summary is a reading of the paper and is unconfirmed.",
  },
  {
    year: 2019,
    label: "Sweet",
    kind: "Sociology",
    text: "A sociological account built on domestic violence as a case study: gaslighting draws its power from gender stereotypes, structural vulnerabilities and institutional inequalities, not only private psychology.",
  },
  {
    year: 2022,
    label: "Word of the year",
    kind: "Everyday language",
    text: "Named a dictionary word of the year, by now used for everything from a lie to a disagreement. The meaning has broadened far beyond the scholarly one.",
  },
  {
    year: 2023,
    label: "Workplace scale",
    kind: "Measurement",
    text: "Kukreja and Pandey publish a 12-item scale for workplace gaslighting, tested in three samples with 679 employees in total.",
  },
  {
    year: 2025,
    label: "Relationships scale",
    kind: "Measurement",
    text: "Hailes and colleagues publish the Gaslighting in Relationships Scale. Its psychometric details could not be confirmed for this course.",
  },
];

const W = 640;
const H = 170;
const Y0 = 1930;
const Y1 = 2030;
const PAD = { l: 16, r: 16 };

export function GaslightingTimeline() {
  const [sel, setSel] = useState(0);
  const x = (yr: number) => PAD.l + ((yr - Y0) / (Y1 - Y0)) * (W - PAD.l - PAD.r);
  const it = ITEMS[sel];
  const axisY = 110;

  return (
    <Frame
      title="How the word travelled: from a play to research scales"
      caption="Dates from the research brief. Click a point, or use the buttons, to see what each step added. Most of the research arrives only in the last decade, and the measurement studies are early and not yet replicated."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Timeline from 1938 to 2025. Selected: ${it.span ? "date not confirmed" : it.year}, ${it.label}.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={axisY} y2={axisY} stroke={C.soft} />
        {[1940, 1960, 1980, 2000, 2020].map((yr) => (
          <g key={yr}>
            <line x1={x(yr)} x2={x(yr)} y1={axisY} y2={axisY + 6} stroke={C.soft} />
            <text x={x(yr)} y={axisY + 20} fontSize="11" textAnchor="middle" fill={C.soft}>
              {yr}
            </text>
          </g>
        ))}
        {ITEMS.map((d, k) => {
          const active = k === sel;
          const lift = 20 + (k % 3) * 22;
          return (
            <g key={d.label} onClick={() => setSel(k)} style={{ cursor: "pointer" }}>
              {d.span ? (
                <rect
                  x={x(d.span[0])}
                  y={axisY - 6}
                  width={x(d.span[1]) - x(d.span[0])}
                  height="12"
                  rx="6"
                  fill={KIND_COL[d.kind]}
                  opacity={active ? 0.7 : 0.3}
                />
              ) : (
                <circle cx={x(d.year)} cy={axisY} r={active ? 8 : 5} fill={KIND_COL[d.kind]} stroke={active ? "currentColor" : "none"} strokeWidth="1.5" />
              )}
              {active && (
                <>
                  <line x1={x(d.year)} x2={x(d.year)} y1={axisY - 10} y2={axisY - lift - 4} stroke={C.soft} />
                  <text
                    x={Math.min(Math.max(x(d.year), 70), W - 70)}
                    y={axisY - lift - 10}
                    fontSize="13"
                    textAnchor="middle"
                    fill="currentColor"
                  >
                    {d.span ? "date not confirmed" : d.year}: {d.label}
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {ITEMS.map((d, k) => (
          <button
            key={d.label}
            type="button"
            aria-pressed={k === sel}
            onClick={() => setSel(k)}
            className={`rounded-full border px-2.5 py-0.5 text-xs ${k === sel ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {d.span ? "after 1944" : d.year} {d.label}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        <p>
          <span className="rounded px-1.5 py-0.5 text-xs" style={{ border: `1px solid ${KIND_COL[it.kind]}` }}>
            {it.kind}
          </span>{" "}
          <strong>{it.label}</strong>
        </p>
        <p className="mt-1">{it.text}</p>
      </div>
    </Frame>
  );
}

"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, pct } from "../shared";

// Illustrative model, not real data. Two clinicians each judge the same 100 people as
// "has the diagnosis" or "does not". Both call the same share of people cases (the
// prevalence slider). The overlap slider sets how often B agrees when A says yes.
// Raw agreement and Cohen's kappa are then computed from the resulting 2 x 2 table.

const N = 100;

// Bands used in the DSM-5 field trials (Regier and colleagues 2013). The top band is not
// one of the four confirmed in the brief, so it is labelled only as "above very good".
function band(k: number) {
  if (k >= 0.8) return { label: "above the 'very good' band", colour: C.good };
  if (k >= 0.6) return { label: "very good", colour: C.good };
  if (k >= 0.4) return { label: "good", colour: C.a };
  if (k >= 0.2) return { label: "questionable", colour: C.b };
  return { label: "unacceptable", colour: C.bad };
}

const PRESETS = [
  { label: "Common diagnosis", p: 0.4, s: 0.75 },
  { label: "Rare diagnosis, same overlap", p: 0.06, s: 0.75 },
  { label: "Rare diagnosis, weak overlap", p: 0.06, s: 0.35 },
];

export function KappaAgreement() {
  const [p, setP] = useState(0.4);
  const [s, setS] = useState(0.75);

  const aYes = Math.round(N * p);
  const both = Math.round(aYes * s);
  const onlyA = aYes - both;
  const onlyB = aYes - both;
  const neither = N - both - onlyA - onlyB;

  const po = (both + neither) / N;
  const pA = aYes / N;
  const pe = pA * pA + (1 - pA) * (1 - pA);
  const kappa = pe >= 1 ? 1 : (po - pe) / (1 - pe);
  const b = band(kappa);

  // Order dots so each category forms a block.
  const cats: { key: string; label: string; n: number; fill: string; stroke: string }[] = [
    { key: "both", label: "Both say yes", n: both, fill: C.a, stroke: C.a },
    { key: "a", label: "Only A says yes", n: onlyA, fill: C.bad, stroke: C.bad },
    { key: "b", label: "Only B says yes", n: onlyB, fill: C.b, stroke: C.b },
    { key: "neither", label: "Both say no", n: neither, fill: "none", stroke: C.soft },
  ];
  const dots: { fill: string; stroke: string }[] = [];
  for (const c of cats) for (let i = 0; i < c.n; i++) dots.push({ fill: c.fill, stroke: c.stroke });

  const W = 640;
  const H = 170;
  const cell = 30;
  const x0 = (W - cell * 20) / 2;

  return (
    <Frame
      title="Try it: agreement is not the same as kappa"
      caption="An illustrative model of two clinicians judging 100 people, not real data. Kappa corrects raw agreement for the agreement you would get by chance. When a diagnosis is rare, two raters agree on most people just by both saying 'no', so a high percentage can hide poor agreement on who actually has the condition. Band labels follow the DSM-5 field trials."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((pr) => (
          <Pill
            key={pr.label}
            active={Math.abs(p - pr.p) < 1e-9 && Math.abs(s - pr.s) < 1e-9}
            onClick={() => {
              setP(pr.p);
              setS(pr.s);
            }}
          >
            {pr.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 grid gap-2">
        <Slider label="Share each clinician calls a case" value={p} min={0.02} max={0.5} step={0.01} onChange={setP} format={(v) => pct(v)} />
        <Slider label="When A says yes, B agrees" value={s} min={0} max={1} step={0.05} onChange={setS} format={(v) => pct(v)} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`100 people judged by two clinicians: ${both} both yes, ${onlyA} only A yes, ${onlyB} only B yes, ${neither} both no. Raw agreement ${pct(po)}, kappa ${kappa.toFixed(2)}, ${b.label}.`}
      >
        {dots.map((d, i) => {
          const col = i % 20;
          const row = Math.floor(i / 20);
          return <circle key={i} cx={x0 + col * cell + cell / 2} cy={14 + row * cell + cell / 2} r={10} fill={d.fill} stroke={d.stroke} strokeWidth="1.5" />;
        })}
      </svg>
      <div className="mt-1 flex flex-wrap gap-4 text-sm">
        {cats.map((c) => (
          <span key={c.key} className="flex items-center gap-2">
            <svg width="14" height="14" aria-hidden="true">
              <circle cx="7" cy="7" r="5.5" fill={c.fill} stroke={c.stroke} strokeWidth="1.5" />
            </svg>
            {c.label}: <span className="tabular-nums">{c.n}</span>
          </span>
        ))}
      </div>
      <div className="mt-3 grid gap-1 text-sm sm:grid-cols-3">
        <p>
          Raw agreement: <strong className="tabular-nums">{pct(po)}</strong>
        </p>
        <p>
          Agreement expected by chance: <strong className="tabular-nums">{pct(pe)}</strong>
        </p>
        <p>
          Kappa: <strong className="tabular-nums">{kappa.toFixed(2)}</strong>{" "}
          <span style={{ color: b.colour }} className="font-semibold">
            ({b.label})
          </span>
        </p>
      </div>
    </Frame>
  );
}

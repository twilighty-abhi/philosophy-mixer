"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

// Illustrative model, not real data. 400 made-up children, each with two related trait scores
// (inattention, hyperactivity-impulsivity) in standard-deviation units. A child is "flagged" when
// either score passes the cut-off. The optional relative-age setting adds a made-up bump to the
// rated scores of the youngest quarter of the class, to mimic being judged against older classmates.
// Real diagnosis also needs impairment, age-inappropriateness and clinical judgement.

const N = 400;
const W = 640;
const H = 360;
const PAD = { l: 44, r: 14, t: 12, b: 40 };
const LO = -3;
const HI = 4;
const AGE_BUMP = 0.35;

function makeChildren() {
  const r = rng(21);
  return Array.from({ length: N }, (_, i) => {
    const shared = gauss(r);
    return {
      inatt: 0.7 * shared + 0.71 * gauss(r),
      hyper: 0.7 * shared + 0.71 * gauss(r),
      youngest: i % 4 === 0,
    };
  });
}

const CHILDREN = makeChildren();

export function AdhdTraitCutoff() {
  const [cut, setCut] = useState(1.8);
  const [ageEffect, setAgeEffect] = useState(false);

  const rated = useMemo(
    () =>
      CHILDREN.map((c) => {
        const bump = ageEffect && c.youngest ? AGE_BUMP : 0;
        return { ...c, i: c.inatt + bump, h: c.hyper + bump };
      }),
    [ageEffect],
  );

  const flagged = (c: { i: number; h: number }, k: number) => c.i >= k || c.h >= k;
  const total = rated.filter((c) => flagged(c, cut)).length;
  const near = rated.filter((c) => flagged(c, cut - 0.25) !== flagged(c, cut + 0.25)).length;
  const young = rated.filter((c) => c.youngest);
  const pYoung = young.filter((c) => flagged(c, cut)).length / young.length;
  const youngOwnAge = CHILDREN.filter((c) => c.youngest);
  const pYoungOwn = youngOwnAge.filter((c) => flagged({ i: c.inatt, h: c.hyper }, cut)).length / youngOwnAge.length;

  const x = (v: number) => PAD.l + ((v - LO) / (HI - LO)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (v - LO) / (HI - LO)) * (H - PAD.t - PAD.b);
  const clampV = (v: number) => Math.max(LO + 0.05, Math.min(HI - 0.05, v));
  const xc = x(cut);
  const yc = y(cut);
  const p = (v: number) => `${(v * 100).toFixed(0)}%`;

  return (
    <Frame
      title="Try it: two traits, one line"
      caption="An illustrative model with 400 made-up children, not real data. Both traits vary smoothly across everyone, and the cut-off is a choice placed on that continuum. Real diagnosis also requires that symptoms are beyond what is typical for age and cause impairment, judged by a clinician. The size of the relative-age bump is invented to show the direction of the real finding, not its size."
    >
      <Slider label="Cut-off (standard deviations above average)" value={cut} min={1} max={3} step={0.1} onChange={setCut} format={(v) => v.toFixed(1)} />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted">Rating of the youngest in each class:</span>
        <Pill active={!ageEffect} onClick={() => setAgeEffect(false)}>
          Compared with children their own age
        </Pill>
        <Pill active={ageEffect} onClick={() => setAgeEffect(true)}>
          Compared with older classmates
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Scatter of 400 made-up children by inattention and hyperactivity-impulsivity. With a cut-off of ${cut.toFixed(1)}, ${total} are flagged and ${near} sit close to the line. Youngest quarter flagged: ${p(pYoung)}, against ${p(pYoungOwn)} when compared with their own age.`}
      >
        <path
          d={`M ${xc} ${PAD.t} L ${W - PAD.r} ${PAD.t} L ${W - PAD.r} ${H - PAD.b} L ${xc} ${H - PAD.b} L ${xc} ${yc} L ${PAD.l} ${yc} L ${PAD.l} ${PAD.t} Z`}
          fill={C.b}
          opacity="0.12"
        />
        {[-2, 0, 2, 4].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
            <text x={x(g)} y={H - PAD.b + 14} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <line x1={xc} x2={xc} y1={PAD.t} y2={H - PAD.b} stroke={C.b} strokeWidth="2" strokeDasharray="5 4" />
        <line x1={PAD.l} x2={W - PAD.r} y1={yc} y2={yc} stroke={C.b} strokeWidth="2" strokeDasharray="5 4" />
        {rated.map((c, k) => {
          const f = flagged(c, cut);
          return (
            <circle
              key={k}
              cx={x(clampV(c.i))}
              cy={y(clampV(c.h))}
              r={c.youngest && ageEffect ? 3.6 : 3}
              fill={f ? C.b : c.youngest && ageEffect ? C.a : C.soft}
              opacity={f ? 0.95 : 0.55}
            />
          );
        })}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 6} textAnchor="middle" fontSize="12" fill="currentColor">
          Inattention score
        </text>
        <text x={12} y={(PAD.t + H - PAD.b) / 2} textAnchor="middle" fontSize="12" fill="currentColor" transform={`rotate(-90 12 ${(PAD.t + H - PAD.b) / 2})`}>
          Hyperactivity-impulsivity score
        </text>
      </svg>
      <div className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
        <p>
          Flagged: <strong className="tabular-nums">{total}</strong> of {N} ({p(total / N)})
        </p>
        <p>
          Within a quarter of a unit of the line: <strong className="tabular-nums">{near}</strong>
        </p>
        <p>
          Youngest quarter of the class flagged: <strong className="tabular-nums">{p(pYoung)}</strong>
        </p>
        <p>
          The same children compared with their own age: <strong className="tabular-nums">{p(pYoungOwn)}</strong>
        </p>
      </div>
    </Frame>
  );
}

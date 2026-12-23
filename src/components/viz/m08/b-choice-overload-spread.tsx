"use client";

import { useState } from "react";
import { C, Frame, Pill, gauss, rng } from "../shared";

const N = 63; // conditions pooled by Scheibehenne, Greifeneder and Todd (2010)
const W = 640;
const H = 190;
const PAD = { l: 20, r: 20, t: 16, b: 40 };
const R = 2.2; // axis range in illustrative units

// Illustrative only. The dots are simulated: 63 values centred on zero with a wide
// spread, matching the meta-analysis's description ("mean effect virtually zero,
// considerable variance"). They are not the real study results. The jam study's
// dot is placed on the "more choice hurts" side because that was its direction;
// its exact size is not known here.
function makeDots() {
  const rand = rng(11);
  const raw = Array.from({ length: N - 1 }, () => 0.6 * gauss(rand));
  const mean = raw.reduce((a, b) => a + b, 0) / raw.length;
  const vals = raw.map((v) => Math.max(-R + 0.1, Math.min(R - 0.1, v - mean)));
  vals.push(1.5); // the jam study
  // stack dots into a simple beeswarm by rounding to bins
  const bins = new Map<number, number>();
  return vals.map((v, i) => {
    const b = Math.round(v / 0.12);
    const k = bins.get(b) ?? 0;
    bins.set(b, k + 1);
    return { v: b * 0.12, k, jam: i === N - 1 };
  });
}

const DOTS = makeDots();

type View = "one" | "pick" | "all";

export function ChoiceOverloadSpread() {
  const dots = DOTS;
  const [view, setView] = useState<View>("one");
  const x = (v: number) => PAD.l + ((v + R) / (2 * R)) * (W - PAD.l - PAD.r);
  const base = H - PAD.b;
  const hurts = dots.filter((d) => d.v > 0.5).length;
  const helps = dots.filter((d) => d.v < -0.5).length;
  const mean = dots.reduce((a, d) => a + d.v, 0) / dots.length;

  const shown = (d: (typeof dots)[number]) => view === "all" || d.jam || (view === "pick" && d.v > 0.5);
  const label =
    view === "one"
      ? "One study: the jam study, on the side where more choice reduced buying."
      : view === "pick"
        ? `Only the ${hurts} simulated conditions with a clear choice-overload effect are shown.`
        : `All ${N} simulated conditions. ${hurts} show more choice hurting, ${helps} show more choice helping, and the average sits near zero.`;

  return (
    <Frame
      title="One famous study against 63 conditions"
      caption="Illustrative, not real study results. The dots are simulated to match how Scheibehenne and colleagues (2010) described their 63 conditions from 50 experiments (N = 5,036): an average effect of virtually zero with considerable variation. The jam study is placed by direction only."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={view === "one"} onClick={() => setView("one")}>
          The famous study
        </Pill>
        <Pill active={view === "pick"} onClick={() => setView("pick")}>
          Only the headline-friendly results
        </Pill>
        <Pill active={view === "all"} onClick={() => setView("all")}>
          Everything pooled
        </Pill>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={label}>
        <line x1={PAD.l} x2={W - PAD.r} y1={base} y2={base} stroke={C.soft} />
        <line x1={x(0)} x2={x(0)} y1={PAD.t} y2={base} stroke="currentColor" strokeDasharray="3 3" />
        <text x={x(0)} y={base + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
          no effect
        </text>
        <text x={PAD.l} y={base + 30} fontSize="11" fill={C.soft}>
          ← more choice helped
        </text>
        <text x={W - PAD.r} y={base + 30} textAnchor="end" fontSize="11" fill={C.soft}>
          more choice hurt (overload) →
        </text>
        {dots.map((d, i) =>
          shown(d) ? (
            <circle
              key={i}
              cx={x(d.v)}
              cy={base - 7 - d.k * 11}
              r={d.jam ? 6 : 4.5}
              fill={d.jam ? C.b : C.a}
              stroke={d.jam ? "currentColor" : "none"}
            />
          ) : null,
        )}
        {view === "all" && (
          <g>
            <line x1={x(mean)} x2={x(mean)} y1={PAD.t} y2={base} stroke={C.good} strokeWidth="2.5" />
            <text x={x(mean) + 6} y={PAD.t + 10} fontSize="12" fill={C.good}>
              average
            </text>
          </g>
        )}
        {dots
          .filter((d) => d.jam)
          .map((d) => (
            <text key="jam" x={x(d.v)} y={base - 20 - d.k * 11} textAnchor="middle" fontSize="11" fill="currentColor">
              jam study
            </text>
          ))}
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {view === "one" && "On its own, the jam study suggests a clear rule: more choice means fewer sales."}
        {view === "pick" && `A writer who only reports these ${hurts} results tells a strong story. It is not the whole picture.`}
        {view === "all" &&
          "Pooled together, the effect averages out near zero, but the spread is wide. That spread is why a later meta-analysis (Chernev and colleagues 2015) looked for the conditions that decide when overload appears."}
      </p>
    </Frame>
  );
}

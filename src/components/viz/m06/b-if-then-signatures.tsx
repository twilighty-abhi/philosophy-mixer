"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Invented example in the style of Shoda, Mischel and Wright's (1994) summer-camp study.
// Two children have the same average aggression but different if-then profiles.
const SITUATIONS = ["Teased by a peer", "Warned by an adult", "Praised by an adult", "Approached by a peer", "Punished by an adult"];
const PEOPLE = {
  jo: { label: "Jo", values: [8, 2, 1, 6, 3] },
  max: { label: "Max", values: [2, 7, 2, 1, 8] },
};
type Who = keyof typeof PEOPLE | "both";

const W = 640;
const H = 250;
const PAD = { l: 34, r: 12, t: 14, b: 50 };
const MAX = 10;

export function IfThenSignatures() {
  const [who, setWho] = useState<Who>("both");
  const avg = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
  const gw = (W - PAD.l - PAD.r) / SITUATIONS.length;
  const y = (v: number) => PAD.t + (1 - v / MAX) * (H - PAD.t - PAD.b);
  const shown: (keyof typeof PEOPLE)[] = who === "both" ? ["jo", "max"] : [who];
  const colour = { jo: C.a, max: C.b };
  const bw = Math.min(40, (gw - 20) / shown.length);
  const label = shown
    .map((k) => `${PEOPLE[k].label}: ${SITUATIONS.map((s, i) => `${s} ${PEOPLE[k].values[i]}`).join(", ")}; average ${avg(PEOPLE[k].values).toFixed(1)}`)
    .join(". ");

  return (
    <Frame
      title="Try it: same average, different personality"
      caption="An invented example, not data. It shows the idea of an if-then signature: Jo and Max are equally aggressive on average (dashed line), but in completely different situations. In the real summer-camp study, children's situation profiles were moderately stable over six weeks."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={who === "both"} onClick={() => setWho("both")}>
          Both
        </Pill>
        <Pill active={who === "jo"} onClick={() => setWho("jo")}>
          Jo only
        </Pill>
        <Pill active={who === "max"} onClick={() => setWho("max")}>
          Max only
        </Pill>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        {shown.map((k) => (
          <span key={k} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: colour[k] }} />
            {PEOPLE[k].label}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label={`Aggression by situation, on a 0 to 10 scale. ${label}.`}>
        {[0, 5, 10].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        {SITUATIONS.map((s, i) => {
          const cx = PAD.l + gw * i + gw / 2;
          const x0 = cx - (bw * shown.length) / 2;
          const words = s.split(" ");
          const mid = Math.ceil(words.length / 2);
          return (
            <g key={s}>
              {shown.map((k, j) => {
                const v = PEOPLE[k].values[i];
                return <rect key={k} x={x0 + j * bw + 2} y={y(v)} width={bw - 4} height={H - PAD.b - y(v)} rx="3" fill={colour[k]} style={{ transition: "all 250ms ease" }} />;
              })}
              <text x={cx} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill="currentColor">
                {words.slice(0, mid).join(" ")}
              </text>
              <text x={cx} y={H - PAD.b + 30} textAnchor="middle" fontSize="11" fill="currentColor">
                {words.slice(mid).join(" ")}
              </text>
            </g>
          );
        })}
        <line x1={PAD.l} x2={W - PAD.r} y1={y(avg(PEOPLE.jo.values))} y2={y(avg(PEOPLE.jo.values))} stroke="currentColor" strokeDasharray="5 4" opacity={0.6} />
        <text x={W - PAD.r} y={y(avg(PEOPLE.jo.values)) - 5} textAnchor="end" fontSize="11" fill={C.soft}>
          average for both: {avg(PEOPLE.jo.values).toFixed(1)}
        </text>
      </svg>
      <p className="mt-1 text-sm" aria-live="polite">
        {who === "jo" && "Jo: if teased or approached by a peer, then aggressive. With adults, calm."}
        {who === "max" && "Max: if warned or punished by an adult, then aggressive. With peers, calm."}
        {who === "both" && "A trait score would rate them the same. Knowing their signatures lets you predict who will flare up, and when."}
      </p>
    </Frame>
  );
}

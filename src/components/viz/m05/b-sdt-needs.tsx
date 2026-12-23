"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const NEEDS = [
  { key: "autonomy", label: "Autonomy", q: "I feel I choose what I do and stand behind it" },
  { key: "competence", label: "Competence", q: "I feel effective and capable" },
  { key: "relatedness", label: "Relatedness", q: "I feel connected to people who care about me" },
] as const;
const AREAS = ["Work or study", "Home", "Free time"] as const;
type Area = (typeof AREAS)[number];
type Scores = [number, number, number];
const COLOURS = [C.a, C.b, C.good];

export function SdtNeedsRating() {
  const [area, setArea] = useState<Area>("Work or study");
  const [scores, setScores] = useState<Record<Area, Scores>>({
    "Work or study": [4, 4, 4],
    Home: [4, 4, 4],
    "Free time": [4, 4, 4],
  });
  const cur = scores[area];
  const S = 300;
  const cx = S / 2;
  const cy = S / 2 + 14;
  const rMax = 110;
  const angle = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / 3;
  const pt = (i: number, v: number) => {
    const r = (v / 7) * rMax;
    return [cx + r * Math.cos(angle(i)), cy + r * Math.sin(angle(i))] as const;
  };
  const poly = (s: Scores) => s.map((v, i) => pt(i, v).join(",")).join(" ");
  const lowest = NEEDS[cur.indexOf(Math.min(...cur))].label;
  const flat = Math.max(...cur) === Math.min(...cur);

  return (
    <Frame
      title="Try it: rate your three needs"
      caption="Your own quick ratings on a 1 to 7 scale, not a validated questionnaire and not a diagnosis. The point is to see the three needs as separate things that can be high in one part of life and low in another."
    >
      <div className="flex flex-wrap gap-2">
        {AREAS.map((a) => (
          <Pill key={a} active={area === a} onClick={() => setArea(a)}>
            {a}
          </Pill>
        ))}
      </div>
      <div className="mt-3 grid gap-2">
        {NEEDS.map((n, i) => (
          <div key={n.key}>
            <p className="text-sm">
              <strong>{n.label}:</strong> <span className="text-muted">{n.q}</span>
            </p>
            <Slider
              label={`${n.label} (${area.toLowerCase()})`}
              value={cur[i]}
              min={1}
              max={7}
              step={1}
              onChange={(v) => setScores((s) => ({ ...s, [area]: s[area].map((x, j) => (j === i ? v : x)) as Scores }))}
              format={(v) => `${v} / 7`}
            />
          </div>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${S} ${S}`}
        className="mx-auto mt-3 w-full max-w-sm"
        role="img"
        aria-label={`Three-need chart. ${AREAS.map((a) => `${a}: autonomy ${scores[a][0]}, competence ${scores[a][1]}, relatedness ${scores[a][2]}`).join(". ")}.`}
      >
        {[1, 3, 5, 7].map((g) => (
          <polygon key={g} points={poly([g, g, g])} fill="none" stroke={C.grid} />
        ))}
        {NEEDS.map((n, i) => {
          const [x, y] = pt(i, 7);
          const [lx, ly] = pt(i, 8.1);
          return (
            <g key={n.key}>
              <line x1={cx} y1={cy} x2={x} y2={y} stroke={C.grid} />
              <text x={lx} y={ly + 4} textAnchor="middle" fontSize="13" fill="currentColor">
                {n.label}
              </text>
            </g>
          );
        })}
        {AREAS.map((a, ai) => (
          <polygon
            key={a}
            points={poly(scores[a])}
            fill={COLOURS[ai]}
            fillOpacity={a === area ? 0.25 : 0.05}
            stroke={COLOURS[ai]}
            strokeWidth={a === area ? 2.5 : 1}
            strokeDasharray={a === area ? undefined : "4 4"}
          />
        ))}
      </svg>
      <div className="flex flex-wrap justify-center gap-4 text-sm">
        {AREAS.map((a, ai) => (
          <span key={a} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: COLOURS[ai] }} />
            {a}
          </span>
        ))}
      </div>
      <p className="mt-2 text-sm" aria-live="polite">
        {flat
          ? `In ${area.toLowerCase()}, your three ratings are level. Try moving them to match how this part of life really feels.`
          : `In ${area.toLowerCase()}, your lowest need is ${lowest.toLowerCase()}. The theory predicts that a thwarted need drags motivation and well-being down even when the others are fine.`}
      </p>
    </Frame>
  );
}

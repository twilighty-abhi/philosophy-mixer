"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Out = "often" | "rarely";
type Cond = { key: string; label: string; observed: Out; source: string; always?: boolean };
type Hyp = { key: string; label: string; predicts: Record<string, Out> };

// Observed outcomes are the qualitative pattern reported in the research brief:
// Gallup (1970) for the first two conditions, Kohda and colleagues (2019) for all four.
const CONDS: Cond[] = [
  { key: "test", label: "Marked, mirror present", observed: "often", source: "Gallup 1970; Kohda et al. 2019", always: true },
  { key: "nomirror", label: "Marked, no mirror", observed: "rarely", source: "Gallup 1970; Kohda et al. 2019" },
  { key: "clear", label: "Transparent mark, mirror present", observed: "rarely", source: "Kohda et al. 2019" },
  { key: "nomark", label: "No mark, mirror present", observed: "rarely", source: "Kohda et al. 2019" },
];

const HYPS: Hyp[] = [
  {
    key: "self",
    label: "It recognises the reflection as its own body",
    predicts: { test: "often", nomirror: "rarely", clear: "rarely", nomark: "rarely" },
  },
  {
    key: "feel",
    label: "It can feel the mark (an itch or a touch on the skin)",
    predicts: { test: "often", nomirror: "often", clear: "often", nomark: "rarely" },
  },
  {
    key: "groom",
    label: "A mirror just makes it groom or scrape itself more",
    predicts: { test: "often", nomirror: "rarely", clear: "often", nomark: "often" },
  },
];

const W = 520;
const H = 150;

export function MarkTestControls() {
  const [on, setOn] = useState<Record<string, boolean>>({ test: true, nomirror: false, clear: false, nomark: false });
  const active = CONDS.filter((c) => on[c.key]);
  const survives = (h: Hyp) => active.every((c) => h.predicts[c.key] === c.observed);
  const alive = HYPS.filter(survives);

  return (
    <Frame
      title="Try it: what do the control conditions rule out?"
      caption="A logic exercise built on the qualitative pattern the brief reports (touching or scraping the mark often or rarely). It is not a plot of trial counts. Even when only one explanation survives, the test cannot say how rich the animal's self-understanding is."
    >
      <p className="text-sm text-muted">Turn on control conditions and watch which explanations survive.</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {CONDS.map((c) => (
          <label key={c.key} className={`flex items-start gap-2 rounded-md border border-line p-2 text-sm ${c.always ? "opacity-80" : ""}`}>
            <input
              type="checkbox"
              className="mt-1"
              checked={on[c.key]}
              disabled={c.always}
              onChange={(e) => setOn((o) => ({ ...o, [c.key]: e.target.checked }))}
            />
            <span>
              <span className="font-medium">{c.label}</span>
              {on[c.key] && (
                <span className="block text-muted">
                  Touched or scraped the mark area: <strong>{c.observed}</strong> ({c.source})
                </span>
              )}
            </span>
          </label>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`With ${active.length} of 4 conditions on, ${alive.length} of 3 explanations fit the results: ${alive.map((h) => h.label).join("; ")}.`}
      >
        {HYPS.map((h, i) => {
          const y = 10 + i * 46;
          const ok = survives(h);
          const clash = active.find((c) => h.predicts[c.key] !== c.observed);
          return (
            <g key={h.key} opacity={ok ? 1 : 0.55}>
              <rect x={4} y={y} width={W - 8} height={38} rx={8} fill="none" stroke={ok ? C.good : C.bad} strokeWidth="2" />
              <text x={18} y={y + 17} fontSize="13" fill="currentColor" textDecoration={ok ? undefined : "line-through"}>
                {h.label}
              </text>
              <text x={18} y={y + 32} fontSize="11" fill={ok ? C.good : C.bad}>
                {ok
                  ? "Fits every condition shown so far"
                  : `Ruled out: predicts "${h.predicts[clash!.key]}" for "${clash!.label.toLowerCase()}"`}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {alive.length > 1
          ? `${alive.length} explanations still fit. The main condition alone cannot tell them apart.`
          : "Only self-recognition of the body fits. What it cannot tell you: whether the animal has a rich self-concept, or only a narrow bodily self-recognition."}
      </p>
    </Frame>
  );
}

"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Key = "gnw" | "iit" | "rpt";

const THEORIES: Record<Key, { name: string; short: string; who: string }> = {
  gnw: { name: "Global neuronal workspace", short: "Workspace", who: "Dehaene and Changeux 2011 (Baars 1988 for the earlier psychological version)" },
  iit: { name: "Integrated information theory", short: "Integrated information", who: "Tononi and colleagues 2016" },
  rpt: { name: "Recurrent processing", short: "Recurrent processing", who: "Lamme 2006" },
};

const ROWS: { q: string; cells: Record<Key, string> }[] = [
  {
    q: "What makes information conscious?",
    cells: {
      gnw: "Being broadcast across a large network of neurons, so many brain systems can use it at once.",
      iit: "Consciousness corresponds to the amount and structure of integrated cause-effect information in a physical system, called phi.",
      rpt: "Sensory areas engaging in recurrent, feedback processing.",
    },
  },
  {
    q: "Where in the brain?",
    cells: {
      gnw: "A network especially in frontal and parietal cortex.",
      iit: "The posterior (back) cortex.",
      rpt: "Sensory areas, even without broadcast to the front of the brain.",
    },
  },
  {
    q: "When?",
    cells: {
      gnw: "A sudden, self-sustaining \"ignition\" about a third of a second after the stimulus appears.",
      iit: "Predicts sustained synchronisation within posterior cortex.",
      rpt: "Not covered in this course's sources.",
    },
  },
  {
    q: "Experience and access",
    cells: {
      gnw: "Consciousness is information made globally available, so it is tied closely to access.",
      iit: "Starts from axioms about experience itself. Implies that some simple, highly integrated systems could be conscious.",
      rpt: "Experience can arise without frontal broadcast, which separates experience from access.",
    },
  },
  {
    q: "What the 2025 adversarial test found",
    cells: {
      gnw: "Ignition at stimulus offset, and rich representation in prefrontal cortex, were only partly supported.",
      iit: "Sustained synchronisation within posterior cortex was not supported.",
      rpt: "Not part of the 2025 test.",
    },
  },
  {
    q: "Status",
    cells: {
      gnw: "A leading theory. Some predictions fitted the 2025 data; key claims were challenged.",
      iit: "Very controversial. A 2023 public letter signed by more than 100 scholars called it pseudoscience; others, including Anil Seth, called the letter inflammatory.",
      rpt: "One of several other theories, alongside higher-order theories.",
    },
  },
];

const W = 360;
const H = 240;

// Schematic side view of a brain, front to the left. Not anatomical.
function Brain({ which }: { which: Key }) {
  const front = which === "gnw";
  const top = which === "gnw";
  const back = which === "iit" || which === "rpt";
  const on = (active: boolean) => (active ? C.a : C.grid);
  const label =
    which === "gnw"
      ? "Schematic brain with frontal and parietal regions highlighted and arrows broadcasting outward."
      : which === "iit"
        ? "Schematic brain with the posterior cortex highlighted as a densely interconnected zone."
        : "Schematic brain with sensory areas at the back highlighted and feedback loops drawn within them.";
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-sm" role="img" aria-label={label}>
      <path d="M40,140 C30,70 110,20 190,26 C270,30 330,70 326,130 C322,180 280,200 230,196 L210,214 L190,196 C130,204 50,200 40,140 Z" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="2" />
      <path d="M50,120 C55,70 100,45 140,40 L150,140 Z" fill={on(front)} fillOpacity={front ? 0.35 : 1} />
      <path d="M150,40 C200,30 245,40 265,60 L220,130 L150,140 Z" fill={on(top)} fillOpacity={top ? 0.35 : 1} />
      <path d="M265,60 C305,85 325,120 318,150 C300,185 260,192 230,190 L220,130 Z" fill={on(back)} fillOpacity={back ? 0.4 : 1} />
      <text x="88" y="100" fontSize="11" fill={C.soft} textAnchor="middle">frontal</text>
      <text x="200" y="80" fontSize="11" fill={C.soft} textAnchor="middle">parietal</text>
      <text x="275" y="150" fontSize="11" fill={C.soft} textAnchor="middle">posterior</text>
      <text x="40" y="225" fontSize="10" fill={C.soft}>front</text>
      <text x="320" y="225" fontSize="10" fill={C.soft} textAnchor="end">back</text>
      {which === "gnw" &&
        [
          [120, 90, 60, 160],
          [200, 80, 280, 140],
          [160, 100, 230, 170],
          [130, 110, 300, 100],
        ].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.b} strokeWidth="2" markerEnd="url(#ct-arrow)" />
        ))}
      {which === "iit" &&
        [
          [250, 110],
          [285, 125],
          [270, 160],
          [240, 150],
          [300, 150],
        ].flatMap(([x1, y1], i, all) =>
          all.slice(i + 1).map(([x2, y2], j) => <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.b} strokeWidth="1.5" />),
        )}
      {which === "rpt" && (
        <>
          <path d="M245,150 C255,115 300,115 300,140" fill="none" stroke={C.b} strokeWidth="2" markerEnd="url(#ct-arrow)" />
          <path d="M300,150 C290,180 250,180 248,160" fill="none" stroke={C.b} strokeWidth="2" markerEnd="url(#ct-arrow)" />
        </>
      )}
      <defs>
        <marker id="ct-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={C.b} />
        </marker>
      </defs>
    </svg>
  );
}

export function ConsciousnessTheories() {
  const [which, setWhich] = useState<Key>("gnw");
  const keys: Key[] = ["gnw", "iit", "rpt"];

  return (
    <Frame
      title="Three theories of consciousness, side by side"
      caption="The brain drawing is a schematic, not anatomy, and the arrows are a cartoon of each idea. Cells marked as not covered are gaps in this course's sources, not gaps in the theories. Choose a theory to highlight its column."
    >
      <div className="flex flex-wrap gap-2">
        {keys.map((k) => (
          <Pill key={k} active={which === k} onClick={() => setWhich(k)}>
            {THEORIES[k].name}
          </Pill>
        ))}
      </div>
      <div className="mt-3 grid items-center gap-4 sm:grid-cols-[1fr_1.3fr]">
        <Brain which={which} />
        <div className="text-sm">
          <p className="font-semibold">{THEORIES[which].name}</p>
          <p className="text-muted">{THEORIES[which].who}</p>
          <p className="mt-2">{ROWS[0].cells[which]}</p>
        </div>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead>
            <tr>
              <th className="w-36 border-b border-line p-2" />
              {keys.map((k) => (
                <th key={k} scope="col" className={`border-b border-line p-2 ${which === k ? "bg-foreground/5" : ""}`}>
                  <button type="button" onClick={() => setWhich(k)} className="text-left font-semibold underline-offset-2 hover:underline">
                    {THEORIES[k].short}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.q} className="align-top">
                <th scope="row" className="border-b border-line p-2 font-medium text-muted">
                  {r.q}
                </th>
                {keys.map((k) => (
                  <td key={k} className={`border-b border-line p-2 ${which === k ? "bg-foreground/5" : ""}`}>
                    {r.cells[k]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

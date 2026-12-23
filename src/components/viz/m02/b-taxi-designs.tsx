"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Verdict = "addressed" | "partly" | "not" | "na";
type Rival = { id: string; label: string; claim: string; y2000: [Verdict, string]; y2011: [Verdict, string] };

const RIVALS: Rival[] = [
  {
    id: "born",
    label: "Born that way",
    claim: "People who already have a larger posterior hippocampus are drawn to the job, or find the Knowledge easier to pass.",
    y2000: ["not", "Comparing two groups once cannot show which came first. The link with years of driving is only a hint."],
    y2011: ["addressed", "The groups did not differ at the start, and only those who went on to qualify changed."],
  },
  {
    id: "groups",
    label: "The groups differ in other ways",
    claim: "Drivers and non-drivers might differ in something else, such as age or health, that affects the hippocampus.",
    y2000: ["partly", "The comparison group were healthy men who did not drive taxis, but a one-time comparison can never match every difference."],
    y2011: ["addressed", "Each man was scanned twice, so his brain is compared with his own earlier scan."],
  },
  {
    id: "time",
    label: "Time passing",
    claim: "Brains change over three or four years anyway, whatever people do.",
    y2000: ["na", "There was only one scan per person, so this question does not arise."],
    y2011: ["addressed", "The controls and the trainees who did not qualify showed no structural change over the same period."],
  },
  {
    id: "who",
    label: "Only men in one city",
    claim: "The result might not hold for women, other cities or other kinds of learning.",
    y2000: ["not", "All participants were men in London."],
    y2011: ["not", "Also all men in London, and no independent replication was found for this course."],
  },
  {
    id: "what",
    label: "What actually grew?",
    claim: "A bigger MRI volume could mean more neurons, more glia, more blood vessels or more spines.",
    y2000: ["not", "MRI volume cannot show what changed inside the tissue."],
    y2011: ["not", "Same problem: grey matter volume is a coarse readout."],
  },
];

const VERDICT: Record<Verdict, { text: string; colour: string }> = {
  addressed: { text: "Addressed", colour: C.good },
  partly: { text: "Partly addressed", colour: C.b },
  not: { text: "Not ruled out", colour: C.bad },
  na: { text: "Does not apply", colour: C.soft },
};

function Dots({ n, x0, y0, cols, colour, hollow }: { n: number; x0: number; y0: number; cols: number; colour: string; hollow?: boolean }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <circle
          key={i}
          cx={x0 + (i % cols) * 9}
          cy={y0 + Math.floor(i / cols) * 9}
          r="3.2"
          fill={hollow ? "none" : colour}
          stroke={colour}
        />
      ))}
    </>
  );
}

export function TaxiDesigns() {
  const [rival, setRival] = useState(RIVALS[0].id);
  const r = RIVALS.find((k) => k.id === rival)!;

  return (
    <Frame
      title="Two study designs against rival explanations"
      caption="Group sizes are from Maguire and colleagues (2000) and Woollett and Maguire (2011). Arrows show the direction of change reported in posterior hippocampal grey matter; the studies' effect sizes are not shown."
    >
      <div className="flex flex-wrap gap-2">
        {RIVALS.map((k) => (
          <Pill key={k.id} active={rival === k.id} onClick={() => setRival(k.id)}>
            {k.label}
          </Pill>
        ))}
      </div>
      <p className="mt-2 text-sm">
        <span className="text-muted">Rival explanation:</span> {r.claim}
      </p>

      <div className="mt-3 grid gap-4 md:grid-cols-2">
        {[
          { key: "2000", title: "2000: one scan, two groups", verdict: r.y2000 },
          { key: "2011", title: "2011: follow trainees for 3 to 4 years", verdict: r.y2011 },
        ].map((panel) => (
          <div key={panel.key} className="rounded-lg border border-line p-3">
            <p className="text-sm font-semibold">{panel.title}</p>
            {panel.key === "2000" ? (
              <svg viewBox="0 0 320 150" className="mt-2 w-full" role="img" aria-label="16 licensed taxi drivers compared once with 50 men who did not drive taxis.">
                <text x="6" y="16" fontSize="11" fill="currentColor">16 licensed drivers</text>
                <Dots n={16} x0={12} y0={30} cols={8} colour={C.a} />
                <text x="6" y="66" fontSize="11" fill={C.good}>larger posterior hippocampus</text>
                <text x="160" y="16" fontSize="11" fill="currentColor">50 non-drivers</text>
                <Dots n={50} x0={166} y0={30} cols={13} colour={C.soft} />
                <text x="6" y="120" fontSize="11" fill={C.soft}>Scanned once. Volume correlated</text>
                <text x="6" y="134" fontSize="11" fill={C.soft}>with years spent driving.</text>
              </svg>
            ) : (
              <svg viewBox="0 0 320 150" className="mt-2 w-full" role="img" aria-label="79 trainees scanned at the start and 3 to 4 years later: 39 qualified and grew, 20 did not qualify and did not change, 20 did not return; 31 controls did not change.">
                <text x="6" y="14" fontSize="10" fill="currentColor">39 qualified: grew <tspan fill={C.good}>↑</tspan></text>
                <Dots n={39} x0={12} y0={24} cols={13} colour={C.good} />
                <text x="166" y="14" fontSize="10" fill="currentColor">20 not qualified: no change</text>
                <Dots n={20} x0={172} y0={24} cols={10} colour={C.b} />
                <text x="6" y="80" fontSize="10" fill="currentColor">31 controls: no change</text>
                <Dots n={31} x0={12} y0={90} cols={13} colour={C.soft} />
                <text x="166" y="80" fontSize="10" fill={C.soft}>20 did not return</text>
                <Dots n={20} x0={172} y0={90} cols={10} colour={C.soft} hollow />
                <text x="6" y="142" fontSize="10" fill={C.soft}>The groups did not differ at the start.</text>
              </svg>
            )}
            <p className="mt-2 text-sm">
              <strong style={{ color: VERDICT[panel.verdict[0]].colour }}>{VERDICT[panel.verdict[0]].text}.</strong> {panel.verdict[1]}
            </p>
          </div>
        ))}
      </div>
    </Frame>
  );
}

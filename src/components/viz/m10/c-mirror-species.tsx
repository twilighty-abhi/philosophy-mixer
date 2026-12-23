"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Verdict = "pass" | "mixed" | "none" | "unchecked" | "disputed";
type Species = { key: string; name: string; verdict: Verdict; result: string; evidence: string; caveat: string };

const VERDICT: Record<Verdict, { label: string; colour: string }> = {
  pass: { label: "Passes, replicated", colour: C.good },
  mixed: { label: "Inconsistent results", colour: C.b },
  none: { label: "No mark-directed behaviour", colour: C.soft },
  unchecked: { label: "Reported, not checked here", colour: C.a },
  disputed: { label: "Reported pass, disputed", colour: C.bad },
};

// Every row comes from the module's research brief. Several rest on secondary sources,
// and the panel says so.
const SPECIES: Species[] = [
  {
    key: "chimp",
    name: "Chimpanzees",
    verdict: "pass",
    result:
      "Gallup (1970): after about 10 days with a mirror, then marking under anaesthesia, chimpanzees rarely touched the marks without a mirror but touched them repeatedly once the mirror was back.",
    evidence: "Replicated in several laboratories, according to a search summary (a secondary source). The procedure details come from a later chapter by Gallup and colleagues.",
    caveat: "Passing may rest on awareness of one's own body, not on a rich concept of a self.",
  },
  {
    key: "orang",
    name: "Orangutans",
    verdict: "pass",
    result: "Reported to pass. Suarez and Gallup (1981) is cited for orangutans.",
    evidence: "Replicated, according to the same secondary search summary.",
    caveat: "As with chimpanzees, the test shows mark-directed behaviour. How much self-understanding lies behind it is a further question.",
  },
  {
    key: "gorilla",
    name: "Gorillas",
    verdict: "mixed",
    result: "Gorillas have given inconsistent results.",
    evidence: "Secondary report.",
    caveat: "A close relative of species that pass, yet the results are inconsistent. That shows how hard it is to read one test as a verdict on a whole mind.",
  },
  {
    key: "macaque",
    name: "Macaque monkeys",
    verdict: "none",
    result: "Gallup (1970) also tested stump-tailed, rhesus and cynomolgus macaques. They never showed mark-directed behaviour, even after three weeks with a mirror.",
    evidence: "Part of the original 1970 report.",
    caveat: "Failing may reflect lack of interest in mirrors, or something about how the animal uses its senses, not an absence of self-awareness.",
  },
  {
    key: "trio",
    name: "Dolphins, elephants, magpies",
    verdict: "unchecked",
    result: "Later work reports mirror self-recognition in these animals. The Cambridge Declaration on Consciousness (2012) cites these claims.",
    evidence: "Not checked against the original studies for this course. Treat as reported, not confirmed.",
    caveat: "The test was designed around primates that can reach their own faces. Animals with very different bodies and senses need it adapted, which makes comparisons harder.",
  },
  {
    key: "wrasse",
    name: "Cleaner wrasse (a fish)",
    verdict: "disputed",
    result:
      "Kohda and colleagues (2019): 10 wild fish, 7 of which attacked their reflection at first. Marked fish later scraped the mark when a mirror was present, but not with transparent marks or without a mirror.",
    evidence: "The same lab extended the result in 2023 and 2024. No independent replication was found. The authors themselves ask what a fish passing implies.",
    caveat: "Either the fish recognises itself, or the test does not measure what it was thought to measure. The result forces that choice.",
  },
];

const W = 520;
const ROW = 30;
const H = SPECIES.length * ROW + 10;

export function MirrorTestSpecies() {
  const [key, setKey] = useState("chimp");
  const s = SPECIES.find((x) => x.key === key)!;

  return (
    <Frame
      title="Explore: the mirror test across species"
      caption="A summary of what the research brief reports, not a scoreboard of which animals 'have a self'. Several entries rest on secondary sources, and each verdict concerns behaviour on one test."
    >
      <div className="flex flex-wrap gap-2">
        {SPECIES.map((x) => (
          <Pill key={x.key} active={key === x.key} onClick={() => setKey(x.key)}>
            {x.name}
          </Pill>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Mirror test results by species. Selected: ${s.name}, ${VERDICT[s.verdict].label}.`}
      >
        {SPECIES.map((x, i) => {
          const y = 8 + i * ROW;
          const v = VERDICT[x.verdict];
          const sel = x.key === key;
          return (
            <g key={x.key}>
              {sel && <rect x={2} y={y - 2} width={W - 4} height={ROW - 4} rx={6} fill={C.grid} />}
              <text x={12} y={y + 17} fontSize="13" fill="currentColor" fontWeight={sel ? 700 : 400}>
                {x.name}
              </text>
              <circle cx={262} cy={y + 13} r={7} fill={v.colour} />
              <text x={278} y={y + 17} fontSize="12" fill="currentColor">
                {v.label}
              </text>
            </g>
          );
        })}
      </svg>

      <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-3" aria-live="polite">
        {(
          [
            ["What was reported", s.result],
            ["How solid", s.evidence],
            ["Why it is hard to interpret", s.caveat],
          ] as const
        ).map(([h, v]) => (
          <div key={h} className="rounded-md border border-line p-2">
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{h}</dt>
            <dd className="mt-1">{v}</dd>
          </div>
        ))}
      </dl>
    </Frame>
  );
}

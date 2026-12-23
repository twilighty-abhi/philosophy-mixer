"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Side = "miss" | "overcount" | "both";

const ITEMS: { id: string; text: string; side: Side; why: string }[] = [
  {
    id: "handling",
    text: "Brain tissue was preserved some hours after death, and the way it was fixed weakens marker staining.",
    side: "miss",
    why: "Weak staining can hide young neurons that are really there, so it mainly threatens findings of absence. Moreno-Jimenez and colleagues (2019) stressed careful tissue handling and found young neurons into old age.",
  },
  {
    id: "markers",
    text: "Some markers used to identify young neurons may also label other types of cell.",
    side: "overcount",
    why: "If a marker also lights up other cells, a study can count cells as new neurons when they are not, so this mainly threatens findings of presence.",
  },
  {
    id: "rare",
    text: "If new neurons exist in adults, they are rare.",
    side: "both",
    why: "Rare cells are easy to miss, which threatens findings of absence, and hard to count reliably, which makes estimates of how many shaky either way.",
  },
  {
    id: "criteria",
    text: "Different labs use different rules for what counts as a young neuron.",
    side: "both",
    why: "A strict rule can miss real cells; a loose one can include the wrong ones. It also means two labs can look at similar tissue and report different answers.",
  },
  {
    id: "c14",
    text: "The carbon-14 method needs assumptions about how cells are sorted and counted.",
    side: "both",
    why: "This is the weak spot of Spalding and colleagues (2013), whose estimate of about 700 new neurons a day in each hippocampus supports presence. If the assumptions are off, the estimate could be too high or too low.",
  },
];

const SIDES: { id: Side; label: string }[] = [
  { id: "miss", label: "Could make a study miss real new neurons" },
  { id: "overcount", label: "Could make a study overstate new neurons" },
  { id: "both", label: "Cuts both ways" },
];

export function CaveatSorter() {
  const [answers, setAnswers] = useState<Record<string, Side>>({});
  const done = Object.keys(answers).length;
  const right = ITEMS.filter((it) => answers[it.id] === it.side).length;

  return (
    <Frame
      title="Sort the problems: which way does each one push?"
      caption="The problems are those named in the research behind this lesson. Which way each one pushes is the reasoning used in the debate; it is a thinking exercise, not a measurement."
    >
      <ol className="space-y-3">
        {ITEMS.map((it, n) => {
          const a = answers[it.id];
          return (
            <li key={it.id} className="rounded-lg border border-line p-3 text-sm">
              <p>
                <span className="text-muted">{n + 1}.</span> {it.text}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {SIDES.map((s) => (
                  <Pill key={s.id} active={a === s.id} onClick={() => setAnswers({ ...answers, [it.id]: s.id })}>
                    {s.label}
                  </Pill>
                ))}
              </div>
              {a && (
                <p className="mt-2" aria-live="polite">
                  <strong style={{ color: a === it.side ? C.good : C.bad }}>
                    {a === it.side ? "Yes." : `Better answer: ${SIDES.find((s) => s.id === it.side)!.label.toLowerCase()}.`}
                  </strong>{" "}
                  {it.why}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p>
          {done < ITEMS.length ? `${done} of ${ITEMS.length} sorted.` : `${right} of ${ITEMS.length} matched. Notice that both sides of the debate have weak spots.`}
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setAnswers({})}>
          Start again
        </button>
      </div>
    </Frame>
  );
}

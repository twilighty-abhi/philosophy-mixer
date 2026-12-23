"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Div = "hind" | "mid" | "fore";

const DIVS: { id: Div; label: string }[] = [
  { id: "hind", label: "Hindbrain" },
  { id: "mid", label: "Midbrain" },
  { id: "fore", label: "Forebrain" },
];

const ITEMS: { name: string; div: Div; stem: boolean; role: string }[] = [
  { name: "Medulla", div: "hind", stem: true, role: "Part of the brainstem: breathing, heart rate and basic reflexes." },
  { name: "Pons", div: "hind", stem: true, role: "Part of the brainstem, which links the brain to the spinal cord." },
  { name: "Cerebellum", div: "hind", stem: false, role: "Coordination, balance and timing of movement; also linked to attention, language and emotion." },
  { name: "Midbrain", div: "mid", stem: true, role: "Also part of the brainstem." },
  { name: "Thalamus", div: "fore", stem: false, role: "Relay station sending most sensory information (except smell) to the cortex." },
  { name: "Hypothalamus", div: "fore", stem: false, role: "Body temperature, hunger, thirst, sleep timing and hormone release through the pituitary." },
  { name: "Basal ganglia", div: "fore", stem: false, role: "Starting and selecting movements, habits and reward-related learning." },
  { name: "Cerebral cortex", div: "fore", stem: false, role: "The folded outer sheet: perception, movement, language, planning and more." },
];

export function BrainDivisionSorter() {
  const [answers, setAnswers] = useState<Record<string, Div | undefined>>({});
  const [checked, setChecked] = useState(false);
  const done = ITEMS.every((i) => answers[i.name]);
  const score = ITEMS.filter((i) => answers[i.name] === i.div).length;

  return (
    <Frame
      title="Sort it: hindbrain, midbrain or forebrain?"
      caption="Assign each structure to one of the three divisions, then check. The brainstem is not a fourth division: it is made of the medulla, pons and midbrain together."
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="py-1 pr-3 font-normal">Structure</th>
              {DIVS.map((d) => (
                <th key={d.id} className="px-2 py-1 text-center font-normal">
                  {d.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ITEMS.map((it) => {
              const a = answers[it.name];
              const right = checked && a === it.div;
              const wrong = checked && a !== undefined && a !== it.div;
              return (
                <tr key={it.name} className="border-t border-line align-top">
                  <td className="py-2 pr-3">
                    <span className="font-medium">{it.name}</span>
                    {checked && (
                      <span className="mt-1 block text-xs text-muted">
                        {right ? "Correct. " : wrong ? `Not quite: ${DIVS.find((d) => d.id === it.div)!.label.toLowerCase()}. ` : ""}
                        {it.stem ? "Brainstem. " : ""}
                        {it.role}
                      </span>
                    )}
                  </td>
                  {DIVS.map((d) => {
                    const on = a === d.id;
                    return (
                      <td key={d.id} className="px-2 py-2 text-center">
                        <button
                          type="button"
                          aria-pressed={on}
                          aria-label={`${it.name}: ${d.label}`}
                          onClick={() => {
                            setAnswers((s) => ({ ...s, [it.name]: d.id }));
                            setChecked(false);
                          }}
                          className="h-7 w-7 rounded-full border"
                          style={{
                            borderColor: on ? (checked ? (d.id === it.div ? C.good : C.bad) : "currentColor") : "var(--line)",
                            background: on ? (checked ? (d.id === it.div ? C.good : C.bad) : "currentColor") : "transparent",
                          }}
                        />
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <button
          type="button"
          disabled={!done}
          onClick={() => setChecked(true)}
          className="rounded-full border border-line px-3 py-1 hover:border-foreground/40 disabled:opacity-50"
        >
          Check my answers
        </button>
        <button
          type="button"
          className="text-accent underline underline-offset-2"
          onClick={() => {
            setAnswers({});
            setChecked(false);
          }}
        >
          Reset
        </button>
        <span aria-live="polite">{checked ? `${score} of ${ITEMS.length} correct.` : done ? "Ready to check." : `${Object.keys(answers).length} of ${ITEMS.length} placed.`}</span>
      </div>
    </Frame>
  );
}

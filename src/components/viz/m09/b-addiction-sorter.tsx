"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// A sorting exercise using findings and arguments from lesson w4-l1. The judgements of
// which view each item fits are a teaching summary, not a published classification.
type View = "Disease" | "Learning" | "Choice";
const VIEWS: View[] = ["Disease", "Learning", "Choice"];

const ITEMS: { s: string; best: View; also: View[]; why: string }[] = [
  {
    s: "Repeated drug use is linked to desensitised reward circuits, stronger conditioned responses and stress reactivity, and weaker executive control (Volkow and colleagues 2016).",
    best: "Disease",
    also: ["Learning"],
    why: "This is the core evidence for the brain disease model. But stronger conditioned responses are also exactly what a learning account predicts.",
  },
  {
    s: "Most people who met criteria for addiction to illegal drugs had quit by about age 30, usually without professional help (Heyman 2013).",
    best: "Choice",
    also: ["Learning"],
    why: "Heyman uses this to argue addiction is not a chronic condition that removes choice. A learning view can also accommodate it: habits can be unlearned.",
  },
  {
    s: "The things that predicted quitting were legal concerns, economic pressures and wanting the respect of family (Heyman 2013).",
    best: "Choice",
    also: [],
    why: "These look like the factors that shape ordinary decisions, which is Heyman's point. A later item gives the other side's reply.",
  },
  {
    s: "Addiction is described as deep habit learning during development, using the brain's normal processes (Lewis 2015).",
    best: "Learning",
    also: [],
    why: "This is the learning view's central claim: the brain changes are those of ordinary, very intense learning, not a defect.",
  },
  {
    s: "The median age of onset for substance use disorders is about 20, when the brain is still strongly shaped by reward and experience.",
    best: "Learning",
    also: ["Disease"],
    why: "A developmental learning account fits early onset well. On its own, though, the timing does not rule out the other views.",
  },
  {
    s: "The heritability of alcohol use disorder is about 0.49 (Verhulst and colleagues 2015).",
    best: "Disease",
    also: ["Learning", "Choice"],
    why: "Genetic influence is often cited for the disease model, but it fits all three: genes can shape how strongly people learn habits or how steeply they discount the future.",
  },
  {
    s: "Defenders of the disease model say that responding to incentives is compatible with having a disease, as in diabetes.",
    best: "Disease",
    also: [],
    why: "This is the disease side's reply to the choice view: showing that behaviour responds to rewards and costs does not, on its own, show that addiction is not a disease.",
  },

];

export function AddictionModelSorter() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<View | null>(null);
  const item = ITEMS[i];
  const fits = (v: View) => v === item.best || item.also.includes(v);

  return (
    <Frame
      title="Practice: which view does this evidence fit?"
      caption="A sorting exercise. The findings are from this lesson; the judgements about which view each fits are a teaching summary, not a published classification. Several items reasonably fit more than one view, which is the point."
    >
      <p className="text-sm text-muted">
        Item {i + 1} of {ITEMS.length}
      </p>
      <p className="mt-2">{item.s}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {VIEWS.map((v) => {
          const shown = pick !== null;
          const colour = shown ? (v === item.best ? C.good : fits(v) ? C.a : pick === v ? C.bad : undefined) : undefined;
          return (
            <button
              key={v}
              type="button"
              onClick={() => !pick && setPick(v)}
              aria-pressed={pick === v}
              disabled={shown}
              className="rounded-full border px-3 py-1 text-sm disabled:cursor-default"
              style={{ borderColor: colour, color: colour }}
            >
              {v}
              {shown && v === item.best ? " · best fit" : shown && fits(v) ? " · also fits" : ""}
            </button>
          );
        })}
      </div>
      {pick && (
        <div className="mt-3 text-sm" aria-live="polite">
          <p>
            <strong style={{ color: pick === item.best ? C.good : fits(pick) ? C.a : C.bad }}>
              {pick === item.best ? "Best fit." : fits(pick) ? "Reasonable: it also fits." : `It fits ${[item.best, ...item.also].join(" and ").toLowerCase()} better.`}
            </strong>{" "}
            {item.why}
          </p>
          <button
            type="button"
            className="mt-2 text-accent underline underline-offset-2"
            onClick={() => {
              setI((v) => (v + 1) % ITEMS.length);
              setPick(null);
            }}
          >
            {i === ITEMS.length - 1 ? "Start again" : "Next item"}
          </button>
        </div>
      )}
    </Frame>
  );
}

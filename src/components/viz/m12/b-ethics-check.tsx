"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// An ethics checklist walkthrough for influence. Four practical tests from the w4-l3 brief:
// would the person endorse the method if they knew (transparency), can they easily say no (consent),
// is it truthful, and does it serve their interests as well as yours. Scenarios are invented.

type Test = "know" | "no" | "truth" | "mutual";

const TESTS: { id: Test; q: string }[] = [
  { id: "know", q: "Would the person endorse the method if they knew exactly what you were doing?" },
  { id: "no", q: "Does it respect their ability to say no, easily and without penalty?" },
  { id: "truth", q: "Is everything it relies on true?" },
  { id: "mutual", q: "Does it serve their interests as well as yours?" },
];

type Answer = "yes" | "no" | "unsure";

const SCENARIOS: { title: string; text: string; model: Record<Test, Answer>; discussion: string }[] = [
  {
    title: "The countdown email",
    text: "A shop's email says \"Only 2 left! Offer ends in 10 minutes\", with a timer. The timer restarts every time the page is opened, and stock is plentiful.",
    model: { know: "no", no: "unsure", truth: "no", mutual: "no" },
    discussion: "This fails on truth outright: both the scarcity and the deadline are false. Few people would endorse it if they knew the timer resets. Module 8 calls designs like this dark patterns.",
  },
  {
    title: "The friend's running plan",
    text: "Your friend asked you to help them start running. Together you write an if-then plan (\"If it is 7am on a weekday, then I put on my shoes\") and agree you will text each other after each run.",
    model: { know: "yes", no: "yes", truth: "yes", mutual: "yes" },
    discussion: "This passes all four tests. The methods are open, your friend chose the goal, nothing is false, and it serves their interest. This is behaviour change used with informed consent.",
  },
  {
    title: "The opening offer",
    text: "Selling your car, you open with a price above what you expect to get, hoping the high number will anchor the buyer's sense of the price. Everything you say about the car is accurate.",
    model: { know: "unsure", no: "yes", truth: "yes", mutual: "unsure" },
    discussion: "A harder case. The buyer can walk away, nothing is false, and the buyer can see that it is only an opening offer. Whether they would endorse being anchored is debatable. Reasonable people disagree here, which is the point: some cases sit near the line between persuasion and manipulation.",
  },
  {
    title: "The hidden survey nudge",
    text: "A manager wants staff to choose the new rota they prefer. The survey quietly pre-ticks that option and puts the others on a second page that is easy to miss.",
    model: { know: "no", no: "unsure", truth: "unsure", mutual: "no" },
    discussion: "The staff can technically choose otherwise, but the design relies on them not noticing. It is covert, it serves the manager rather than them, and most people would object if they saw how it was built.",
  },
  {
    title: "Reading your partner's mood",
    text: "After the course, you notice your partner's crossed arms and short answers and tell them, \"Your body language shows you are lying to me.\"",
    model: { know: "unsure", no: "unsure", truth: "no", mutual: "no" },
    discussion: "This one is less about influence and more about overreach. People sort lies from truths only about 54% of the time, and nonverbal cues are probabilistic, so the claim is not justified. Treat the cue as a hypothesis and ask instead.",
  },
];

const ANS: Answer[] = ["yes", "unsure", "no"];

export function EthicsCheck() {
  const [s, setS] = useState(0);
  const [ans, setAns] = useState<Record<Test, Answer | null>>({ know: null, no: null, truth: null, mutual: null });
  const sc = SCENARIOS[s];
  const all = TESTS.every((t) => ans[t.id] !== null);
  const fails = TESTS.filter((t) => ans[t.id] === "no").length;

  function choose(i: number) {
    setS(i);
    setAns({ know: null, no: null, truth: null, mutual: null });
  }

  return (
    <Frame
      title="Check it: is this influence ethical?"
      caption="Invented scenarios. The four tests are practical questions drawn from professional ethics, not a formula: a single clear failure is a strong warning, and some cases stay arguable even after all four."
    >
      <div className="flex flex-wrap gap-2">
        {SCENARIOS.map((x, i) => (
          <Pill key={x.title} active={s === i} onClick={() => choose(i)}>
            {x.title}
          </Pill>
        ))}
      </div>
      <p className="mt-3 text-sm">{sc.text}</p>
      <ol className="mt-3 space-y-2 text-sm">
        {TESTS.map((t) => (
          <li key={t.id} className="rounded-lg border border-line p-2">
            <p>{t.q}</p>
            <div className="mt-1 flex gap-2" role="group" aria-label={t.q}>
              {ANS.map((a) => (
                <button
                  key={a}
                  type="button"
                  aria-pressed={ans[t.id] === a}
                  onClick={() => setAns((x) => ({ ...x, [t.id]: a }))}
                  className={`rounded-full border px-3 py-0.5 text-xs ${ans[t.id] === a ? "border-foreground bg-foreground text-background" : "border-line"}`}
                >
                  {a === "yes" ? "Yes" : a === "no" ? "No" : "Not sure"}
                </button>
              ))}
              {all && (
                <span className="ml-auto text-xs text-muted">
                  Course view:{" "}
                  <span style={{ color: sc.model[t.id] === "yes" ? C.good : sc.model[t.id] === "no" ? C.bad : C.b }}>
                    {sc.model[t.id] === "yes" ? "yes" : sc.model[t.id] === "no" ? "no" : "arguable"}
                  </span>
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>
      {all && (
        <div className="mt-3 rounded-lg border border-line p-3 text-sm" aria-live="polite">
          <p>
            You marked <strong>{fails}</strong> of 4 tests as failed.{" "}
            {fails === 0 ? "On your reading it passes." : fails === 1 ? "One clear failure is already a strong warning." : "Several failures: this is manipulation, not persuasion."}
          </p>
          <p className="mt-2 text-muted">{sc.discussion}</p>
        </div>
      )}
    </Frame>
  );
}

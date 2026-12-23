"use client";

import { useState } from "react";
import { C, Frame } from "../shared";
import { LessonLinks } from "./b-lesson-links";

// "What the evidence can and cannot tell you." Each statement applies something from the course to
// real life. The learner sorts it as supported, an overreach, or a question evidence cannot settle alone.
// The findings referred to are those in the module 12 briefs.

type Kind = "ok" | "over" | "values";

const LABEL: Record<Kind, string> = {
  ok: "The evidence supports this",
  over: "Goes beyond the evidence",
  values: "Evidence cannot settle this alone",
};

const ITEMS: { s: string; k: Kind; why: string; codes: string[] }[] = [
  {
    s: "People sort lies from truths only about 54% of the time, so my hunch that a colleague is lying is a weak hint. I should ask, not accuse.",
    k: "ok",
    why: "This uses the finding at the right strength: a hunch is a hypothesis, not a verdict.",
    codes: ["M8 w7-l2", "M12 w1-l3"],
  },
  {
    s: "I have read the lesson on gaslighting, so I can tell that my partner is gaslighting me.",
    k: "over",
    why: "A course teaches what a term means and what the research found. Applying it to a particular person needs much more information than a lesson gives, and the label itself can do harm. That does not mean your concern is wrong: talk to someone you trust or a professional.",
    codes: ["M8 w6-l3", "M8 w6-l1"],
  },
  {
    s: "My friend ticked most of the items on an online depression checklist, so she has depression.",
    k: "over",
    why: "Diagnosis uses structured interviews, history and training, and even clinicians disagree. A checklist is not an assessment. If you are worried about her, the useful step is to encourage her to talk to a qualified professional.",
    codes: ["M9 w1-l1", "M9 w1-l2", "M9 w2-l3"],
  },
  {
    s: "Most behavioural research uses WEIRD samples, so a finding from US students may not hold in the same way where I live.",
    k: "ok",
    why: "This is the generalisation caution Henrich and colleagues argued for, applied at the right strength: \"may not\", not \"does not\".",
    codes: ["M1 w6-l3", "M7 w7-l3"],
  },
  {
    s: "First impressions from thin slices are modestly accurate on average, so my first impression of this job candidate is right.",
    k: "over",
    why: "Being accurate on average across many judgments is different from being accurate about one person. The average leaves plenty of room for this impression to be wrong.",
    codes: ["M12 w1-l1", "M12 w1-l3"],
  },
  {
    s: "Now that I know about the bias blind spot, I am no longer biased in the way most people are.",
    k: "over",
    why: "People rated themselves as less biased than average even after the biases were explained to them. Knowing the name does not switch the bias off.",
    codes: ["M12 w3-l2"],
  },
  {
    s: "Changing intentions moves behaviour much less than it moves the intention, so wanting to change is unlikely to be enough on its own. Adding a specific if-then plan is a reasonable next step.",
    k: "ok",
    why: "Both parts rest on large meta-analyses (Webb and Sheeran 2006; Gollwitzer and Sheeran 2006), applied to yourself.",
    codes: ["M12 w2-l1", "M12 w2-l2"],
  },
  {
    s: "I slept better in the two weeks I kept screens out of the bedroom, which proves screens harm everyone's sleep.",
    k: "over",
    why: "A self-experiment is structured observation of one person, with no control group. It can update your own model; it cannot prove a claim about everyone.",
    codes: ["M12 w3-l3", "M0 w2-l2"],
  },
  {
    s: "Scarcity messages can raise sales, so it is fine for me to tell customers stock is low when it is not.",
    k: "values",
    why: "Evidence can tell you whether a technique works. Whether to use it is an ethical question, and this one fails the truthfulness test outright.",
    codes: ["M8 w1-l3", "M8 w4-l2", "M8 w8-l3"],
  },
  {
    s: "Should I set up an automatic default that enrols my team in a savings scheme they can leave at any time?",
    k: "values",
    why: "Evidence can estimate how much a default might change behaviour (and the size of nudge effects is disputed). Whether it is right also depends on transparency, the ease of saying no, and whose interests it serves.",
    codes: ["M4 w6-l1", "M8 w4-l1", "M11 w4-l1"],
  },
];

export function EvidenceLimitsSorter() {
  const [picks, setPicks] = useState<(Kind | null)[]>(ITEMS.map(() => null));
  const done = picks.filter((p) => p !== null).length;
  const right = picks.filter((p, i) => p === ITEMS[i].k).length;

  return (
    <Frame
      title="Sort it: what can the evidence tell you?"
      caption="Each statement applies something from the course to everyday life. Some use the evidence at the right strength, some stretch it, and some ask a question about values that no study can answer alone."
    >
      <ol className="space-y-3 text-sm">
        {ITEMS.map((item, i) => {
          const pick = picks[i];
          return (
            <li key={i} className="rounded-lg border border-line p-3">
              <p>{item.s}</p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Sort: ${item.s}`}>
                {(Object.keys(LABEL) as Kind[]).map((k) => {
                  const chosen = pick === k;
                  const correct = pick !== null && k === item.k;
                  return (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={chosen}
                      disabled={pick !== null}
                      onClick={() => setPicks((p) => p.map((v, j) => (j === i ? k : v)))}
                      className="rounded-full border px-3 py-1 disabled:cursor-default"
                      style={{
                        borderColor: correct ? C.good : chosen ? C.bad : undefined,
                        color: correct ? C.good : chosen ? C.bad : undefined,
                        fontWeight: correct || chosen ? 600 : undefined,
                      }}
                    >
                      {LABEL[k]}
                    </button>
                  );
                })}
              </div>
              {pick !== null && (
                <div className="mt-2" aria-live="polite">
                  <p className="text-muted">
                    {pick === item.k ? "Right. " : `Better: ${LABEL[item.k].toLowerCase()}. `}
                    {item.why}
                  </p>
                  <LessonLinks className="mt-1" codes={item.codes} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex items-center justify-between text-sm">
        <p>
          {done} of {ITEMS.length} sorted, {right} matching
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setPicks(ITEMS.map(() => null))}>
          Start again
        </button>
      </div>
    </Frame>
  );
}

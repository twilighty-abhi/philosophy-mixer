"use client";

import { useState } from "react";
import { C, Frame } from "../shared";
import { LessonLinks } from "./b-lesson-links";

// Pairs of findings or ideas from different modules. The learner labels how each pair relates:
// reinforce, different levels, conflict, or same word but possibly different things.
// Pairs and labels follow the examples in the w4-l1 brief and the course connections map.

type Rel = "reinforce" | "levels" | "conflict" | "word";

const LABEL: Record<Rel, string> = {
  reinforce: "Reinforce",
  levels: "Different levels",
  conflict: "Conflict",
  word: "Same word, different things",
};

const ITEMS: { a: string; b: string; rel: Rel; why: string; codes: string[] }[] = [
  {
    a: "Sleep research: sleep loss alters attention.",
    b: "Attention research: lapses rise when people are tired.",
    rel: "reinforce",
    why: "Two lines of work point the same way about the same thing. Agreement from different methods is stronger than either alone.",
    codes: ["M2 w8-l2", "M3 w1-l1"],
  },
  {
    a: "Kahneman and Tversky: common judgment errors show the costs of mental shortcuts.",
    b: "Gigerenzer: the same shortcuts are often smart in the environments people actually face.",
    rel: "conflict",
    why: "They interpret the same errors differently, partly because they use different standards of what counts as rational. A synthesis should name the disagreement, not blur it.",
    codes: ["M4 w1-l3", "M4 w3-l2"],
  },
  {
    a: "A biological account of depression: neurotransmitters and stress biology.",
    b: "A social account of depression: life circumstances and relationships.",
    rel: "levels",
    why: "These can both be partly true at once. The biopsychosocial model exists to stop one level crowding out the others.",
    codes: ["M2 w9-l1", "M9 w3-l1", "M9 w1-l3"],
  },
  {
    a: "Early ego-depletion studies: self-control seemed to run down like a fuel tank.",
    b: "Hagger and colleagues (2016): a 23-lab preregistered replication found almost no effect.",
    rel: "conflict",
    why: "A genuine conflict of evidence, settled by weighing it: a large preregistered test across many labs is strong evidence, which is why the course badges the standard ego-depletion effect as failed.",
    codes: ["M5 w5-l2", "M12 w2-l1", "M0 w2-l3"],
  },
  {
    a: "Webb and Sheeran (2006): changing intentions changes behaviour, but by much less.",
    b: "Gollwitzer and Sheeran (2006): if-then plans help people reach goals.",
    rel: "reinforce",
    why: "Both point to a gap between intending and doing, and the second suggests one way to bridge it.",
    codes: ["M12 w2-l1", "M12 w2-l2"],
  },
  {
    a: "\"Reading people\": thin slices of behaviour give modestly accurate trait judgments.",
    b: "\"Reading people\": spotting lies from behaviour is barely above chance.",
    rel: "word",
    why: "They look like a contradiction, but they measure different judgments: stable traits versus whether one particular statement is a lie. Check what was measured before comparing.",
    codes: ["M12 w1-l1", "M8 w7-l2", "M12 w1-l3"],
  },
  {
    a: "Nisbett and Wilson (1977): people often cannot report the real causes of their behaviour.",
    b: "Vazire (2010): friends judge some visible traits better than people judge themselves.",
    rel: "reinforce",
    why: "Different methods, same lesson: the inside view has limits, and outside evidence adds information about you.",
    codes: ["M12 w3-l2", "M3 w9-l3", "M12 w1-l1"],
  },
  {
    a: "Basic emotions view: a few emotions have fixed, universal facial expressions.",
    b: "Constructed emotion view: emotions are not fixed packages, and the same face can signal several different emotions.",
    rel: "conflict",
    why: "A live theoretical disagreement. Barrett and colleagues' 2019 review found that faces do not map one-to-one onto emotions, which is evidence against the strong basic-emotions view.",
    codes: ["M5 w1-l2", "M5 w1-l3", "M12 w1-l2"],
  },
  {
    a: "A study of self-control that times how long children wait for a treat.",
    b: "A study of self-control that uses adults' questionnaire answers about their habits.",
    rel: "word",
    why: "Same label, possibly different things. Before you combine them, check whether the two measures actually track the same ability.",
    codes: ["M5 w5-l3", "M1 w5-l1"],
  },
  {
    a: "Procrastination as a mechanism: what the brain and the situation are doing right now.",
    b: "Procrastination as development: how the habit built up over years.",
    rel: "levels",
    why: "Tinbergen's questions again. Answers to one do not cancel answers to the other.",
    codes: ["M12 w3-l1", "M1 w3-l1"],
  },
];

export function RelationSorter() {
  const [picks, setPicks] = useState<(Rel | null)[]>(ITEMS.map(() => null));
  const done = picks.filter((p) => p !== null).length;
  const right = picks.filter((p, i) => p === ITEMS[i].rel).length;

  return (
    <Frame
      title="Sort it: how do these findings relate?"
      caption="Pairs drawn from across the course. Some pairs could reasonably be argued another way; read the explanation even when you get it right."
    >
      <ol className="space-y-3 text-sm">
        {ITEMS.map((item, i) => {
          const pick = picks[i];
          return (
            <li key={i} className="rounded-lg border border-line p-3">
              <p>
                <strong>A.</strong> {item.a}
              </p>
              <p className="mt-1">
                <strong>B.</strong> {item.b}
              </p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`How do these relate? ${item.a} ${item.b}`}>
                {(Object.keys(LABEL) as Rel[]).map((r) => {
                  const chosen = pick === r;
                  const correct = pick !== null && r === item.rel;
                  return (
                    <button
                      key={r}
                      type="button"
                      aria-pressed={chosen}
                      disabled={pick !== null}
                      onClick={() => setPicks((p) => p.map((v, j) => (j === i ? r : v)))}
                      className="rounded-full border px-3 py-1 disabled:cursor-default"
                      style={{
                        borderColor: correct ? C.good : chosen ? C.bad : undefined,
                        color: correct ? C.good : chosen ? C.bad : undefined,
                        fontWeight: correct || chosen ? 600 : undefined,
                      }}
                    >
                      {LABEL[r]}
                    </button>
                  );
                })}
              </div>
              {pick !== null && (
                <div className="mt-2" aria-live="polite">
                  <p className="text-muted">
                    {pick === item.rel ? "Right. " : `The intended answer: ${LABEL[item.rel]}. `}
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

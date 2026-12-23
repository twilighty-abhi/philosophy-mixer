"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Practice exercise. Principle definitions follow the Belmont Report as summarised in the research brief.
const P = ["Respect for persons", "Beneficence", "Justice"] as const;
type Pr = (typeof P)[number];

const ITEMS: { s: string; a: Pr; why: string }[] = [
  { s: "Participants are told what the study involves and can refuse or withdraw.", a: "Respect for persons", why: "Respect for persons is about autonomy, and it is the basis for informed consent." },
  { s: "Children and people with reduced ability to decide for themselves get extra protection.", a: "Respect for persons", why: "Respect for persons also means protecting those with reduced autonomy." },
  { s: "The design keeps risks as low as possible, and the expected benefits justify the risks that remain.", a: "Beneficence", why: "Beneficence means maximising benefits and minimising harm." },
  { s: "A replication stops at a lower shock level than the original, to spare participants the most stressful part.", a: "Beneficence", why: "Cutting the procedure short to reduce harm is beneficence. Burger's 2009 study stopped at 150 volts for this reason." },
  { s: "Participants are not chosen simply because they are easy to reach or easy to pressure, such as prisoners or patients in an institution.", a: "Justice", why: "Justice is about the fair distribution of the burdens and benefits of research." },
  { s: "In Tuskegee, the men were not told their diagnosis accurately.", a: "Respect for persons", why: "Without accurate information, nobody can give informed consent. That violates respect for persons." },
  { s: "In Tuskegee, treatment was withheld even after penicillin became standard.", a: "Beneficence", why: "Withholding a standard treatment maximises harm rather than minimising it." },
  { s: "In Tuskegee, the entire burden of the research fell on one group: African American men in Alabama.", a: "Justice", why: "Justice asks who bears the burdens of research and who gets its benefits. Loading the burden onto one group is a failure of justice." },
];

export function BelmontSorter() {
  const [answers, setAnswers] = useState<(Pr | null)[]>(ITEMS.map(() => null));
  const done = answers.filter(Boolean).length;
  const right = answers.filter((a, i) => a === ITEMS[i].a).length;

  return (
    <Frame
      title="Practice: sort each feature under a Belmont principle"
      caption="A practice exercise. Some real problems touch more than one principle; each item here has one main answer."
    >
      <p className="text-sm text-muted" aria-live="polite">
        {done} of {ITEMS.length} answered · {right} right
      </p>
      <ol className="mt-3 space-y-4">
        {ITEMS.map((it, i) => {
          const a = answers[i];
          return (
            <li key={i} className="text-sm">
              <p>{it.s}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {P.map((p) => {
                  const chosen = a === p;
                  const correct = p === it.a;
                  return (
                    <button
                      key={p}
                      type="button"
                      disabled={a !== null}
                      aria-pressed={chosen}
                      onClick={() => setAnswers((prev) => prev.map((v, j) => (j === i ? p : v)))}
                      className="rounded-full border px-3 py-1 text-xs disabled:cursor-default"
                      style={{
                        borderColor: a && correct ? C.good : chosen ? C.bad : undefined,
                        color: a && correct ? C.good : chosen ? C.bad : undefined,
                      }}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
              {a && (
                <p className="mt-1 text-muted">
                  <strong style={{ color: a === it.a ? C.good : C.bad }}>{a === it.a ? "Right." : `Main principle: ${it.a.toLowerCase()}.`}</strong> {it.why}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      {done === ITEMS.length && (
        <button type="button" className="mt-4 text-sm text-accent underline underline-offset-2" onClick={() => setAnswers(ITEMS.map(() => null))}>
          Start again
        </button>
      )}
    </Frame>
  );
}

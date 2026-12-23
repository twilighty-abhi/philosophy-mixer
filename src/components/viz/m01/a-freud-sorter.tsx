"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Verdict = "support" | "mixed" | "weak";

const LABEL: Record<Verdict, string> = {
  support: "Good support",
  mixed: "Some support, debated",
  weak: "Weak, unsupported or untested",
};

// Verdicts follow the module 1 research brief on Freud (Westen 1998, Kihlstrom 1987, Shedler 2010,
// and the replication database entry for subliminal advertising).
const CLAIMS: { text: string; verdict: Verdict; why: string }[] = [
  {
    text: "A lot of mental processing happens outside awareness.",
    verdict: "support",
    why: "Research on automatic skills, implicit memory and related effects supports a cognitive unconscious (Kihlstrom 1987). It is mostly automatic processing, not hidden wishes.",
  },
  {
    text: "The unconscious is mainly a store of threatening wishes and memories kept out of awareness.",
    verdict: "weak",
    why: "This is Freud's particular version of the unconscious, and it is largely untested. \"Unconscious\" is real; \"Freud's unconscious\" is a much stronger claim.",
  },
  {
    text: "Adult character is shaped by the oral, anal and phallic stages of childhood.",
    verdict: "weak",
    why: "The psychosexual stages are the part of Freud's theory with the weakest evidence.",
  },
  {
    text: "The Oedipus complex is universal.",
    verdict: "weak",
    why: "Universal Oedipal claims are among the specific Freudian ideas that reviews find unsupported.",
  },
  {
    text: "Dream symbols are a code with fixed meanings.",
    verdict: "weak",
    why: "Dream symbolism as a fixed code is among the specific Freudian ideas that reviews find unsupported.",
  },
  {
    text: "Childhood experience helps shape adult personality and ways of relating to others.",
    verdict: "mixed",
    why: "Westen (1998) argued research supports childhood origins of personality and social dispositions. That is a much looser claim than the psychosexual stages, and his review is a narrative summary that has not itself been formally tested.",
  },
  {
    text: "People use mental strategies, such as denial, to reduce anxiety.",
    verdict: "mixed",
    why: "Ideas about defences have modern heirs, but how strongly the evidence supports them was not confirmed for this course.",
  },
  {
    text: "Long-term psychodynamic therapy can help people.",
    verdict: "mixed",
    why: "Shedler (2010) reports large effect sizes, but critics argue those numbers overstate the benefit. Module 9 weighs the evidence.",
  },
  {
    text: "Hidden messages flashed in adverts can make people buy things.",
    verdict: "weak",
    why: "The course's replication database lists subliminal advertising as a failed replication.",
  },
];

export function FreudClaimSorter() {
  const [picks, setPicks] = useState<(Verdict | null)[]>(CLAIMS.map(() => null));
  const [shown, setShown] = useState(false);
  const done = picks.every((p) => p !== null);
  const score = picks.filter((p, i) => p === CLAIMS[i].verdict).length;

  return (
    <Frame
      title="Sort the claims: what survived?"
      caption="Judgements summarise the reviews in this lesson. Several are still debated, so treat the middle column as genuinely uncertain, not as a hedge."
    >
      <ul className="space-y-2">
        {CLAIMS.map((c, i) => (
          <li key={i} className="rounded-lg border border-line p-3 text-sm">
            <p className="font-medium">{c.text}</p>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Your verdict on: ${c.text}`}>
              {(Object.keys(LABEL) as Verdict[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={picks[i] === v}
                  disabled={shown}
                  onClick={() => setPicks((p) => p.map((x, j) => (j === i ? v : x)))}
                  className={`rounded-full border px-3 py-1 text-xs ${picks[i] === v ? "border-foreground bg-foreground text-background" : "border-line"}`}
                >
                  {LABEL[v]}
                </button>
              ))}
            </div>
            {shown && (
              <p className="mt-2">
                <span style={{ color: picks[i] === c.verdict ? C.good : C.bad }}>
                  {picks[i] === c.verdict ? "Matches. " : `The evidence says: ${LABEL[c.verdict].toLowerCase()}. `}
                </span>
                <span className="text-muted">{c.why}</span>
              </p>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        {!shown ? (
          <button
            type="button"
            disabled={!done}
            onClick={() => setShown(true)}
            className="rounded-lg border border-foreground px-4 py-2 disabled:opacity-40"
          >
            Show the evidence
          </button>
        ) : (
          <>
            <p aria-live="polite">
              You matched <strong>{score}</strong> of {CLAIMS.length}.
            </p>
            <button
              type="button"
              className="text-accent underline underline-offset-2"
              onClick={() => {
                setPicks(CLAIMS.map(() => null));
                setShown(false);
              }}
            >
              Try again
            </button>
          </>
        )}
        {!done && !shown && <span className="text-muted">Give a verdict on every claim first.</span>}
      </div>
    </Frame>
  );
}

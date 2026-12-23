"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { C, Frame } from "../shared";

type Verdict = "supported" | "partly" | "not";

const LABEL: Record<Verdict, string> = {
  supported: "Supported",
  partly: "Partly, depends on context",
  not: "Not supported",
};

const CLAIMS: { id: string; claim: string; verdict: Verdict; why: string; origin?: boolean }[] = [
  {
    id: "93",
    claim: "93% of communication is nonverbal: 7% words, 38% tone of voice, 55% face.",
    verdict: "not",
    why: "The split comes from two small 1967 experiments about judging how a speaker felt when a single word clashed with its tone or with a face photo. Mehrabian himself says it applies only to feelings and attitudes, not to communication in general.",
    origin: true,
  },
  {
    id: "info",
    claim: "Nonverbal behaviour carries real information about emotion, attitude, personality and relationships.",
    verdict: "supported",
    why: "Reviews of the field (Hall, Horgan and Murphy 2019) agree that it does. The catch is that the information is probabilistic and depends heavily on context.",
  },
  {
    id: "smile",
    claim: "A smile means the person is happy.",
    verdict: "partly",
    why: "People do smile when happy more often than chance would predict. But the same face can signal several different things, and expressions vary across cultures, situations and people (Barrett and colleagues 2019).",
  },
  {
    id: "eyes",
    claim: "Liars avoid eye contact and fidget.",
    verdict: "not",
    why: "This is what most people believe, but reviews of lie judgements find that gaze aversion and fidgeting are not reliable cues. Cues to lying are faint and inconsistent.",
  },
  {
    id: "arms",
    claim: "Crossed arms mean someone is defensive or closed off.",
    verdict: "not",
    why: "Not as a rule. People cross their arms because they are cold, comfortable or just used to it. The gesture only means something relative to that person's usual behaviour and the situation.",
  },
  {
    id: "micro",
    claim: "When people hide a feeling, a microexpression usually gives it away.",
    verdict: "not",
    why: "In a frame-by-frame study of 697 expressions, microexpressions appeared in about 22% of participants and about 2% of expressions, and only in the upper or lower face. Untrained observers were only slightly above chance at spotting deception.",
  },
  {
    id: "fear",
    claim: "Everyone in the world shows fear with the same face.",
    verdict: "partly",
    why: "This is still argued over (see Module 5's basic emotions debate). Barrett and colleagues' review found meaningful variation across cultures, situations and individuals.",
  },
  {
    id: "baseline",
    claim: "A change from someone's usual behaviour tells you more than a single gesture does.",
    verdict: "partly",
    why: "This is sensible practice drawn from the reviews: people differ, so their own normal is a better comparison. But a change is still only a clue that something shifted, not what or why.",
  },
  {
    id: "software",
    claim: "Emotion-recognition software can tell what you feel from your face.",
    verdict: "not",
    why: "Barrett and colleagues warn against relying on automated emotion reading for high-stakes decisions, because a face alone is not a safe guide to inner emotion.",
  },
];

const ORIGIN_STEPS = [
  "First study (Mehrabian and Wiener 1967): listeners heard single words spoken in a tone that agreed or clashed with the word's meaning, and judged the speaker's attitude.",
  "Companion study (Mehrabian and Ferris 1967): 37 female psychology students heard the single word \"maybe\" in different tones, paired with photos of faces, and judged the speaker's feeling.",
  "Nothing else was being communicated: no conversation and no context, and the channels were often made to clash on purpose.",
  "Combining the two, the authors proposed weights of .07 for words, .38 for voice and .55 for face, for judging feelings in that setup.",
  "The misuse: the weights were later quoted as a law of all communication. Mehrabian has said they apply only to feelings and attitudes.",
];

export function NonverbalSorter() {
  const [answers, setAnswers] = useState<Record<string, Verdict>>({});
  const [step, setStep] = useState(0);
  const done = Object.keys(answers).length;
  const right = CLAIMS.filter((c) => answers[c.id] === c.verdict).length;

  return (
    <Frame
      title="Sort the body-language claims"
      caption="Each verdict follows the research reviewed in this lesson. Sort a claim to see why."
    >
      <p className="text-sm text-muted" aria-live="polite">
        Sorted {done} of {CLAIMS.length}
        {done > 0 && <> · matching the evidence: {right}</>}
      </p>
      <ul className="mt-3 space-y-3">
        {CLAIMS.map((c) => {
          const a = answers[c.id];
          return (
            <li key={c.id} className="rounded-lg border border-line p-3">
              <p className="font-medium">{c.claim}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(Object.keys(LABEL) as Verdict[]).map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={a === v}
                    onClick={() => setAnswers((s) => ({ ...s, [c.id]: v }))}
                    className={`rounded-full border px-3 py-1 text-sm ${a === v ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
                  >
                    {LABEL[v]}
                  </button>
                ))}
              </div>
              {a && (
                <div className="mt-2 text-sm">
                  <p>
                    <strong style={{ color: a === c.verdict ? C.good : C.bad }}>{a === c.verdict ? "Matches the evidence." : `The evidence says: ${LABEL[c.verdict]}.`}</strong> {c.why}
                  </p>
                  {c.origin && (
                    <div className="mt-3 rounded-lg border border-line p-3">
                      <p className="font-semibold">Where 7-38-55 really comes from</p>
                      <svg viewBox="0 0 600 80" className="mt-2 w-full" role="img" aria-label={`Step ${step + 1} of ${ORIGIN_STEPS.length}: ${ORIGIN_STEPS[step]}`}>
                        {[
                          { w: 0.07, label: "words 7%", col: C.soft },
                          { w: 0.38, label: "voice 38%", col: C.b },
                          { w: 0.55, label: "face 55%", col: C.a },
                        ].reduce<{ x: number; els: ReactNode[] }>(
                          (acc, seg, i) => {
                            const width = seg.w * 600;
                            acc.els.push(
                              <g key={i} opacity={step >= 3 ? 1 : 0.25} style={{ transition: "opacity 400ms" }}>
                                <rect x={acc.x} y={8} width={width} height={24} fill={seg.col} rx={2} style={{ transition: "width 400ms" }} />
                                <text x={acc.x + 4} y={50} fontSize="11" fill="currentColor">
                                  {seg.label}
                                </text>
                              </g>,
                            );
                            acc.x += width;
                            return acc;
                          },
                          { x: 0, els: [] },
                        ).els}
                        {step >= 4 && (
                          <g>
                            <line x1={0} x2={600} y1={20} y2={20} stroke={C.bad} strokeWidth="3" />
                            <text x={0} y={72} fontSize="12" fill={C.bad}>
                              Not a rule for communication in general: only judging feelings when channels clash
                            </text>
                          </g>
                        )}
                      </svg>
                      <p className="mt-2 text-sm">
                        <span className="text-muted">Step {step + 1} of {ORIGIN_STEPS.length}.</span> {ORIGIN_STEPS[step]}
                      </p>
                      <div className="mt-2 flex gap-2">
                        <button type="button" disabled={step === 0} onClick={() => setStep((s) => s - 1)} className="rounded-full border border-line px-3 py-1 text-sm disabled:opacity-40">
                          Back
                        </button>
                        <button
                          type="button"
                          disabled={step === ORIGIN_STEPS.length - 1}
                          onClick={() => setStep((s) => s + 1)}
                          className="rounded-full border border-line px-3 py-1 text-sm disabled:opacity-40"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => { setAnswers({}); setStep(0); }} className="mt-3 text-sm text-accent underline underline-offset-2">
        Start again
      </button>
    </Frame>
  );
}

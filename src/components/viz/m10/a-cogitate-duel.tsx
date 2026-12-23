"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Verdict = "held" | "challenged";

// Predictions and results as reported in the Cogitate Consortium (2025) abstract and full text, per the module 10 brief.
const TESTS: { theory: "GNWT" | "IIT"; prediction: string; result: string; verdict: Verdict }[] = [
  {
    theory: "GNWT",
    prediction: "When the image disappears (stimulus offset), the workspace should ignite: a burst of widespread activity.",
    result: "There was a general lack of ignition at stimulus offset.",
    verdict: "challenged",
  },
  {
    theory: "GNWT",
    prediction: "Prefrontal cortex should hold information about the dimensions of what is consciously seen.",
    result: "Information about conscious content was found in inferior frontal cortex, but prefrontal representation of some conscious dimensions was limited.",
    verdict: "challenged",
  },
  {
    theory: "IIT",
    prediction: "Regions in the posterior cortex should stay synchronised with each other for as long as the content is experienced.",
    result: "There was no sustained synchronisation within posterior cortex.",
    verdict: "challenged",
  },
];

const OTHER = [
  "Information about conscious content in visual, ventrotemporal and inferior frontal cortex.",
  "Sustained responses in occipital and lateral temporal cortex that tracked how long the image stayed on screen.",
  "Content-specific synchronisation between frontal and early visual areas.",
];

const SAMPLE = [
  { label: "fMRI", n: 120 },
  { label: "MEG", n: 102 },
  { label: "Intracranial EEG", n: 34 },
];

export function CogitateDuel() {
  const [picks, setPicks] = useState<(Verdict | null)[]>(TESTS.map(() => null));
  const [shown, setShown] = useState(false);
  const [overall, setOverall] = useState<number | null>(null);
  const done = picks.every((p) => p !== null);
  const W = 640;
  const H = 110;
  const max = 130;

  return (
    <Frame
      title="The Cogitate test: predict the verdicts"
      caption="Results as reported by the Cogitate Consortium (2025, Nature). The study's replication status is disputed: it has not been independently replicated, and the theories' proponents contest what the results mean."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Participants by method: fMRI 120, MEG 102, intracranial EEG 34; 256 in total.">
        <text x="0" y="14" fontSize="12" fill={C.soft}>
          WHO TOOK PART: 256 people, preregistered, three methods
        </text>
        {SAMPLE.map((s, i) => {
          const y = 26 + i * 27;
          const w = (s.n / max) * (W - 170);
          return (
            <g key={s.label}>
              <text x="120" y={y + 15} textAnchor="end" fontSize="12" fill="currentColor">
                {s.label}
              </text>
              <rect x="130" y={y} width={w} height="20" rx="3" fill={C.a} />
              <text x={136 + w} y={y + 15} fontSize="12" fill="currentColor">
                {s.n}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-xs text-muted">People saw clearly visible images of faces, objects, letters and false fonts, shown for 0.5, 1.0 or 1.5 seconds.</p>

      <ol className="mt-4 space-y-2">
        {TESTS.map((t, i) => (
          <li key={i} className="rounded-lg border border-line p-3 text-sm">
            <p>
              <span className="mr-2 rounded px-1.5 py-0.5 text-xs font-semibold text-white" style={{ background: t.theory === "GNWT" ? C.b : C.a }}>
                {t.theory}
              </span>
              {t.prediction}
            </p>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Your guess for prediction ${i + 1}`}>
              {(["held", "challenged"] as Verdict[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={picks[i] === v}
                  disabled={shown}
                  onClick={() => setPicks((p) => p.map((x, j) => (j === i ? v : x)))}
                  className={`rounded-full border px-3 py-1 text-xs ${picks[i] === v ? "border-foreground bg-foreground text-background" : "border-line"}`}
                >
                  {v === "held" ? "Held up" : "Challenged"}
                </button>
              ))}
            </div>
            {shown && (
              <p className="mt-2">
                <span style={{ color: picks[i] === t.verdict ? C.good : C.bad }}>{picks[i] === t.verdict ? "Your guess matches. " : "Not what was found. "}</span>
                <span className="text-muted">{t.result}</span>
              </p>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-3 text-sm">
        {!shown ? (
          <button type="button" disabled={!done} onClick={() => setShown(true)} className="rounded-lg border border-foreground px-4 py-2 disabled:opacity-40">
            Show what the study found
          </button>
        ) : (
          <div className="rounded-lg bg-foreground/5 p-4" aria-live="polite">
            <p className="font-medium">The study also reported:</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-muted">
              {OTHER.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
            <p className="mt-2 text-muted">The authors say the results align with some predictions of each theory. This course&apos;s sources do not say which of these findings counted for which theory.</p>
            <p className="mt-3 font-medium">So which theory won?</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Global workspace", "Integrated information", "Neither: both were challenged"].map((o, i) => (
                <button
                  key={o}
                  type="button"
                  aria-pressed={overall === i}
                  onClick={() => setOverall(i)}
                  className={`rounded-full border px-3 py-1 text-xs ${overall === i ? "border-foreground bg-foreground text-background" : "border-line"}`}
                >
                  {o}
                </button>
              ))}
            </div>
            {overall !== null && (
              <p className="mt-2">
                {overall === 2
                  ? "Right. In the abstract's words, the results substantially challenged key tenets of both theories. Neither was falsified outright, and supporters of each dispute the interpretation."
                  : "Not quite. The results substantially challenged key tenets of both theories, while aligning with some predictions of each. Neither came out the winner."}
              </p>
            )}
            <button
              type="button"
              className="mt-3 text-accent underline underline-offset-2"
              onClick={() => {
                setPicks(TESTS.map(() => null));
                setShown(false);
                setOverall(null);
              }}
            >
              Try again
            </button>
          </div>
        )}
        {!done && !shown && <p className="mt-2 text-muted">Make a guess for every prediction first.</p>}
      </div>
    </Frame>
  );
}

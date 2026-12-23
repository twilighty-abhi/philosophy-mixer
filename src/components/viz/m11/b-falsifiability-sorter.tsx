"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Verdict = "yes" | "no" | "either";
type Claim = { text: string; verdict: Verdict; against: string; why: string };

// Invented claims written for this course. "either" marks borderline cases where both answers can be defended.
const CLAIMS: Claim[] = [
  {
    text: "All metals expand when heated.",
    verdict: "yes",
    against: "One metal sample that, heated carefully, does not expand.",
    why: "A universal claim. No number of expanding metals proves it, but one clear exception would refute it.",
  },
  {
    text: "Everything happens for a reason.",
    verdict: "no",
    against: "Nothing. Any event, good or bad, can be given a \"reason\" after the fact.",
    why: "It forbids no possible observation, so the world cannot show it wrong. That does not make it false; it makes it a different kind of claim.",
  },
  {
    text: "This medicine lowers blood pressure by at least ten points in most patients.",
    verdict: "yes",
    against: "A fair trial in which most patients' blood pressure falls by less than ten points.",
    why: "Precise and risky. It names a size and a share, so a trial can catch it out.",
  },
  {
    text: "Today, someone close to you may surprise you.",
    verdict: "no",
    against: "Nothing. \"May\" allows a surprise or none, and \"close\" and \"surprise\" can stretch to fit.",
    why: "Vague words and a \"may\" mean every outcome fits. This is the pattern Popper complained about.",
  },
  {
    text: "Stress makes some people eat more and other people eat less.",
    verdict: "either",
    against: "Almost nothing as stated, since both directions are allowed. If it named who eats more, it would become testable.",
    why: "Borderline. It does forbid one thing (stress never changing anyone's eating), but it lets almost any result through. Sharpening it makes it scientific.",
  },
  {
    text: "Some people can read minds, but the ability vanishes whenever a sceptic is watching.",
    verdict: "no",
    against: "Nothing. Every failed test can be blamed on the sceptic in the room.",
    why: "An escape clause is built in. Rescuing a claim this way, by adding an assumption whose only job is to explain away failure, is what makes it untestable.",
  },
  {
    text: "Children who are read to every night will, on average, have larger vocabularies at age five than children who are not.",
    verdict: "either",
    against: "A large, fair comparison finding no difference, or the reverse. But no single child can refute it.",
    why: "Borderline only in one sense: it is a probabilistic claim about averages. It forbids a pattern in large groups, not any one result. Much of psychology and medicine works like this.",
  },
];

const LABEL: Record<"yes" | "no", string> = { yes: "Falsifiable", no: "Not falsifiable as stated" };

export function FalsifiabilitySorter() {
  const [picks, setPicks] = useState<Record<number, "yes" | "no">>({});
  const [checked, setChecked] = useState(false);
  const answered = Object.keys(picks).length;
  const score = CLAIMS.filter((c, i) => picks[i] && (c.verdict === "either" || c.verdict === picks[i])).length;
  const W = 320;
  const H = 40;

  return (
    <Frame
      title="Try it: could the world prove this wrong?"
      caption="Claims invented for this course. For each, ask Popper's question: is there any possible observation that would count against it? Two are borderline, and either answer is accepted for them."
    >
      <ol className="space-y-2">
        {CLAIMS.map((c, i) => {
          const p = picks[i];
          const ok = p && (c.verdict === "either" || c.verdict === p);
          return (
            <li key={i} className="rounded-lg border border-line p-3 text-sm">
              <p className="font-medium">
                {i + 1}. &ldquo;{c.text}&rdquo;
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(["yes", "no"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={p === v}
                    disabled={checked}
                    onClick={() => setPicks((s) => ({ ...s, [i]: v }))}
                    className={`rounded-full border px-3 py-1 text-xs ${p === v ? "border-foreground bg-foreground text-background" : "border-line"}`}
                  >
                    {LABEL[v]}
                  </button>
                ))}
              </div>
              {checked && (
                <div className="mt-2 space-y-1">
                  <p style={{ color: ok ? C.good : C.bad }}>
                    {c.verdict === "either" ? "Borderline: either answer can be defended." : ok ? `Right: ${LABEL[c.verdict].toLowerCase()}.` : `Not quite: ${LABEL[c.verdict].toLowerCase()}.`}
                  </p>
                  <p>
                    <span className="font-medium">What would count against it: </span>
                    <span className="text-muted">{c.against}</span>
                  </p>
                  <p className="text-muted">{c.why}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={answered < CLAIMS.length || checked}
          onClick={() => setChecked(true)}
          className="rounded-lg border border-foreground px-4 py-2 text-sm disabled:opacity-40"
        >
          Check my sorting
        </button>
        <button
          type="button"
          className="text-sm text-accent underline underline-offset-2"
          onClick={() => {
            setPicks({});
            setChecked(false);
          }}
        >
          Start again
        </button>
        {answered < CLAIMS.length && <span className="text-sm text-muted">{CLAIMS.length - answered} left to sort.</span>}
      </div>
      {checked && (
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="mt-3 w-full max-w-md"
          role="img"
          aria-label={`You sorted ${score} of ${CLAIMS.length} claims in a defensible way.`}
        >
          {CLAIMS.map((c, i) => {
            const p = picks[i];
            const ok = p && (c.verdict === "either" || c.verdict === p);
            const w = (W - 10) / CLAIMS.length;
            return (
              <g key={i}>
                <rect x={5 + i * w + 2} y={4} width={w - 4} height={20} rx="4" fill={ok ? C.good : C.bad} opacity={c.verdict === "either" ? 0.55 : 0.9} />
                <text x={5 + i * w + w / 2} y={18} textAnchor="middle" fontSize="11" fill="#fff">
                  {i + 1}
                </text>
              </g>
            );
          })}
          <text x={5} y={37} fontSize="10" fill={C.soft}>
            {score} of {CLAIMS.length} defensible · paler boxes are the borderline claims
          </text>
        </svg>
      )}
    </Frame>
  );
}

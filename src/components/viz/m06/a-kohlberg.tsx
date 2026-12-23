"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Verdict = "steal" | "dont";

const LEVELS = [
  { name: "Pre-conventional", stages: [1, 2], gist: "Right and wrong are defined by punishment and self-interest." },
  { name: "Conventional", stages: [3, 4], gist: "Right is defined by social approval, relationships, laws and duty to the group." },
  { name: "Post-conventional", stages: [5, 6], gist: "Right is defined by principles, such as a social contract or universal ethical principles, which can override a particular law." },
];

const STAGE_NAME: Record<number, string> = {
  1: "Stage 1: avoiding punishment",
  2: "Stage 2: self-interest",
  3: "Stage 3: approval and relationships",
  4: "Stage 4: law, duty and social order",
  5: "Stage 5: social contract",
  6: "Stage 6: universal ethical principles",
};

// Teaching examples written for this course from the stage definitions. They are not items
// from Kohlberg's scoring manual.
const REASONS: Record<Verdict, { text: string; stage: number }[]> = {
  steal: [
    { text: "If he lets her die, people will blame him and he could be punished for it.", stage: 1 },
    { text: "He needs his wife. Saving her is what is best for him.", stage: 2 },
    { text: "A good husband would do it. Everyone would think badly of him if he did not.", stage: 3 },
    { text: "As her husband he has a duty to protect her, and he should then accept the legal penalty and repay the pharmacist.", stage: 4 },
    { text: "Laws exist to protect people's basic rights. A right to life comes before a right to profit, so this law is failing its purpose.", stage: 5 },
    { text: "Anyone in his place should save a life, whoever it belongs to. Human life has a value that every person must respect.", stage: 6 },
  ],
  dont: [
    { text: "He will go to jail.", stage: 1 },
    { text: "It is not worth the risk to himself. He could lose everything.", stage: 2 },
    { text: "People will see him as a thief, and his family will be ashamed.", stage: 3 },
    { text: "If everyone broke the law whenever they felt they had a good reason, society would fall apart.", stage: 4 },
    { text: "Everyone agreed to rules that protect property. He should work to change the rules, not break them.", stage: 5 },
    { text: "Other people need the drug too. A fair principle cannot put his wife's life above theirs just because she is his wife.", stage: 6 },
  ],
};

function reorder<T>(arr: T[]) {
  // fixed reorder so stages are not listed in order
  const order = [2, 5, 0, 3, 1, 4];
  return order.map((i) => arr[i]);
}

export function KohlbergDilemma() {
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [pick, setPick] = useState<number | null>(null);
  const reasons = verdict ? reorder(REASONS[verdict]) : [];
  const chosen = pick !== null ? reasons[pick] : null;
  const level = chosen ? LEVELS.findIndex((l) => l.stages.includes(chosen.stage)) : -1;
  const other: Verdict = verdict === "steal" ? "dont" : "steal";
  const sameStageOther = chosen ? REASONS[other].find((r) => r.stage === chosen.stage) : null;

  const SW = 640;
  const SH = 170;
  const stepW = (SW - 40) / 6;

  return (
    <Frame
      title="Reason through it: the Heinz dilemma"
      caption="The reasons are teaching examples written from Kohlberg's stage definitions, not items from his scoring manual. Real scoring uses a long interview and trained coders."
    >
      <div className="rounded-lg border border-line p-3 text-sm">
        A man&apos;s wife is dying. A drug could save her, but the pharmacist who makes it charges far more than he can pay and refuses to lower the price. Should he break in and steal the drug?
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Your verdict">
        <Pill
          active={verdict === "steal"}
          onClick={() => {
            setVerdict("steal");
            setPick(null);
          }}
        >
          He should steal it
        </Pill>
        <Pill
          active={verdict === "dont"}
          onClick={() => {
            setVerdict("dont");
            setPick(null);
          }}
        >
          He should not steal it
        </Pill>
      </div>
      {verdict && (
        <div className="mt-3">
          <p className="text-sm font-medium">Which reason is closest to yours?</p>
          <ul className="mt-2 space-y-1.5">
            {reasons.map((r, i) => (
              <li key={r.text}>
                <button
                  type="button"
                  aria-pressed={pick === i}
                  onClick={() => setPick(i)}
                  className={`w-full rounded-lg border px-3 py-2 text-left text-sm ${pick === i ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
                >
                  {r.text}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <svg
        viewBox={`0 0 ${SW} ${SH}`}
        className="mt-4 w-full"
        role="img"
        aria-label={chosen ? `Kohlberg's six stages as a staircase. Your reason matches ${STAGE_NAME[chosen.stage]}, in the ${LEVELS[level].name} level.` : "Kohlberg's six stages as a staircase in three levels."}
      >
        {[1, 2, 3, 4, 5, 6].map((s) => {
          const x = 20 + (s - 1) * stepW;
          const h = 22 + s * 18;
          const on = chosen?.stage === s;
          const lv = LEVELS.findIndex((l) => l.stages.includes(s));
          const col = [C.b, C.a, C.good][lv];
          return (
            <g key={s}>
              <rect x={x + 2} y={SH - 28 - h} width={stepW - 4} height={h} rx="4" fill={col} opacity={on ? 0.95 : 0.3} />
              <text x={x + stepW / 2} y={SH - 36 - h + 22} textAnchor="middle" fontSize="13" fontWeight={on ? 700 : 400} fill={on ? "white" : "currentColor"}>
                {s}
              </text>
            </g>
          );
        })}
        {LEVELS.map((l, i) => (
          <text key={l.name} x={20 + (i * 2 + 1) * stepW} y={SH - 8} textAnchor="middle" fontSize="12" fontWeight={i === level ? 700 : 400} fill={i === level ? "currentColor" : C.soft}>
            {l.name}
          </text>
        ))}
      </svg>
      {chosen && sameStageOther && (
        <div className="mt-2 rounded-lg border border-line p-3 text-sm" aria-live="polite">
          <p>
            <strong>{STAGE_NAME[chosen.stage]}</strong> ({LEVELS[level].name} level). {LEVELS[level].gist}
          </p>
          <p className="mt-2 text-muted">
            The same stage can support the opposite verdict: &ldquo;{sameStageOther.text}&rdquo; Kohlberg scored the reason, not the answer.
          </p>
        </div>
      )}
    </Frame>
  );
}

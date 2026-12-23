"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Opt = { text: string; ok: boolean; note: string };
type Claim = { label: string; iv: Opt[]; dv: Opt[]; fail: Opt[] };

const FAIL_COMMON = (some: string, wrong: string): Opt[] => [
  { text: "No result could count against it.", ok: false, note: "Then it is not a test. Whatever happens, the claim survives, so the study cannot teach you anything." },
  { text: `It is supported if ${some}.`, ok: false, note: "Some people will show this whatever the cause, so the result is guaranteed. A claim that only lists what would support it cannot fail." },
  { text: `It is wrong if ${wrong}.`, ok: true, note: "Good. You have said in advance which result would count against you." },
];

const CLAIMS: Claim[] = [
  {
    label: "Stress makes people ill",
    iv: [
      { text: "people who are stressed", ok: false, note: "Still vague. Stressed how, measured how, compared with whom?" },
      { text: "people given 5 minutes of a hard mental task, compared with a group who rest", ok: true, note: "Operational: you know exactly what each group does." },
      { text: "people in the top third on a perceived stress questionnaire, compared with the bottom third", ok: true, note: "Operational, but you are comparing groups that already differ, not assigning them. Next lesson covers why that matters." },
    ],
    dv: [
      { text: "getting ill", ok: false, note: "Ill how? A cold, a headache, a diagnosis?" },
      { text: "heart rate during the task", ok: true, note: "Operational, though heart rate is a narrow stand-in for 'ill'. Every operational definition is a stand-in." },
      { text: "days with cold symptoms in the next 8 weeks, from a daily diary", ok: true, note: "Operational: a number you can count." },
    ],
    fail: FAIL_COMMON("at least some people in the first group score high", "the first group does not score higher than the comparison group"),
  },
  {
    label: "Music helps studying",
    iv: [
      { text: "listening to music", ok: false, note: "Which music, when, compared with what?" },
      { text: "reading a passage with instrumental music playing, compared with reading it in silence", ok: true, note: "Operational: the two conditions are spelled out." },
    ],
    dv: [
      { text: "learning better", ok: false, note: "Better on what measure, and when?" },
      { text: "score on a 20-question test about the passage one day later", ok: true, note: "Operational: a score you can compare." },
    ],
    fail: FAIL_COMMON("at least some people in the music group do well", "the music group does not score higher than the silence group"),
  },
  {
    label: "Losing sleep makes people grumpy",
    iv: [
      { text: "being tired", ok: false, note: "How tired, and how would you know?" },
      { text: "sleeping 4 hours one night, compared with 8 hours", ok: true, note: "Operational: the amount of sleep is fixed in advance." },
    ],
    dv: [
      { text: "being grumpy", ok: false, note: "Grumpy according to whom?" },
      { text: "self-rated irritability on a 1 to 7 scale the next afternoon", ok: true, note: "Operational: a rating on a stated scale at a stated time." },
    ],
    fail: FAIL_COMMON("at least some short sleepers feel irritable", "the 4-hour group is not more irritable than the 8-hour group"),
  },
];

function Choice({ label, opts, value, onChange }: { label: string; opts: Opt[]; value: number; onChange: (i: number) => void }) {
  return (
    <label className="block text-sm">
      <span className="text-muted">{label}</span>
      <select
        className="mt-1 block w-full rounded-lg border border-line bg-card px-2 py-1.5"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      >
        {opts.map((o, i) => (
          <option key={i} value={i}>
            {o.text}
          </option>
        ))}
      </select>
      <span className="mt-1 block" style={{ color: opts[value].ok ? C.good : C.bad }}>
        {opts[value].ok ? "Testable. " : "Not yet testable. "}
        <span className="text-muted">{opts[value].note}</span>
      </span>
    </label>
  );
}

export function HypothesisBuilder() {
  const [c, setC] = useState(0);
  const [iv, setIv] = useState(0);
  const [dv, setDv] = useState(0);
  const [fail, setFail] = useState(0);
  const claim = CLAIMS[c];
  const score = [claim.iv[iv].ok, claim.dv[dv].ok, claim.fail[fail].ok].filter(Boolean).length;

  return (
    <Frame
      title="Try it: turn a vague claim into a testable hypothesis"
      caption="A practice tool, not data. The options are examples. A claim is ready to test when the thing you vary, the thing you measure and the result that would prove you wrong are all pinned down."
    >
      <div className="flex flex-wrap gap-2">
        {CLAIMS.map((cl, i) => (
          <Pill
            key={cl.label}
            active={c === i}
            onClick={() => {
              setC(i);
              setIv(0);
              setDv(0);
              setFail(0);
            }}
          >
            {cl.label}
          </Pill>
        ))}
      </div>
      <div className="mt-4 space-y-4">
        <Choice label="1. What will you vary or compare? (independent variable)" opts={claim.iv} value={iv} onChange={setIv} />
        <Choice label="2. What will you measure? (dependent variable)" opts={claim.dv} value={dv} onChange={setDv} />
        <Choice label="3. What result would count against the claim?" opts={claim.fail} value={fail} onChange={setFail} />
      </div>
      <div className="mt-4 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        <p>
          <strong>Your hypothesis.</strong> Compare: {claim.iv[iv].text}. Measure: {claim.dv[dv].text}. Prediction: the first group
          will score higher. {claim.fail[fail].text}
        </p>
        <div className="mt-2 flex items-center gap-3">
          <svg viewBox="0 0 120 14" className="w-32" role="img" aria-label={`${score} of 3 parts are testable.`}>
            {[0, 1, 2].map((i) => (
              <rect key={i} x={i * 41} y={1} width={37} height={12} rx={3} fill={i < score ? C.good : C.grid} />
            ))}
          </svg>
          <span>
            {score} of 3 parts testable{score === 3 ? ": this claim could now be shown wrong." : "."}
          </span>
        </div>
      </div>
    </Frame>
  );
}

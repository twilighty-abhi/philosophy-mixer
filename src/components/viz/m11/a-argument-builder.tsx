"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Argument builder. The learner chooses premises from a pool for a fixed conclusion,
// then tests the argument. Validity is decided by the logical form: the argument is
// valid if the chosen premises include one of the "core" sets that guarantee the
// conclusion. Soundness also needs every chosen premise to be true.
type Premise = { text: string; true: boolean; note: string };
type Scenario = {
  key: string;
  label: string;
  conclusion: string;
  premises: Premise[];
  cores: number[][];
  counterexample: string;
};

const SCENARIOS: Scenario[] = [
  {
    key: "salmon",
    label: "The flying salmon",
    conclusion: "A salmon can fly.",
    premises: [
      { text: "All fish can fly.", true: false, note: "False. Most fish cannot fly." },
      { text: "A salmon is a fish.", true: true, note: "True." },
      { text: "Salmon swim up rivers.", true: true, note: "True, but it has nothing to do with flying." },
      { text: "Some birds eat fish.", true: true, note: "True, but irrelevant to the conclusion." },
    ],
    cores: [[0, 1]],
    counterexample:
      "Nothing you chose links salmon to flying. Compare: \"A trout is a fish, and trout swim in rivers, so a trout can fly.\" True premises, false conclusion. Only \"All fish can fly\" together with \"A salmon is a fish\" forces the conclusion.",
  },
  {
    key: "ana",
    label: "Ana is mortal",
    conclusion: "Ana is mortal.",
    premises: [
      { text: "All humans are mortal.", true: true, note: "True." },
      { text: "Ana is human.", true: true, note: "True (Ana is a person in this example)." },
      { text: "All mortals are human.", true: false, note: "False. Dogs and trees are mortal too." },
      { text: "Most people Ana knows are mortal.", true: true, note: "True, but it is about other people, not Ana." },
    ],
    cores: [[0, 1]],
    counterexample:
      "\"All mortals are human; Ana is human; so Ana is mortal\" looks close, but test its shape with other words: \"All squares are shapes; this circle is a shape; so this circle is a square.\" True premises, false conclusion, so the form is invalid. The only premises that force the conclusion are \"All humans are mortal\" and \"Ana is human\".",
  },
  {
    key: "paris",
    label: "Paris is in France",
    conclusion: "Paris is in France.",
    premises: [
      { text: "Every French city is in Europe.", true: true, note: "True." },
      { text: "Paris is in Europe.", true: true, note: "True." },
      { text: "Paris is the capital of France.", true: true, note: "True." },
      { text: "A country's capital city is located in that country.", true: true, note: "True, at least for every case that matters here." },
    ],
    cores: [[2, 3]],
    counterexample:
      "\"Every French city is in Europe; Berlin is in Europe; so Berlin is in France.\" Same form, true premises, false conclusion. So the Europe premises do not guarantee the conclusion, even when the conclusion happens to be true.",
  },
];

type Verdict = { valid: boolean; sound: boolean; chosen: number[] };

export function ArgumentBuilder() {
  const [si, setSi] = useState(0);
  const [chosen, setChosen] = useState<boolean[]>([false, false, false, false]);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const s = SCENARIOS[si];

  function pickScenario(i: number) {
    setSi(i);
    setChosen([false, false, false, false]);
    setVerdict(null);
  }

  function toggle(i: number) {
    setChosen((c) => c.map((b, j) => (j === i ? !b : b)));
    setVerdict(null);
  }

  function test() {
    const idx = chosen.flatMap((b, i) => (b ? [i] : []));
    const valid = s.cores.some((core) => core.every((k) => chosen[k]));
    const sound = valid && idx.every((k) => s.premises[k].true);
    setVerdict({ valid, sound, chosen: idx });
  }

  const n = chosen.filter(Boolean).length;
  const W = 640;
  const H = 60;
  const boxes: { label: string; on: boolean | null }[] = [
    { label: "Valid", on: verdict ? verdict.valid : null },
    { label: "All premises true", on: verdict ? verdict.chosen.every((k) => s.premises[k].true) : null },
    { label: "Sound", on: verdict ? verdict.sound : null },
  ];
  const bw = 180;
  const gap = (W - 3 * bw) / 4;

  return (
    <Frame
      title="Build an argument, then test it"
      caption="Pick premises for the conclusion and press Test. Validity is about the link between premises and conclusion; soundness also needs every premise to be true. The examples are invented for practice."
    >
      <div className="flex flex-wrap gap-2">
        {SCENARIOS.map((x, i) => (
          <Pill key={x.key} active={si === i} onClick={() => pickScenario(i)}>
            {x.label}
          </Pill>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">Choose the premises you want to offer as reasons.</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {s.premises.map((p, i) => {
          const after = verdict && chosen[i];
          return (
            <button
              key={p.text}
              type="button"
              aria-pressed={chosen[i]}
              onClick={() => toggle(i)}
              className="rounded-lg border-2 border-line px-3 py-2 text-left text-sm"
              style={{
                borderColor: after ? (p.true ? C.good : C.bad) : chosen[i] ? "currentColor" : undefined,
                background: chosen[i] ? "color-mix(in oklab, currentColor 8%, transparent)" : undefined,
              }}
            >
              <span className="font-medium">{p.text}</span>
              {after && <span className="mt-1 block text-xs text-muted">{p.note}</span>}
            </button>
          );
        })}
      </div>
      <p className="mt-3 border-t border-line pt-2 font-medium">So: {s.conclusion}</p>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <button type="button" onClick={test} disabled={n === 0} className="rounded-lg border border-foreground px-4 py-1.5 disabled:opacity-40">
          Test the argument
        </button>
        <span className="text-muted">{n} premise{n === 1 ? "" : "s"} chosen</span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={
          verdict
            ? `The argument is ${verdict.valid ? "valid" : "invalid"} and ${verdict.sound ? "sound" : "not sound"}.`
            : "Not tested yet. Three boxes for valid, all premises true, and sound are blank."
        }
      >
        {boxes.map((b, i) => {
          const x = gap + i * (bw + gap);
          const col = b.on === null ? C.grid : b.on ? C.good : C.bad;
          return (
            <g key={b.label}>
              <rect x={x} y={8} width={bw} height={44} rx={10} fill="none" stroke={col} strokeWidth={2.5} />
              <text x={x + bw / 2} y={35} textAnchor="middle" fontSize="14" fill={b.on === null ? C.soft : col} fontWeight={600}>
                {b.label}: {b.on === null ? "?" : b.on ? "yes" : "no"}
              </text>
            </g>
          );
        })}
      </svg>
      {verdict && (
        <div className="mt-2 space-y-2 text-sm" aria-live="polite">
          {verdict.valid ? (
            <p>
              <strong style={{ color: C.good }}>Valid.</strong> If the chosen premises were all true, the conclusion could not be false.
              {verdict.chosen.length > s.cores[0].length && " Extra premises do not break validity: they are simply idle."}
            </p>
          ) : (
            <p>
              <strong style={{ color: C.bad }}>Invalid.</strong> The premises could all be true while the conclusion is false. {s.counterexample}
            </p>
          )}
          {verdict.valid && !verdict.sound && (
            <p>
              <strong style={{ color: C.bad }}>Not sound.</strong> The reasoning works, but at least one premise is false, so the argument proves nothing about the world.
            </p>
          )}
          {verdict.sound && (
            <p>
              <strong style={{ color: C.good }}>Sound.</strong> Valid and every premise true. This is the only kind of deductive argument that proves its conclusion.
            </p>
          )}
          {!verdict.valid && verdict.chosen.every((k) => s.premises[k].true) && (
            <p>Notice: every premise you chose is true, and the conclusion may be true too, yet the argument is still invalid. True parts do not make a good link.</p>
          )}
        </div>
      )}
    </Frame>
  );
}

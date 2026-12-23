"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Gettier case walkthrough. The learner judges whether the person knows, then sees
// the three conditions of the justified-true-belief analysis, whether luck made the
// belief true, and how several proposed theories rule on the case.
type Verdict = "knows" | "does not know";
type Case = {
  key: string;
  label: string;
  source: string;
  story: string[];
  belief: string;
  T: boolean;
  B: boolean;
  J: boolean;
  lucky: boolean;
  usual: Verdict;
  note: string;
  theories: { name: string; says: Verdict; why: string }[];
};

const CASES: Case[] = [
  {
    key: "coins",
    label: "Smith and the coins",
    source: "Gettier (1963), first case",
    story: [
      "Smith and Jones have applied for the same job.",
      "Smith has strong evidence that Jones will get it, and he has just counted ten coins in Jones's pocket.",
      "Smith concludes: the man who will get the job has ten coins in his pocket.",
      "In fact Smith gets the job. And, without knowing it, Smith also has ten coins in his own pocket.",
    ],
    belief: "The man who will get the job has ten coins in his pocket.",
    T: true,
    B: true,
    J: true,
    lucky: true,
    usual: "does not know",
    note: "True, believed and justified, but true only by luck: the evidence was about Jones, and the belief came out true because of facts about Smith.",
    theories: [
      { name: "Justified true belief", says: "knows", why: "All three conditions are met, so this analysis counts it as knowledge. That is the problem Gettier exposed." },
      { name: "No false lemmas", says: "does not know", why: "Smith's reasoning passes through a false belief: that Jones will get the job." },
      { name: "Safety", says: "does not know", why: "Smith could very easily have been wrong: if his own pockets had been empty, the same reasoning would have led him astray." },
    ],
  },
  {
    key: "clock",
    label: "The stopped clock",
    source: "Russell (1948), older than Gettier",
    story: [
      "You glance at a station clock that reads 3:00, and you believe it is 3:00.",
      "It is 3:00.",
      "But the clock stopped exactly twelve hours ago. You happened to look at the one moment it was right.",
    ],
    belief: "It is 3:00.",
    T: true,
    B: true,
    J: true,
    lucky: true,
    usual: "does not know",
    note: "Reading a clock is normally a fine reason. Here the reason and the truth line up only by coincidence.",
    theories: [
      { name: "Justified true belief", says: "knows", why: "True, believed, and justified by a normally reliable clock." },
      { name: "No false lemmas", says: "does not know", why: "You relied on a false belief: that the clock is working." },
      { name: "Safety", says: "does not know", why: "A minute earlier or later, the same method would have given you a false belief." },
    ],
  },
  {
    key: "barn",
    label: "Fake barn country",
    source: "Carl Ginet's example, published by Goldman (1976)",
    story: [
      "Henry is driving through the countryside. Unknown to him, the area is full of fake barn facades that look exactly like barns from the road.",
      "He looks at one of the few real barns and thinks: that's a barn.",
      "His eyesight is good and he is looking at a real barn.",
    ],
    belief: "That's a barn.",
    T: true,
    B: true,
    J: true,
    lucky: true,
    usual: "does not know",
    note: "Many people say Henry does not know, though not everyone agrees. This case is hard for repairs that look only at Henry's own reasoning, because nothing in his reasoning is false.",
    theories: [
      { name: "Justified true belief", says: "knows", why: "True, believed, and justified by good eyesight." },
      { name: "No false lemmas", says: "knows", why: "Henry does not reason through any false belief. He just looks. So this repair still counts it as knowledge, which is why the case was such a blow to it." },
      { name: "Simple causal theory", says: "knows", why: "The real barn does cause his belief. That is why the case is used against the simple version of the causal theory." },
      { name: "Safety", says: "does not know", why: "He could easily have been looking at a fake, and he would have believed the same thing." },
    ],
  },
  {
    key: "ordinary",
    label: "Control: an ordinary case",
    source: "A control case, invented",
    story: [
      "Maya checks the train times on the official app, which is working normally.",
      "It says the next train leaves at 9:15. She believes it.",
      "The next train does leave at 9:15.",
    ],
    belief: "The next train leaves at 9:15.",
    T: true,
    B: true,
    J: true,
    lucky: false,
    usual: "knows",
    note: "No luck, no trick. This is the kind of case the justified-true-belief analysis was built for.",
    theories: [
      { name: "Justified true belief", says: "knows", why: "All three conditions hold." },
      { name: "No false lemmas", says: "knows", why: "Nothing false in her reasoning." },
      { name: "Safety", says: "knows", why: "In nearby situations the app would still have been right." },
    ],
  },
  {
    key: "guess",
    label: "Control: a lucky guess",
    source: "A control case, invented",
    story: ["Leo has no idea when the next train leaves. He picks a time at random: 9:15.", "The next train does leave at 9:15."],
    belief: "The next train leaves at 9:15.",
    T: true,
    B: true,
    J: false,
    lucky: true,
    usual: "does not know",
    note: "A true belief with no justification. Everyone agrees this is not knowledge, and the justification condition is there to rule it out.",
    theories: [
      { name: "Justified true belief", says: "does not know", why: "The justification condition fails." },
      { name: "No false lemmas", says: "does not know", why: "Built on top of justified true belief, so it rules this out too." },
      { name: "Safety", says: "does not know", why: "He could very easily have guessed wrong." },
    ],
  },
];

export function GettierWalkthrough() {
  const [ci, setCi] = useState(0);
  const [answers, setAnswers] = useState<(Verdict | null)[]>(CASES.map(() => null));
  const c = CASES[ci];
  const a = answers[ci];

  function answer(v: Verdict) {
    setAnswers((x) => x.map((y, k) => (k === ci ? v : y)));
  }

  const W = 640;
  const H = 110;
  const conds: { label: string; on: boolean }[] = [
    { label: "True", on: c.T },
    { label: "Believed", on: c.B },
    { label: "Justified", on: c.J },
  ];
  const bw = 150;
  const gap = 18;
  const ox = 20;

  return (
    <Frame
      title="Does this person know? A Gettier walkthrough"
      caption="Judge each case before you look. The coins, clock and barn cases are classics from the literature; the two controls are invented. Your own answers are not study data."
    >
      <div className="flex flex-wrap gap-2">
        {CASES.map((x, i) => (
          <Pill key={x.key} active={ci === i} onClick={() => setCi(i)}>
            {x.label}
            {answers[i] ? " (done)" : ""}
          </Pill>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted">{c.source}</p>
      <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm">
        {c.story.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <p className="mt-2 font-medium">Belief: &ldquo;{c.belief}&rdquo;</p>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Is this knowledge?</span>
        {(["knows", "does not know"] as Verdict[]).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => answer(v)}
            aria-pressed={a === v}
            className="rounded-lg border px-3 py-1"
            style={{ borderColor: a === v ? "currentColor" : undefined }}
          >
            {v === "knows" ? "Yes, they know" : "No, they don't know"}
          </button>
        ))}
      </div>
      {a && (
        <>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mt-3 w-full"
            role="img"
            aria-label={`Conditions: true ${c.T ? "yes" : "no"}, believed ${c.B ? "yes" : "no"}, justified ${c.J ? "yes" : "no"}. ${c.lucky ? "True by luck." : "Not lucky."}`}
          >
            {conds.map((d, i) => {
              const x = ox + i * (bw + gap);
              const col = d.on ? C.good : C.bad;
              return (
                <g key={d.label}>
                  <rect x={x} y={14} width={bw} height={52} rx={10} fill="none" stroke={col} strokeWidth={2.5} />
                  <text x={x + bw / 2} y={46} textAnchor="middle" fontSize="15" fontWeight={600} fill={col}>
                    {d.label}: {d.on ? "yes" : "no"}
                  </text>
                </g>
              );
            })}
            <g>
              <rect x={ox + 3 * (bw + gap)} y={14} width={W - ox - 3 * (bw + gap) - 10} height={52} rx={10} fill={c.lucky ? C.b : "none"} opacity={c.lucky ? 0.18 : 1} stroke={c.lucky ? C.b : C.grid} strokeWidth={2.5} />
              <text x={ox + 3 * (bw + gap) + (W - ox - 3 * (bw + gap) - 10) / 2} y={46} textAnchor="middle" fontSize="15" fontWeight={600} fill={c.lucky ? C.b : C.soft}>
                {c.lucky ? "True by luck" : "No luck"}
              </text>
            </g>
            <text x={ox} y={92} fontSize="12" fill={C.soft}>
              The justified-true-belief analysis needs the first three boxes. It has no box for luck.
            </text>
          </svg>
          <p className="mt-2 text-sm" aria-live="polite">
            {a === c.usual ? "Most people judge this case the same way you did. " : "Most people judge this case the other way. "}
            {c.note}
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line">
                  <th className="py-1 pr-3">Theory</th>
                  <th className="py-1 pr-3">Verdict</th>
                  <th className="py-1">Why</th>
                </tr>
              </thead>
              <tbody>
                {c.theories.map((t) => (
                  <tr key={t.name} className="border-b border-line align-top">
                    <td className="py-1 pr-3 font-medium">{t.name}</td>
                    <td className="py-1 pr-3" style={{ color: t.says === c.usual ? C.good : C.bad }}>
                      {t.says}
                    </td>
                    <td className="py-1">{t.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-1 text-xs text-muted">Green: the theory agrees with the usual verdict on this case. Red: it disagrees.</p>
          </div>
        </>
      )}
    </Frame>
  );
}

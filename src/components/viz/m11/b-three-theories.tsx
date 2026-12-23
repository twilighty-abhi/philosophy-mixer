"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type View = { question: string; reasoning: string; leans: string; struggle: string };
type Dilemma = { label: string; story: string; options: [string, string]; views: [View, View, View] };

const THEORIES = ["Consequentialism", "Kantian deontology", "Virtue ethics"];
const COLOURS = [C.a, C.b, C.good];

// Teaching illustrations written for this course. Each column shows one common way of applying the theory;
// defenders of each theory disagree among themselves, and none is marked correct.
const DILEMMAS: Dilemma[] = [
  {
    label: "The reference",
    story: "A friend who was a mediocre employee asks you to write a glowing job reference. They badly need the job, and the employer will rely on what you say.",
    options: ["Write the glowing reference", "Write an honest, fair one"],
    views: [
      {
        question: "Which choice produces the most wellbeing for everyone affected, counted equally?",
        reasoning: "Your friend gains a lot from the job. But the employer, the colleagues and the other applicants count too, and so does the trust that makes references useful at all.",
        leans: "Probably the honest reference, once everyone affected is counted. It depends on the numbers.",
        struggle: "The sums are hard to do, and a different estimate of the effects could flip the verdict.",
      },
      {
        question: "Could you will your rule as a universal law? Are you treating anyone merely as a means?",
        reasoning: "A rule of \"write false references for friends\" would, if everyone followed it, make references worthless. And deceiving the employer uses them as a tool for your friend's ends.",
        leans: "The honest reference.",
        struggle: "It may seem rigid if your friend's need is desperate, and it says little about how warm or generous the honest letter should be.",
      },
      {
        question: "What would an honest, loyal and practically wise person do here?",
        reasoning: "Honesty and loyalty both bear on this. A wise friend might write a truthful letter that stresses real strengths, and talk frankly with the friend about it.",
        leans: "An honest letter, written with kindness, though it does not give a rule for exactly what to write.",
        struggle: "Critics say \"do what the virtuous person would do\" gives little guidance when virtues seem to pull apart.",
      },
    ],
  },
  {
    label: "The promise",
    story: "You promised to help a friend move house on Saturday. On Friday, you are asked to volunteer on Saturday at an event that would help many more people, and no one else can step in.",
    options: ["Keep the promise", "Break it and volunteer"],
    views: [
      {
        question: "Which choice produces the most wellbeing for everyone affected, counted equally?",
        reasoning: "More people are helped by the event. Against that: your friend's disappointment, and the wider cost of promises becoming less reliable.",
        leans: "Often volunteering, if the extra good is large. Rule utilitarians may favour keeping promises as a general practice.",
        struggle: "Critics say this treats a promise as just one more input to a sum, and could license breaking promises whenever it looks slightly better.",
      },
      {
        question: "Could you will your rule as a universal law? Are you treating anyone merely as a means?",
        reasoning: "\"Break promises whenever something better comes up\" would undermine promising if everyone acted on it. You also owe your friend something you do not owe strangers.",
        leans: "Keep the promise, unless your friend releases you.",
        struggle: "Duties can conflict, and it is not obvious how a duty to keep promises should be weighed against a duty to help others.",
      },
      {
        question: "What would a faithful, generous and practically wise person do here?",
        reasoning: "Faithfulness and generosity point different ways. A wise person might ask the friend, explain, and look for a way to honour both.",
        leans: "Either, depending on the details: practical wisdom is meant to respond to them.",
        struggle: "\"It depends on the details\" is exactly the vagueness critics complain of.",
      },
    ],
  },
];

export function ThreeTheories() {
  const [di, setDi] = useState(0);
  const [pick, setPick] = useState<Record<number, number>>({});
  const [weight, setWeight] = useState<Record<number, number>>({});
  const d = DILEMMAS[di];
  const chosen = pick[di];

  return (
    <Frame
      title="Try it: one dilemma, three theories"
      caption="Dilemmas and analyses written for this course as illustrations. Each column shows one common way of applying the theory; defenders of each theory disagree among themselves. No answer is marked correct."
    >
      <div className="flex flex-wrap gap-2">
        {DILEMMAS.map((x, i) => (
          <Pill key={x.label} active={di === i} onClick={() => setDi(i)}>
            {x.label}
          </Pill>
        ))}
      </div>
      <p className="mt-3 rounded-lg border border-line p-3">{d.story}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Your first answer:</span>
        {d.options.map((o, i) => (
          <button
            key={o}
            type="button"
            aria-pressed={chosen === i}
            onClick={() => setPick((s) => ({ ...s, [di]: i }))}
            className={`rounded-full border px-3 py-1 text-xs ${chosen === i ? "border-foreground bg-foreground text-background" : "border-line"}`}
          >
            {o}
          </button>
        ))}
      </div>
      {chosen === undefined ? (
        <p className="mt-3 text-sm text-muted">Choose your own answer first, then the three analyses appear.</p>
      ) : (
        <>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {d.views.map((v, i) => (
              <div key={THEORIES[i]} className="rounded-lg border p-3 text-sm" style={{ borderColor: COLOURS[i] }}>
                <p className="font-semibold" style={{ color: COLOURS[i] }}>
                  {THEORIES[i]}
                </p>
                <p className="mt-1 italic">{v.question}</p>
                <p className="mt-2">{v.reasoning}</p>
                <p className="mt-2">
                  <span className="font-medium">Tends towards: </span>
                  {v.leans}
                </p>
                <p className="mt-2 text-muted">
                  <span className="font-medium">Where critics press: </span>
                  {v.struggle}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 text-sm">
            <p className="text-muted">Which question did the most work in your own answer?</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {THEORIES.map((t, i) => (
                <Pill key={t} active={weight[di] === i} onClick={() => setWeight((s) => ({ ...s, [di]: i }))}>
                  {t}
                </Pill>
              ))}
            </div>
            {weight[di] !== undefined && (
              <p className="mt-2">
                You answered &ldquo;{d.options[chosen].toLowerCase()}&rdquo; and said the {THEORIES[weight[di]].toLowerCase()} question mattered most. Try the other dilemma: does the same question win there too? If it changes, notice what made it change.
              </p>
            )}
          </div>
        </>
      )}
    </Frame>
  );
}

"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// "Spot the principle": short invented scenarios. The learner names the principle at work,
// then sees how it works, how strong the evidence is, how to recognise it and how to resist it.
// Evidence notes summarise the module 8 research briefs; they are not new claims.

type Key = "reciprocity" | "commitment" | "social" | "authority" | "liking" | "scarcity" | "unity";

const PRINCIPLES: { key: Key; label: string; evidence: string }[] = [
  {
    key: "reciprocity",
    label: "Reciprocity",
    evidence:
      "Field evidence: in one charity mailing of about 10,000 letters, a gift made donations more frequent (Falk 2007). No independent replication of that mailing was found.",
  },
  {
    key: "commitment",
    label: "Commitment and consistency",
    evidence:
      "A meta-analysis of environmental studies found commitment-making changed behaviour on average, but the authors call the results mixed and the mechanisms unclear (Lokhorst and colleagues 2013).",
  },
  {
    key: "social",
    label: "Social proof",
    evidence:
      "Mixed. The famous hotel towel result failed a direct replication in two German hotels. Neighbour-comparison energy reports cut use by about 2.0% on average at large scale (Allcott 2011).",
  },
  {
    key: "authority",
    label: "Authority",
    evidence:
      "Often illustrated with Milgram's obedience studies, but later work suggests people obeyed when they identified with the scientific goal, not simply because they were told to (module 7).",
  },
  {
    key: "liking",
    label: "Liking",
    evidence:
      "Four experiments found that a shared birthday, first name or fingerprint pattern raised compliance (Burger and colleagues 2004). No independent preregistered replication was found.",
  },
  {
    key: "scarcity",
    label: "Scarcity",
    evidence:
      "The classic study: cookies from a jar of 2 were rated more desirable than from a jar of 10 (Worchel and colleagues 1975). No direct replication was found.",
  },
  {
    key: "unity",
    label: "Unity",
    evidence:
      "The newest principle, first proposed in 2016. Whether it adds anything beyond liking and social identity is still argued about.",
  },
];

type Scenario = { text: string; answer: Key; how: string; spot: string; resist: string };

const SETS: Record<string, Scenario[]> = {
  intro: [
    {
      text: "A man at the station presses a paper flower into your hand, smiles, then asks for a donation to his group.",
      answer: "reciprocity",
      how: "An unrequested gift creates a felt debt before you have decided anything.",
      spot: "A gift you did not ask for, followed quickly by a request.",
      resist: "Treat the gift and the request as two separate things. You can keep the flower, or hand it back, and still say no.",
    },
    {
      text: "A sign-up form asks: \"Are you someone who cares about the planet?\" Tick yes, and the next screen asks for a monthly payment.",
      answer: "commitment",
      how: "A small stated position makes a later, matching request feel like the consistent thing to do.",
      spot: "An easy first yes, especially about your identity, before the real ask.",
      resist: "Ask yourself whether you would agree to the second request if it had come first.",
    },
    {
      text: "A booking site shows: \"38 people in your area booked this hotel today.\"",
      answer: "social",
      how: "What other people do is used as a shortcut for what is right or good.",
      spot: "Counts of other people, popularity labels, \"most people like you\".",
      resist: "Ask whether those people had your needs, and whether the number can be checked.",
    },
    {
      text: "An advert for a supplement shows a smiling person in a white coat and the words \"clinically inspired\".",
      answer: "authority",
      how: "Symbols of expertise (titles, uniforms) trigger the rule \"experts are usually right\".",
      spot: "Costumes, titles and vague science words without a named study.",
      resist: "Ask: is this person a real expert in this exact question, and what is the actual evidence?",
    },
    {
      text: "A salesperson notices your football shirt, says he supports the same team, and only then mentions the extended warranty.",
      answer: "liking",
      how: "We say yes more easily to people we like, and similarity raises liking, even when it is a coincidence.",
      spot: "Sudden warmth, compliments or \"we're the same\" moments right before a request.",
      resist: "Separate the person from the offer. Would the warranty look as good from someone you did not like?",
    },
    {
      text: "A checkout page shows a countdown: \"Price held for 09:59. Only 2 left at this price.\"",
      answer: "scarcity",
      how: "Things seem more valuable when they look limited or about to vanish.",
      spot: "Timers, \"only N left\", \"limited edition\", \"ends tonight\".",
      resist: "Ask: do I want this at the normal price and the normal time? Reload the page later and see if the timer is real.",
    },
    {
      text: "A fundraising email opens: \"As a fellow graduate of our school, you are family. Families look after each other.\"",
      answer: "unity",
      how: "A shared identity (\"we\") turns a request into something you owe your own group.",
      spot: "\"One of us\" language: family, home town, tribe, fellow members.",
      resist: "Ask whether you would give if a stranger made the same case on its merits.",
    },
  ],
  rc: [
    {
      text: "A charity posts you a pen and a set of greeting cards you never asked for, with a donation form tucked inside.",
      answer: "reciprocity",
      how: "The gift arrives first, so you feel in debt before choosing.",
      spot: "Unrequested items in the post, with a request attached.",
      resist: "Decide on the charity as if the gift had not arrived. Keeping an unasked-for gift does not oblige you.",
    },
    {
      text: "A gym trainer asks you to write your goal on a card, sign it and pin it to the public board. Next week he offers a twelve-month contract \"to match your goal\".",
      answer: "commitment",
      how: "A written, public, effortful commitment is thought to bind more strongly, and the offer is framed to match it.",
      spot: "Requests to write, sign or announce something, followed by a request that \"fits\" it.",
      resist: "Your goal and their contract are different things. Ask what else would serve the goal.",
    },
    {
      text: "A shop gives you a free coffee while you wait, then the assistant brings out the premium model \"just for you\".",
      answer: "reciprocity",
      how: "A small favour can produce a feeling that a bigger return is due.",
      spot: "Hospitality that comes right before the most expensive option.",
      resist: "Name it to yourself: \"this is a favour meant to make me feel I owe something\". Then compare the models on price and need.",
    },
    {
      text: "An online survey asks, \"Do you agree that saving money matters?\" After you click yes, it says: \"Then you'll want our paid budgeting plan.\"",
      answer: "commitment",
      how: "An almost automatic yes is used as a stand you now feel you should stay consistent with.",
      spot: "Questions nobody would answer no to, used as a lead-in.",
      resist: "Agreeing with a general value does not commit you to a specific product.",
    },
    {
      text: "A colleague covers your shift on Friday. On Monday she asks you to cover her whole weekend.",
      answer: "reciprocity",
      how: "The return asked for can be bigger than the original favour.",
      spot: "A request that is much larger than what you received.",
      resist: "Repaying fairly is reasonable. Offer something of similar size, and say so.",
    },
  ],
  social: [
    {
      text: "A restaurant menu marks one dish: \"Most ordered this month.\"",
      answer: "social",
      how: "Popularity is used as a stand-in for quality.",
      spot: "\"Best-seller\", \"most popular\", \"trending\".",
      resist: "Popular with whom? Decide what you actually feel like eating.",
    },
    {
      text: "A video about a diet is narrated by someone introduced as \"Dr\" with no field given. The doctorate turns out to be in music.",
      answer: "authority",
      how: "A title switches on deference even when it has nothing to do with the topic.",
      spot: "Titles and credentials that are not about the exact question.",
      resist: "Check what the expertise is in, and look for the evidence itself.",
    },
    {
      text: "A stranger messaging you about an investment says she grew up in your town and shares your birthday.",
      answer: "liking",
      how: "Incidental similarity raises liking, and liking raises compliance.",
      spot: "Coincidences that appear very early in a conversation with someone who wants something.",
      resist: "Coincidence says nothing about whether the investment is sound.",
    },
    {
      text: "A ticket site says \"Almost sold out!\" next to every concert on the page.",
      answer: "scarcity",
      how: "Apparent rarity raises perceived value and urgency.",
      spot: "The same scarcity warning on everything, or warnings with no number.",
      resist: "If every item is \"almost gone\", the label carries no information.",
    },
    {
      text: "A hotel card in your bathroom reads: \"Most guests who stayed in this room reused their towels.\"",
      answer: "social",
      how: "A descriptive norm (what others do), tied to people in your exact situation.",
      spot: "Statements about what \"most people\" or \"people like you\" do.",
      resist: "This one is harmless, but the habit is the same: ask whether the claim is true and whether it should matter to you.",
    },
    {
      text: "A political ad says: \"People from our region stick together. Vote for one of our own.\"",
      answer: "unity",
      how: "Shared identity is offered in place of reasons.",
      spot: "\"Us\" language that replaces arguments about policy.",
      resist: "Ask what this candidate would actually do, and whether you would support it from an outsider.",
    },
  ],
};

export function PrincipleSorter({ set = "intro" }: { set?: string }) {
  const scenarios = SETS[set] ?? SETS.intro;
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState<(Key | null)[]>(() => scenarios.map(() => null));
  const s = scenarios[i];
  const pick = picks[i];
  const right = picks.filter((p, k) => p === scenarios[k].answer).length;
  const done = picks.filter((p) => p !== null).length;
  const info = PRINCIPLES.find((p) => p.key === s.answer)!;
  const pickedLabel = pick ? PRINCIPLES.find((p) => p.key === pick)!.label : "";

  function choose(k: Key) {
    if (pick) return;
    setPicks((p) => p.map((v, j) => (j === i ? k : v)));
  }

  const W = 640;
  const H = 40;
  const step = (W - 40) / scenarios.length;

  return (
    <Frame
      title="Spot the principle"
      caption="The scenarios are invented for practice. The evidence notes summarise the studies covered in this module's lessons."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Scenario ${i + 1} of ${scenarios.length}. ${done} answered, ${right} correct.`}
      >
        {scenarios.map((sc, k) => {
          const p = picks[k];
          const fill = p === null ? "none" : p === sc.answer ? C.good : C.bad;
          return (
            <g key={k}>
              <circle cx={20 + step * k + step / 2} cy={20} r={k === i ? 11 : 8} fill={fill} stroke={k === i ? "currentColor" : C.soft} strokeWidth={k === i ? 2 : 1.5} />
              <text x={20 + step * k + step / 2} y={24} textAnchor="middle" fontSize="11" fill={p === null ? C.soft : "#fff"}>
                {k + 1}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="mt-3 rounded-lg border border-line p-4">{s.text}</p>
      <p className="mt-3 text-sm text-muted">Which principle is being used?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {PRINCIPLES.map((p) => (
          <Pill key={p.key} active={pick === p.key} onClick={() => choose(p.key)}>
            {p.label}
          </Pill>
        ))}
      </div>

      {pick && (
        <div className="mt-4 space-y-2 text-sm" aria-live="polite">
          <p>
            <strong style={{ color: pick === s.answer ? C.good : C.bad }}>
              {pick === s.answer ? "Yes: " : `Not quite. You chose ${pickedLabel}; this is mainly `}
              {info.label}.
            </strong>
          </p>
          <p>
            <strong>How it works.</strong> {s.how}
          </p>
          <p>
            <strong>How strong the evidence is.</strong> {info.evidence}
          </p>
          <p>
            <strong>How to recognise it.</strong> {s.spot}
          </p>
          <p>
            <strong>How to resist it.</strong> {s.resist}
          </p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="text-muted">
          {right} of {done} correct so far
        </span>
        <div className="flex gap-3">
          <button type="button" className="text-accent underline underline-offset-2 disabled:opacity-40" disabled={i === 0} onClick={() => setI(i - 1)}>
            Previous
          </button>
          <button
            type="button"
            className="text-accent underline underline-offset-2 disabled:opacity-40"
            disabled={i === scenarios.length - 1}
            onClick={() => setI(i + 1)}
          >
            Next scenario
          </button>
          <button
            type="button"
            className="text-accent underline underline-offset-2"
            onClick={() => {
              setPicks(scenarios.map(() => null));
              setI(0);
            }}
          >
            Start again
          </button>
        </div>
      </div>
    </Frame>
  );
}

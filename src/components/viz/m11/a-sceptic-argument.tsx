"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// The brain-in-a-vat argument as three steps. The learner picks where to get off:
// reject a premise, accept the conclusion, or say it depends on context. Each route
// shows who takes it, its strongest case, and its main cost.
type Target = "p1" | "p2" | "c" | "all";
type Route = { key: string; label: string; target: Target; who: string; case: string; cost: string };

const STEPS: { id: "p1" | "p2" | "c"; tag: string; text: string }[] = [
  { id: "p1", tag: "Premise 1", text: "If I know I have hands, then I know I am not a brain in a vat." },
  { id: "p2", tag: "Premise 2", text: "I do not know I am not a brain in a vat. My experiences would be the same either way." },
  { id: "c", tag: "Conclusion", text: "So I do not know I have hands." },
];

const ROUTES: Route[] = [
  {
    key: "sceptic",
    label: "Accept the conclusion",
    target: "c",
    who: "The sceptic",
    case: "The argument is valid and each premise looks true, so the honest thing is to accept where it leads. This is a claim about knowledge, not a refusal to live normally: you can still use your hands.",
    cost: "Very few philosophers take this route. In the 2009 PhilPapers survey, 4.8% chose scepticism about the external world.",
  },
  {
    key: "moore",
    label: "Reject premise 2: Moore",
    target: "p2",
    who: "G. E. Moore (1939)",
    case: "Holding up his hands, Moore said \"here is one hand\" and \"here is another\", and called this a rigorous proof that external things exist: he knew the premises, and they entail the conclusion. On the usual reading, he is more certain he has hands than he is of any premise the sceptic uses, so if one must go, it is premise 2.",
    cost: "The usual complaint is that this does not engage with the sceptic's doubt, and simply assumes what is in question. (This course's fact-check did not find that objection in its main reference source, so treat it as the common reading.)",
  },
  {
    key: "putnam",
    label: "Reject premise 2: Putnam",
    target: "p2",
    who: "Putnam (1981)",
    case: "If you had always been a brain in a vat, your words \"brain\" and \"vat\" would not refer to real brains and vats, because you would never have been in contact with any. So the sentence \"I am a brain in a vat\" would be false whenever you said it. The sceptical hypothesis cannot be true of you.",
    cost: "It depends on a contested theory of meaning (content externalism). It does not rule out a brain that was put in a vat only recently. And it shows at most that the hypothesis cannot be true of us, not that scepticism about knowledge is beaten.",
  },
  {
    key: "nozick",
    label: "Reject premise 1: deny closure",
    target: "p1",
    who: "Nozick (1981)",
    case: "Knowledge needs sensitivity: if it were false, you would not believe it. If you had no hands, you would not believe you had them, so you know you have hands. But if you were a brain in a vat, you would still believe you were not. So you can know you have hands without knowing you are not envatted, and premise 1 fails.",
    cost: "Premise 1 rests on closure: if you know P, and know that P implies Q, you are in a position to know Q. Many find giving up that principle too high a price.",
  },
  {
    key: "context",
    label: "It depends on the context",
    target: "all",
    who: "Contextualists such as DeRose (1995) and Lewis",
    case: "\"Know\" works like \"tall\": its standard shifts with the conversation. In ordinary life the standard is modest, and \"I know I have hands\" is true. When a sceptic raises the brain in a vat, the standard rises and, in that conversation, the sceptic is right. Both verdicts are true, each in its context. This explains why the argument feels compelling and why everyday knowledge claims are still fine.",
    cost: "Critics such as Sosa say this is a thesis about the word \"know\", so it does not settle whether we actually know anything.",
  },
];

export function ScepticArgument() {
  const [ri, setRi] = useState<number | null>(null);
  const r = ri === null ? null : ROUTES[ri];

  const W = 640;
  const H = 230;
  const bw = 616;
  const bh = 52;
  const ox = (W - bw) / 2;

  function state(id: "p1" | "p2" | "c") {
    if (!r) return "neutral";
    if (r.target === "all") return "context";
    if (r.target === id) return r.target === "c" ? "accepted" : "rejected";
    if (r.target === "c") return "kept";
    return id === "c" ? "blocked" : "kept";
  }

  return (
    <Frame
      title="Where do you get off? The brain-in-a-vat argument"
      caption="The argument is valid, so you cannot accept both premises and reject the conclusion. Choose a route and see who takes it, its strongest case, and what it costs."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={r ? `Route chosen: ${r.label}. ${r.target === "all" ? "Each step is true in one context or another." : r.target === "c" ? "Both premises and the conclusion are accepted." : `${STEPS.find((s) => s.id === r.target)?.tag} is rejected, so the conclusion no longer follows.`}` : "The argument: two premises and a conclusion. No route chosen yet."}
      >
        {STEPS.map((s, i) => {
          const y = 8 + i * (bh + 22);
          const st = state(s.id);
          const stroke = st === "rejected" ? C.bad : st === "accepted" ? C.b : st === "blocked" ? C.soft : st === "context" ? C.a : st === "kept" ? C.good : C.grid;
          return (
            <g key={s.id} opacity={st === "blocked" ? 0.5 : 1}>
              {i > 0 && <line x1={W / 2} x2={W / 2} y1={y - 20} y2={y - 2} stroke={C.soft} strokeWidth={1.5} markerEnd="url(#sk-arrow)" />}
              <rect x={ox} y={y} width={bw} height={bh} rx={10} fill="none" stroke={stroke} strokeWidth={st === "neutral" ? 1.5 : 2.5} strokeDasharray={st === "blocked" ? "5 4" : undefined} />
              <text x={ox + 14} y={y + 20} fontSize="11" fill={C.soft}>
                {s.tag}
                {st === "rejected" ? ": rejected" : st === "accepted" ? ": accepted" : st === "blocked" ? ": no longer follows" : st === "context" ? ": true in some contexts, false in others" : ""}
              </text>
              <text x={ox + 14} y={y + 39} fontSize="13" fill="currentColor" textDecoration={st === "rejected" ? "line-through" : undefined}>
                {s.text}
              </text>
            </g>
          );
        })}
        <defs>
          <marker id="sk-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill={C.soft} />
          </marker>
        </defs>
      </svg>
      <div className="mt-3 flex flex-wrap gap-2">
        {ROUTES.map((x, i) => (
          <Pill key={x.key} active={ri === i} onClick={() => setRi(i)}>
            {x.label}
          </Pill>
        ))}
      </div>
      {r ? (
        <div className="mt-3 space-y-2 text-sm" aria-live="polite">
          <p className="font-medium">{r.who}</p>
          <p>
            <strong style={{ color: C.good }}>Strongest case.</strong> {r.case}
          </p>
          <p>
            <strong style={{ color: C.bad }}>The cost.</strong> {r.cost}
          </p>
        </div>
      ) : (
        <p className="mt-3 text-sm text-muted">Pick a route. Try them all: every one has a price.</p>
      )}
    </Frame>
  );
}

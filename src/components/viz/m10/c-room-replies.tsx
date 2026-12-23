"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Reply = { key: string; name: string; who: string; claim: string; answer: string };

// Replies and Searle's answers as the module's research brief gives them
// (Searle 1980 for the first four; SEP for Dennett's 1987 objection).
const REPLIES: Reply[] = [
  {
    key: "systems",
    name: "Systems reply",
    who: "Discussed in Searle 1980",
    claim: "The man is only one part, like a computer's processor. The whole system (man, rulebook, paper) understands.",
    answer: "Let the man memorise the rulebook. Now he is the whole system, and he still understands nothing.",
  },
  {
    key: "robot",
    name: "Robot reply",
    who: "Discussed in Searle 1980",
    claim: "Put the program in a robot with sensors and effectors, so the symbols connect to the world.",
    answer: "The sensor data also arrive as symbols, which the man would manipulate without understanding them.",
  },
  {
    key: "brain",
    name: "Brain simulator reply",
    who: "Discussed in Searle 1980",
    claim: "Simulate every neuron of a brain.",
    answer: "Simulating the brain's formal structure still misses its causal powers, just as a simulated rainstorm makes nothing wet.",
  },
  {
    key: "other",
    name: "Other minds reply",
    who: "Discussed in Searle 1980",
    claim: "We judge other people's understanding by their behaviour, so we should judge machines the same way.",
    answer: "The question is what understanding is, not how we come to know about it.",
  },
  {
    key: "intuition",
    name: "Intuition reply",
    who: "Dennett, \"Fast thinking\" (1987)",
    claim: "The scenario misleads. A rulebook that really worked would be astronomically large and the process would have to be enormously fast. Our intuition about a slow man with a book does not transfer.",
    answer: "The research brief does not record a reply from Searle to this objection.",
  },
];

const W = 520;
const ROW = 28;
const H = REPLIES.length * ROW + 30;

export function ChineseRoomReplies() {
  const [key, setKey] = useState("systems");
  const [shown, setShown] = useState(false);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const r = REPLIES.find((x) => x.key === key)!;
  const x = (v: number) => 170 + (v / 5) * (W - 200);

  return (
    <Frame
      title="Weigh it: the replies to the Chinese room"
      caption="Each reply is followed by Searle's answer as the brief reports it. Your ratings are your own judgement, not data; there is no agreed score, and philosophers still disagree about every one of these."
    >
      <div className="flex flex-wrap gap-2">
        {REPLIES.map((x) => (
          <Pill
            key={x.key}
            active={key === x.key}
            onClick={() => {
              setKey(x.key);
              setShown(false);
            }}
          >
            {x.name}
          </Pill>
        ))}
      </div>

      <div className="mt-3 rounded-md border border-line p-3 text-sm" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          {r.name} · {r.who}
        </p>
        <p className="mt-1">{r.claim}</p>
        {shown ? (
          <p className="mt-2">
            <strong>Searle&rsquo;s answer:</strong> {r.answer}
          </p>
        ) : (
          <button type="button" className="mt-2 text-accent underline underline-offset-2" onClick={() => setShown(true)}>
            Think of Searle&rsquo;s answer, then reveal it
          </button>
        )}
        {shown && (
          <div className="mt-3">
            <p className="text-muted">After the answer, how strong does this reply still seem to you?</p>
            <div className="mt-1 flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={ratings[r.key] === v}
                  aria-label={`Rate ${v} of 5`}
                  onClick={() => setRatings((s) => ({ ...s, [r.key]: v }))}
                  className={`h-8 w-8 rounded-full border ${ratings[r.key] === v ? "border-foreground bg-foreground text-background" : "border-line"}`}
                >
                  {v}
                </button>
              ))}
            </div>
            <p className="mt-1 text-xs text-muted">1 = Searle&rsquo;s answer defeats it; 5 = the reply survives untouched.</p>
          </div>
        )}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Your ratings: ${REPLIES.map((x) => `${x.name} ${ratings[x.key] ?? "not rated"}`).join(", ")}.`}
      >
        {[0, 1, 2, 3, 4, 5].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={4} y2={H - 22} stroke={C.grid} />
            <text x={x(g)} y={H - 8} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        {REPLIES.map((rep, i) => {
          const y = 6 + i * ROW;
          const v = ratings[rep.key];
          return (
            <g key={rep.key}>
              <text x={160} y={y + 15} textAnchor="end" fontSize="12" fill="currentColor" fontWeight={rep.key === key ? 700 : 400}>
                {rep.name}
              </text>
              {v ? (
                <rect x={x(0)} y={y + 3} width={x(v) - x(0)} height={16} rx={3} fill={C.a} />
              ) : (
                <text x={x(0) + 6} y={y + 15} fontSize="11" fill={C.soft}>
                  not rated yet
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}

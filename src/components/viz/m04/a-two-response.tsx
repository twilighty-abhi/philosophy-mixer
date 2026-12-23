"use client";

import { useEffect, useState } from "react";
import { C, Frame } from "../shared";

// A two-response demo in the style of Bago and De Neys (2017): each puzzle is answered first under a
// short time limit, then again with no limit. Only the bat-and-ball item is from the Cognitive
// Reflection Test; the others are puzzles written for this course that also have a tempting wrong answer.

const QUICK_MS = 6000;

const ITEMS: { q: string; options: string[]; correct: number; lure: number; why: string }[] = [
  {
    q: "A bat and a ball cost $1.10 together. The bat costs $1 more than the ball. How much is the ball?",
    options: ["10 cents", "5 cents", "1 cent"],
    correct: 1,
    lure: 0,
    why: "If the ball were 10 cents, the bat would be $1.10 and the total $1.20. With a 5-cent ball, the bat is $1.05 and the total $1.10.",
  },
  {
    q: "A price is cut by 50%. The new price is then raised by 50%. Compared with the original, the final price is:",
    options: ["25% higher", "the same", "25% lower"],
    correct: 2,
    lure: 1,
    why: "Start at 100. Half off gives 50. Adding 50% of 50 gives 75, which is 25% below where you started.",
  },
  {
    q: "In a race, you overtake the runner in second place. What place are you in now?",
    options: ["First", "Second", "Third"],
    correct: 1,
    lure: 0,
    why: "You took the place of the runner in second. The leader is still ahead of you.",
  },
  {
    q: "Anna is looking at Ben. Ben is looking at Cara. Anna is married; Cara is not. Is a married person looking at an unmarried person?",
    options: ["Yes", "No", "Cannot be determined"],
    correct: 0,
    lure: 2,
    why: "Ben is either married (then he is looking at unmarried Cara) or unmarried (then married Anna is looking at him). Either way the answer is yes.",
  },
];

type Phase = "intro" | "quick" | "final" | "summary";

export function TwoResponse() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [idx, setIdx] = useState(0);
  const [quick, setQuick] = useState<(number | null)[]>(ITEMS.map(() => null));
  const [final, setFinal] = useState<(number | null)[]>(ITEMS.map(() => null));

  useEffect(() => {
    if (phase !== "quick") return;
    const t = window.setTimeout(() => setPhase("final"), QUICK_MS);
    return () => window.clearTimeout(t);
  }, [phase, idx]);

  function answerQuick(i: number) {
    setQuick((q) => q.map((v, j) => (j === idx ? i : v)));
    setPhase("final");
  }

  function answerFinal(i: number) {
    setFinal((f) => f.map((v, j) => (j === idx ? i : v)));
    if (idx + 1 < ITEMS.length) {
      setIdx(idx + 1);
      setPhase("quick");
    } else {
      setPhase("summary");
    }
  }

  function restart() {
    setQuick(ITEMS.map(() => null));
    setFinal(ITEMS.map(() => null));
    setIdx(0);
    setPhase("intro");
  }

  const item = ITEMS[idx];
  const counts = { rightRight: 0, wrongRight: 0, rightWrong: 0, wrongWrong: 0 };
  ITEMS.forEach((it, i) => {
    const q = quick[i] === it.correct;
    const f = final[i] === it.correct;
    if (q && f) counts.rightRight++;
    else if (!q && f) counts.wrongRight++;
    else if (q && !f) counts.rightWrong++;
    else counts.wrongWrong++;
  });

  const btn = "rounded-lg border border-line px-3 py-2 text-left hover:border-foreground/40";

  return (
    <Frame
      title="Try it: a quick answer, then a considered one"
      caption="A demonstration of the two-response method, not a research measure. Only the bat-and-ball puzzle comes from the Cognitive Reflection Test; the other three were written for this course. Each has a tempting wrong answer."
    >
      <div className="text-sm">
        {phase === "intro" && (
          <div className="space-y-3">
            <p>
              You will see {ITEMS.length} short puzzles. For each one, first give the answer that comes to mind within six seconds. Then you will see it again with no time
              limit, and can keep or change your answer.
            </p>
            <button type="button" onClick={() => setPhase("quick")} className="rounded-full border border-foreground bg-foreground px-4 py-1.5 text-background">
              Start
            </button>
          </div>
        )}

        {(phase === "quick" || phase === "final") && (
          <div className="space-y-3">
            <p className="text-muted">
              Puzzle {idx + 1} of {ITEMS.length} · {phase === "quick" ? "quick answer: go with your first thought" : "considered answer: take as long as you like"}
            </p>
            {phase === "quick" && (
              <svg viewBox="0 0 300 6" className="h-1.5 w-full" aria-hidden="true">
                <rect x="0" y="0" width="300" height="6" fill={C.grid} rx="3" />
                <rect key={idx} x="0" y="0" width="300" height="6" fill={C.b} rx="3">
                  <animate attributeName="width" from="300" to="0" dur={`${QUICK_MS / 1000}s`} fill="freeze" />
                </rect>
              </svg>
            )}
            <p className="font-medium">{item.q}</p>
            <div className="flex flex-col gap-2">
              {item.options.map((o, i) => (
                <button key={o} type="button" className={btn} onClick={() => (phase === "quick" ? answerQuick(i) : answerFinal(i))}>
                  {o}
                </button>
              ))}
            </div>
            {phase === "final" && (
              <p className="text-muted">Your quick answer: {quick[idx] === null ? "none (time ran out)" : item.options[quick[idx] as number]}</p>
            )}
          </div>
        )}

        {phase === "summary" && (
          <div className="space-y-3" aria-live="polite">
            <table className="w-full text-left">
              <thead className="text-muted">
                <tr>
                  <th className="py-1 pr-2 font-normal">Puzzle</th>
                  <th className="py-1 pr-2 font-normal">Quick</th>
                  <th className="py-1 font-normal">Considered</th>
                </tr>
              </thead>
              <tbody>
                {ITEMS.map((it, i) => (
                  <tr key={i} className="border-t border-line align-top">
                    <td className="py-1.5 pr-2">{i + 1}</td>
                    {[quick[i], final[i]].map((a, k) => (
                      <td key={k} className="py-1.5 pr-2" style={{ color: a === it.correct ? C.good : C.bad }}>
                        {a === null ? "none" : it.options[a]}
                        {a === it.lure ? " (the tempting answer)" : ""}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              Right both times: <strong>{counts.rightRight}</strong> · wrong then corrected: <strong>{counts.wrongRight}</strong> · right then changed to
              wrong: <strong>{counts.rightWrong}</strong> · wrong both times: <strong>{counts.wrongWrong}</strong>
            </p>
            <p className="text-muted">
              The default-interventionist picture expects correct answers to come mostly from the &ldquo;wrong then corrected&rdquo; route. In Bago and De Neys&rsquo;s
              experiments, many people who ended up correct were already correct on their quick answer.
            </p>
            <ul className="list-disc space-y-1 pl-5">
              {ITEMS.map((it, i) => (
                <li key={i}>{it.why}</li>
              ))}
            </ul>
            <button type="button" onClick={restart} className="text-accent underline underline-offset-2">
              Start again
            </button>
          </div>
        )}
      </div>
    </Frame>
  );
}

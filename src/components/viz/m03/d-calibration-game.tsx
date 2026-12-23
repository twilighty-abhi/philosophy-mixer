"use client";

import { useState } from "react";
import { C, Frame, rng } from "../shared";

// Two-choice general-knowledge items written for this game. The first option is the correct one;
// the display order is shuffled.
const ITEMS: { q: string; right: string; wrong: string }[] = [
  { q: "Which has more legs?", right: "A spider", wrong: "An ant" },
  { q: "Which planet is closer to the Sun?", right: "Venus", wrong: "Mars" },
  { q: "Which is larger in area?", right: "Australia", wrong: "Greenland" },
  { q: "Which university is older?", right: "Oxford", wrong: "Harvard" },
  { q: "Which boils at a lower temperature at sea level?", right: "Ethanol", wrong: "Water" },
  { q: "Which country has more people?", right: "Japan", wrong: "Canada" },
  { q: "Which city is further north?", right: "London", wrong: "Paris" },
  { q: "Which mountain is taller?", right: "Kilimanjaro", wrong: "Mont Blanc" },
  { q: "Which element has the chemical symbol K?", right: "Potassium", wrong: "Krypton" },
  { q: "Which is longer?", right: "A marathon", wrong: "40 kilometres" },
  { q: "Which ocean is larger?", right: "The Atlantic", wrong: "The Indian" },
  { q: "Which city is closer to the equator?", right: "Madrid", wrong: "Rome" },
  { q: "Which river is longer?", right: "The Danube", wrong: "The Rhine" },
  { q: "Which is the capital of Australia?", right: "Canberra", wrong: "Sydney" },
  { q: "Which planet has the hotter average surface?", right: "Venus", wrong: "Mercury" },
  { q: "Which city is further west?", right: "Reno, Nevada", wrong: "Los Angeles" },
  { q: "Which has more moons?", right: "Mars", wrong: "Earth" },
  { q: "Which is larger in area?", right: "Africa", wrong: "North America" },
  { q: "Which is denser?", right: "Liquid water", wrong: "Ice" },
  { q: "An adult human skeleton has...", right: "More than 200 bones", wrong: "Fewer than 200 bones" },
];
const LEVELS = [50, 60, 70, 80, 90, 100];

type Answer = { correct: boolean; conf: number };

function order(seed: number) {
  const rand = rng(seed);
  return ITEMS.map(() => rand() < 0.5);
}

const W = 640;
const H = 300;
const PAD = { l: 48, r: 16, t: 14, b: 40 };

export function CalibrationGame() {
  const [i, setI] = useState(0);
  const [choice, setChoice] = useState<0 | 1 | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [flip, setFlip] = useState(() => order(5));
  const [showKey, setShowKey] = useState(false);
  const done = answers.length >= ITEMS.length;

  const item = ITEMS[Math.min(i, ITEMS.length - 1)];
  const opts = flip[Math.min(i, ITEMS.length - 1)] ? [item.wrong, item.right] : [item.right, item.wrong];

  function rate(conf: number) {
    if (choice === null) return;
    const correct = opts[choice] === item.right;
    setAnswers((a) => [...a, { correct, conf }]);
    setChoice(null);
    setI(i + 1);
  }

  function restart() {
    setAnswers([]);
    setI(0);
    setChoice(null);
    setShowKey(false);
    setFlip(order(answers.length + 9));
  }

  const n = answers.length;
  const acc = n ? answers.filter((a) => a.correct).length / n : 0;
  const meanConf = n ? answers.reduce((s, a) => s + a.conf, 0) / n / 100 : 0;
  const brier = n ? answers.reduce((s, a) => s + (a.conf / 100 - (a.correct ? 1 : 0)) ** 2, 0) / n : 0;
  const levels = LEVELS.map((lv) => {
    const xs = answers.filter((a) => a.conf === lv);
    return { lv, n: xs.length, acc: xs.length ? xs.filter((a) => a.correct).length / xs.length : NaN };
  });
  const used = levels.filter((l) => l.n > 0);
  const x = (v: number) => PAD.l + ((v - 45) / 60) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / 100) * (H - PAD.t - PAD.b);
  const gap = Math.round((meanConf - acc) * 100);

  return (
    <Frame
      title="Try it: how calibrated are you?"
      caption="Twenty two-choice questions written for this page. For each, pick an answer, then say how sure you are: 50% means a pure guess, 100% means certain. With only 20 answers spread over six confidence levels, each point on your curve rests on a handful of answers, so treat it as a rough first look."
    >
      {!done && (
        <div className="text-sm">
          <p className="text-muted tabular-nums">
            Question {i + 1} of {ITEMS.length}
          </p>
          <p className="mt-1 text-base font-medium">{item.q}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {opts.map((o, k) => (
              <button
                key={o}
                type="button"
                aria-pressed={choice === k}
                onClick={() => setChoice(k as 0 | 1)}
                className={`rounded-lg border px-4 py-2 ${choice === k ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
              >
                {o}
              </button>
            ))}
          </div>
          <p className={`mt-3 ${choice === null ? "text-muted" : ""}`}>How sure are you that your answer is right?</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                disabled={choice === null}
                onClick={() => rate(lv)}
                className="w-14 rounded-lg border border-line py-1.5 tabular-nums disabled:opacity-40"
              >
                {lv}%
              </button>
            ))}
          </div>
        </div>
      )}

      {done && (
        <div className="text-sm">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full"
            role="img"
            aria-label={`Your calibration curve. ${used.map((l) => `At ${l.lv}% confidence: ${Math.round(l.acc * 100)}% correct from ${l.n} answers`).join(". ")}. Overall accuracy ${Math.round(acc * 100)}%, mean confidence ${Math.round(meanConf * 100)}%.`}
          >
            {[0, 25, 50, 75, 100].map((g) => (
              <g key={g}>
                <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
                <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                  {g}%
                </text>
              </g>
            ))}
            {LEVELS.map((lv) => (
              <text key={lv} x={x(lv)} y={H - 22} textAnchor="middle" fontSize="11" fill={C.soft}>
                {lv}%
              </text>
            ))}
            <text x={(W + PAD.l) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
              how sure you said you were
            </text>
            <line x1={x(50)} y1={y(50)} x2={x(100)} y2={y(100)} stroke={C.soft} strokeDasharray="5 5" />
            <text x={x(100) - 6} y={y(100) + 16} textAnchor="end" fontSize="11" fill={C.soft}>
              perfect calibration
            </text>
            <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={used.map((l) => `${x(l.lv)},${y(l.acc * 100)}`).join(" ")} />
            {used.map((l) => (
              <g key={l.lv}>
                <circle cx={x(l.lv)} cy={y(l.acc * 100)} r={4 + 2 * Math.sqrt(l.n)} fill={l.acc * 100 < l.lv - 5 ? C.bad : C.a} fillOpacity="0.75" />
                <text x={x(l.lv) + 10} y={y(l.acc * 100) - 8} fontSize="10" fill={C.soft}>
                  n={l.n}
                </text>
              </g>
            ))}
          </svg>
          <div className="mt-2 grid gap-1 sm:grid-cols-3">
            <p>
              Accuracy: <strong className="tabular-nums">{Math.round(acc * 100)}%</strong>
            </p>
            <p>
              Mean confidence: <strong className="tabular-nums">{Math.round(meanConf * 100)}%</strong>
            </p>
            <p>
              Brier score: <strong className="tabular-nums">{brier.toFixed(3)}</strong> <span className="text-muted">(0 is perfect; always saying 50% scores 0.250)</span>
            </p>
          </div>
          <p className="mt-2">
            {Math.abs(gap) <= 3
              ? "Overall, your confidence matched your accuracy closely."
              : gap > 0
                ? `Overall you were overconfident by about ${gap} points: your confidence ran ahead of your accuracy.`
                : `Overall you were underconfident by about ${-gap} points: you knew more than you thought.`}{" "}
            Red dots are confidence levels where your accuracy fell more than 5 points short.
          </p>
          <div className="mt-2 flex gap-4">
            <button type="button" className="text-accent underline underline-offset-2" onClick={() => setShowKey((s) => !s)}>
              {showKey ? "Hide" : "Show"} the answers
            </button>
            <button type="button" className="text-accent underline underline-offset-2" onClick={restart}>
              Start again
            </button>
          </div>
          {showKey && (
            <ol className="mt-2 list-decimal space-y-0.5 pl-5">
              {ITEMS.map((it, k) => (
                <li key={k}>
                  {it.q} <strong>{it.right}</strong>{" "}
                  <span className={answers[k]?.correct ? "text-muted" : ""}>
                    ({answers[k]?.correct ? "you were right" : "you were wrong"} at {answers[k]?.conf}%)
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </Frame>
  );
}

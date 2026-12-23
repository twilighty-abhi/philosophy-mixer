"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, pct, rng } from "../shared";

// Simulation, not real statements. Each fictional speaker either lies or tells the truth (50/50).
// Cues are drawn so that "looks away" has no link to lying at all, and "few details" and "tense"
// have only a weak link, in line with the reviews' conclusion that cues are faint. The cue strengths
// are invented for the game. Published comparison: Bond and DePaulo (2006), 54% overall,
// 61% of truths and 47% of lies judged correctly.
const N = 20;
const PUB = { overall: 0.54, truths: 0.61, lies: 0.47 };

const NAMES = ["Ana", "Ben", "Chloe", "Dev", "Ella", "Femi", "Grace", "Hugo", "Isla", "Jon", "Kemi", "Liam", "Maya", "Nils", "Omar", "Priya", "Quinn", "Rosa", "Sam", "Tara", "Uma", "Vik"];
const CLAIMS = [
  "I locked the office before I left.",
  "I returned the borrowed book last week.",
  "I was at the gym from six until seven.",
  "I did not see the message until this morning.",
  "I paid my share of the bill in cash.",
  "I sent the report before the deadline.",
  "I fed the neighbour's cat on Saturday.",
  "I have never met him before today.",
  "I took the early train, not the late one.",
  "I left the keys on the kitchen table.",
  "I watered the plants every day.",
  "I did not open the parcel.",
  "I phoned the client on Monday.",
  "I was home all evening.",
  "I checked the figures twice.",
  "I bought the tickets online.",
];

type Trial = { name: string; claim: string; lie: boolean; away: boolean; few: boolean; tense: boolean };

function makeTrials(seed: number): Trial[] {
  const r = rng(seed);
  const claims = [...CLAIMS].sort(() => r() - 0.5);
  const names = [...NAMES].sort(() => r() - 0.5);
  return Array.from({ length: N }, (_, i) => {
    const lie = r() < 0.5;
    return {
      name: names[i % names.length],
      claim: claims[i % claims.length],
      lie,
      away: r() < 0.45,
      few: r() < (lie ? 0.57 : 0.43),
      tense: r() < (lie ? 0.53 : 0.42),
    };
  });
}

function score(trials: Trial[], judgeLie: (t: Trial, i: number) => boolean) {
  let hit = 0, truths = 0, truthsRight = 0, lies = 0, liesRight = 0, saidTrue = 0;
  trials.forEach((t, i) => {
    const j = judgeLie(t, i);
    if (!j) saidTrue++;
    if (j === t.lie) hit++;
    if (t.lie) {
      lies++;
      if (j) liesRight++;
    } else {
      truths++;
      if (!j) truthsRight++;
    }
  });
  return {
    overall: hit / trials.length,
    truths: truths ? truthsRight / truths : 0,
    lies: lies ? liesRight / lies : 0,
    saidTrue: saidTrue / trials.length,
    hits: hit,
  };
}

const W = 640;
const H = 220;
const PAD = { l: 44, r: 12, t: 14, b: 34 };

export function LieJudgeGame() {
  const [seed, setSeed] = useState(7);
  const trials = useMemo(() => makeTrials(seed), [seed]);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const done = answers.length === N;
  const t = trials[Math.min(answers.length, N - 1)];

  const you = done ? score(trials, (_, i) => answers[i]) : null;
  const rules = done
    ? [
        { label: "Call every statement true", s: score(trials, () => false) },
        { label: "Lie whenever they look away", s: score(trials, (x) => x.away) },
        { label: "Lie whenever few details", s: score(trials, (x) => x.few) },
        { label: "Lie whenever few details and tense", s: score(trials, (x) => x.few && x.tense) },
      ]
    : [];
  // 95% range for pure guessing on N statements (normal approximation to the binomial).
  const sd = Math.sqrt(N * 0.25);
  const lo = Math.max(0, Math.round(N / 2 - 1.96 * sd));
  const hi = Math.min(N, Math.round(N / 2 + 1.96 * sd));

  const groups = you
    ? [
        { label: "All statements", you: you.overall, pub: PUB.overall },
        { label: "Truths judged correctly", you: you.truths, pub: PUB.truths },
        { label: "Lies judged correctly", you: you.lies, pub: PUB.lies },
      ]
    : [];
  const gw = (W - PAD.l - PAD.r) / 3;
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);

  function restart(newSeed: number) {
    setSeed(newSeed);
    setAnswers([]);
  }

  return (
    <Frame
      title="Try it: truth or lie?"
      caption="A simulation, not real people. The speakers and the link between their behaviour and lying are invented. Looking away has no link to lying here; few details and sounding tense have only a weak link, as the reviews find for real cues. The published figures are from Bond and DePaulo (2006)."
    >
      {!done && (
        <div>
          <p className="text-sm text-muted">
            Statement {answers.length + 1} of {N}. Each speaker is either lying or telling the truth, half and half on average. You get no feedback until the end, as in most studies.
          </p>
          <div className="mt-3 rounded-lg border border-line p-4">
            <p className="font-semibold">
              {t.name}: &ldquo;{t.claim}&rdquo;
            </p>
            <ul className="mt-2 list-disc pl-5 text-sm">
              <li>{t.away ? "Looks away while answering" : "Holds eye contact"}</li>
              <li>{t.few ? "Gives a short account with few details" : "Gives a full account with specific details"}</li>
              <li>{t.tense ? "Sounds tense" : "Sounds relaxed"}</li>
            </ul>
            <div className="mt-3 flex gap-2">
              <Pill onClick={() => setAnswers((a) => [...a, false])}>Truth</Pill>
              <Pill onClick={() => setAnswers((a) => [...a, true])}>Lie</Pill>
            </div>
          </div>
          <svg viewBox={`0 0 ${W} 30`} className="mt-3 w-full" role="img" aria-label={`Progress: ${answers.length} of ${N} statements judged.`}>
            {Array.from({ length: N }, (_, i) => (
              <circle key={i} cx={16 + i * ((W - 32) / (N - 1))} cy="15" r="8" fill={i < answers.length ? C.a : C.grid} />
            ))}
          </svg>
        </div>
      )}

      {done && you && (
        <div>
          <p className="text-sm">
            You judged <strong className="tabular-nums">{you.hits}</strong> of {N} correctly ({pct(you.overall)}). You called{" "}
            <strong className="tabular-nums">{pct(you.saidTrue)}</strong> of statements true
            {you.saidTrue > 0.5 ? ", which is a truth bias like the one found in the research." : you.saidTrue < 0.5 ? ", which is a lie bias: more suspicious than most people in studies." : ", exactly half."}
          </p>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mt-3 w-full"
            role="img"
            aria-label={`Your accuracy: ${pct(you.overall)} overall, ${pct(you.truths)} on truths, ${pct(you.lies)} on lies. Published averages: 54%, 61% and 47%.`}
          >
            {[0, 0.25, 0.5, 0.75, 1].map((g) => (
              <g key={g}>
                <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
                <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                  {pct(g)}
                </text>
              </g>
            ))}
            <line x1={PAD.l} x2={W - PAD.r} y1={y(0.5)} y2={y(0.5)} stroke="currentColor" strokeDasharray="5 4" opacity="0.6" />
            <text x={W - PAD.r} y={y(0.5) - 5} textAnchor="end" fontSize="11" fill={C.soft}>
              chance
            </text>
            {groups.map((g, gi) => {
              const cx = PAD.l + gw * gi + gw / 2;
              return (
                <g key={g.label}>
                  {[g.you, g.pub].map((v, k) => (
                    <g key={k}>
                      <rect x={cx - 52 + k * 54} y={y(v)} width="48" height={H - PAD.b - y(v)} rx="3" fill={k === 0 ? C.a : C.b} />
                      <text x={cx - 28 + k * 54} y={y(v) - 5} textAnchor="middle" fontSize="12" fill="currentColor">
                        {pct(v)}
                      </text>
                    </g>
                  ))}
                  <text x={cx} y={H - 12} textAnchor="middle" fontSize="12" fill={C.soft}>
                    {g.label}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="mt-1 flex flex-wrap gap-4 text-sm">
            <span className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
              You
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
              Average judge, Bond and DePaulo (2006)
            </span>
          </div>
          <p className="mt-3 text-sm text-muted">
            With only {N} statements, pure guessing lands between {lo} and {hi} correct about 95% of the time, so one round cannot show that you are better or worse than chance.
          </p>
          <table className="mt-3 w-full text-sm">
            <thead>
              <tr className="text-left text-muted">
                <th className="font-normal">Simple rule, on these same {N} statements</th>
                <th className="text-right font-normal">Correct</th>
              </tr>
            </thead>
            <tbody>
              {rules.map((r) => (
                <tr key={r.label}>
                  <td>{r.label}</td>
                  <td className="text-right tabular-nums">{pct(r.s.overall)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 flex gap-3 text-sm">
            <button type="button" className="text-accent underline underline-offset-2" onClick={() => restart(seed + 1)}>
              New set of speakers
            </button>
            <button type="button" className="text-accent underline underline-offset-2" onClick={() => setAnswers([])}>
              Try this set again
            </button>
          </div>
        </div>
      )}
    </Frame>
  );
}

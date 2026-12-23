"use client";

import { useState } from "react";
import { C, Frame, Slider, pct } from "../shared";

// A calibration exercise on facts from this module. Each statement is true or false according to
// the module 12 research briefs and verification report. The learner answers and gives a confidence
// from 50% (a guess) to 100% (certain). The chart compares stated confidence with actual accuracy.

const ITEMS: { s: string; t: boolean; why: string }[] = [
  { s: "In Bond and DePaulo's (2006) meta-analysis, people sorted lies from truths correctly about 54% of the time.", t: true, why: "True: 54% across 206 documents and 24,483 judges, only a little above chance." },
  { s: "In the 2016 multilab replication led by Hagger, the ego-depletion effect came out at about d = 0.6.", t: false, why: "False: d = 0.04 across 23 labs and 2,141 people, close to zero." },
  { s: "Webb and Sheeran (2006) found that changing intentions by d = 0.66 changed behaviour by a smaller d = 0.36.", t: true, why: "True: intentions moved behaviour, but by much less than they moved themselves." },
  { s: "In Lally and colleagues' (2010) study, habits took about 21 days to form.", t: false, why: "False: about 66 days, roughly two months (secondary sources differ on whether that is a mean or a median), with a range from 18 to 254 days. The 21-day figure appears to trace to a 1960 self-help book, not an experiment." },
  { s: "Todorov and colleagues (2005) found that quick face judgments of competence picked the winner in about 69% of 2004 US Senate races.", t: true, why: "True: 68.8%." },
  { s: "A meta-analysis of 94 tests found that if-then plans (implementation intentions) had no measurable effect on reaching goals.", t: false, why: "False: Gollwitzer and Sheeran (2006) found a medium-to-large effect, d = .65." },
  { s: "Vazire (2010) found that friends judged intellect-related traits better than people judged themselves.", t: true, why: "True. The self was best on neuroticism-related traits; self and friends were about equal on extraversion." },
  { s: "Mehrabian's studies showed that 93% of the meaning of any message comes from tone and body language.", t: false, why: "False: the 7-38-55 split came from small studies of single words conveying feelings, and Mehrabian said it applies only to feelings and attitudes." },
  { s: "Mertens and colleagues' (2022) nudge meta-analysis pooled more than 200 studies.", t: true, why: "True: more than 200 studies and over 450 effect sizes. A reanalysis by Maier and colleagues argued that, after adjusting for publication bias, no evidence remained." },
  { s: "Harkin and colleagues (2016) found that prompting progress monitoring improved goal attainment, across 138 studies.", t: true, why: "True: a small-to-medium effect on goal attainment (d+ = 0.40), larger when progress was physically recorded or made public." },
  { s: "Students in Forer's 1949 demonstration rated a generic personality sketch as a poor description of themselves.", t: false, why: "False: each received the same vague sketch and rated it a very good fit. Secondary reports put the average around 4.3 out of 5, and they differ slightly." },
  { s: "Pronin, Lin and Ross (2002) found that people rated themselves as more susceptible to biases than the average person.", t: false, why: "False: the reverse. People rated themselves as less biased than average. That is the bias blind spot." },
];

const BANDS = [
  { lo: 0.5, hi: 0.6, label: "50-59%" },
  { lo: 0.6, hi: 0.7, label: "60-69%" },
  { lo: 0.7, hi: 0.8, label: "70-79%" },
  { lo: 0.8, hi: 0.9, label: "80-89%" },
  { lo: 0.9, hi: 1.01, label: "90-100%" },
];

const W = 420;
const H = 300;
const PAD = { l: 48, r: 14, t: 14, b: 44 };

type Ans = { pick: boolean; conf: number } | null;

export function CalibrationQuiz() {
  const [answers, setAnswers] = useState<Ans[]>(ITEMS.map(() => null));
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<boolean | null>(null);
  const [conf, setConf] = useState(0.7);

  const done = answers.filter((a) => a !== null).length;
  const finished = done === ITEMS.length;

  function submit() {
    if (pick === null) return;
    setAnswers((a) => a.map((v, j) => (j === i ? { pick, conf } : v)));
    setPick(null);
    setConf(0.7);
    setI((k) => Math.min(k + 1, ITEMS.length - 1));
  }

  const scored = answers
    .map((a, j) => (a ? { conf: a.conf, right: a.pick === ITEMS[j].t, pTrue: a.pick ? a.conf : 1 - a.conf, o: ITEMS[j].t ? 1 : 0 } : null))
    .filter((v): v is NonNullable<typeof v> => v !== null);
  const brier = scored.length ? scored.reduce((s, v) => s + (v.pTrue - v.o) ** 2, 0) / scored.length : null;
  const meanConf = scored.length ? scored.reduce((s, v) => s + v.conf, 0) / scored.length : 0;
  const acc = scored.length ? scored.filter((v) => v.right).length / scored.length : 0;
  const bands = BANDS.map((b) => {
    const inBand = scored.filter((v) => v.conf >= b.lo && v.conf < b.hi);
    return { ...b, n: inBand.length, acc: inBand.length ? inBand.filter((v) => v.right).length / inBand.length : null };
  });

  const x = (c: number) => PAD.l + ((c - 0.5) / 0.5) * (W - PAD.l - PAD.r);
  const y = (a: number) => PAD.t + (1 - a) * (H - PAD.t - PAD.b);
  const mid = (b: { lo: number; hi: number }) => Math.min((b.lo + b.hi) / 2, 0.95);

  return (
    <Frame
      title="Test it: how well calibrated are you on this module?"
      caption="Twelve statements from weeks 1 to 3 of this module, half true and half false. With only twelve answers, each band holds very few points, so read the chart as a rough sign, not a verdict."
    >
      {!finished ? (
        <div className="text-sm">
          <p className="text-muted">
            Statement {i + 1} of {ITEMS.length}
          </p>
          <p className="mt-2 font-medium">{ITEMS[i].s}</p>
          <div className="mt-3 flex gap-2" role="group" aria-label="Is the statement true or false?">
            {[true, false].map((v) => (
              <button
                key={String(v)}
                type="button"
                aria-pressed={pick === v}
                onClick={() => setPick(v)}
                className={`rounded-full border px-4 py-1 ${pick === v ? "border-foreground bg-foreground text-background" : "border-line"}`}
              >
                {v ? "True" : "False"}
              </button>
            ))}
          </div>
          <div className="mt-3">
            <Slider label="How sure are you?" value={conf} min={0.5} max={1} step={0.05} onChange={setConf} format={(v) => pct(v)} />
          </div>
          <p className="mt-1 text-xs text-muted">50% means a pure guess; 100% means you would bet anything on it.</p>
          <button type="button" onClick={submit} disabled={pick === null} className="mt-3 rounded-md border border-line px-3 py-1 disabled:opacity-50">
            Lock in answer
          </button>
          <p className="mt-3 text-muted">{done} answered so far.</p>
        </div>
      ) : (
        <div className="text-sm">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full max-w-lg"
            role="img"
            aria-label={`Calibration chart. Average confidence ${pct(meanConf)}, actual accuracy ${pct(acc)}. ${bands
              .filter((b) => b.n)
              .map((b) => `${b.label}: ${b.n} answers, ${pct(b.acc ?? 0)} right`)
              .join("; ")}.`}
          >
            {[0, 0.25, 0.5, 0.75, 1].map((g) => (
              <g key={g}>
                <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
                <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                  {pct(g)}
                </text>
              </g>
            ))}
            {[0.5, 0.6, 0.7, 0.8, 0.9, 1].map((c) => (
              <text key={c} x={x(c)} y={H - 26} textAnchor="middle" fontSize="11" fill={C.soft}>
                {pct(c)}
              </text>
            ))}
            <text x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle" fontSize="11" fill={C.soft}>
              your confidence
            </text>
            <text x={12} y={y(0.5)} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 12 ${y(0.5)})`}>
              share right
            </text>
            <line x1={x(0.5)} y1={y(0.5)} x2={x(1)} y2={y(1)} stroke={C.soft} strokeDasharray="5 4" />
            <text x={x(0.93)} y={y(0.99) + 16} textAnchor="end" fontSize="11" fill={C.soft}>
              perfect calibration
            </text>
            {bands
              .filter((b) => b.n && b.acc !== null)
              .map((b) => (
                <g key={b.label}>
                  <circle cx={x(mid(b))} cy={y(b.acc ?? 0)} r={4 + b.n * 1.5} fill={(b.acc ?? 0) < mid(b) - 0.05 ? C.bad : C.a} fillOpacity={0.6} />
                  <text x={x(mid(b))} y={y(b.acc ?? 0) - 10 - b.n * 1.5} textAnchor="middle" fontSize="10" fill="currentColor">
                    n={b.n}
                  </text>
                </g>
              ))}
          </svg>
          <p className="mt-2">
            Average confidence <strong>{pct(meanConf)}</strong>, actually right <strong>{pct(acc)}</strong>.{" "}
            {meanConf - acc > 0.08 ? "You were overconfident overall." : acc - meanConf > 0.08 ? "You were underconfident overall." : "Your overall confidence roughly matched your accuracy."}
          </p>
          {brier !== null && (
            <p className="mt-1">
              Brier score: <strong className="tabular-nums">{brier.toFixed(3)}</strong>
              <span className="text-muted"> (0 is perfect; always answering 50% scores 0.250; lower is better)</span>
            </p>
          )}
          <p className="mt-2 text-muted">Red bubbles sit well below the diagonal: in that band you were right less often than you felt.</p>
          <ol className="mt-3 space-y-2">
            {ITEMS.map((it, j) => {
              const a = answers[j];
              const right = a !== null && a.pick === it.t;
              return (
                <li key={j} className="rounded-lg border border-line p-2">
                  <span style={{ color: right ? C.good : C.bad, fontWeight: 600 }}>{right ? "Right" : "Wrong"}</span>
                  <span className="text-muted"> at {a ? pct(a.conf) : "-"}: </span>
                  {it.why}
                </li>
              );
            })}
          </ol>
          <button
            type="button"
            className="mt-3 text-accent underline underline-offset-2"
            onClick={() => {
              setAnswers(ITEMS.map(() => null));
              setI(0);
            }}
          >
            Start again
          </button>
        </div>
      )}
    </Frame>
  );
}

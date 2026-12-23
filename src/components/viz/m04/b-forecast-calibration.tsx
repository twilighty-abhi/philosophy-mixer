"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

// Statements drawn from this module's lessons (weeks 4 to 6). Each is true or false.
const ITEMS: { s: string; t: boolean; why: string }[] = [
  { s: "Ernst and Banks's 2002 study of vision and touch had four observers.", t: true, why: "Four observers aged 22 to 33." },
  { s: "Tetlock's study of expert political judgment involved more than 1,000 experts.", t: false, why: "It involved 284 experts." },
  { s: "Tetlock's expert study gathered about 29,000 predictions.", t: true, why: "About 29,000 predictions from 284 experts." },
  { s: "In the 2007 session, 87% of gynaecologists found the best mammography answer before any training.", t: false, why: "21% before training; 87% after." },
  { s: "In the mammography example, about 9 of the 98 women who test positive have cancer.", t: true, why: "9 true positives and 89 false alarms." },
  { s: "In sequences of four fair coin flips, the expected share of heads after a head is exactly 50%.", t: false, why: "It is 17/42, about 40.5%." },
  { s: "Trials run by two government nudge units averaged an effect of 1.4 percentage points.", t: true, why: "Against 8.7 points in academic papers." },
  { s: "The corrected Mertens meta-analysis gave an overall nudge effect of d = 0.62.", t: false, why: "Overall d = 0.43; 0.62 is the figure for defaults alone." },
  { s: "Maier and colleagues' publication-bias-adjusted estimate of the average nudge effect was 0.04.", t: true, why: "0.04, with a 95% interval of 0.00 to 0.14." },
  { s: "In Grove and colleagues' meta-analysis, clinicians beat formulas substantially in about half of the studies.", t: false, why: "Only 6% to 16%; formulas were substantially better in 33% to 47%." },
  { s: "Always forecasting 50% gives a Brier score of 0.25.", t: true, why: "(0.5 - 1)² and (0.5 - 0)² both equal 0.25." },
  { s: "Corrected for the streak-selection bias, the 1985 shooting data show a hot hand of about +30 percentage points.", t: false, why: "About +13 points, up from about +3." },
  { s: "Johnson and Goldstein's online organ-donation experiment had 161 respondents.", t: true, why: "161 respondents: 42% opt-in, 82% opt-out, 79% no default." },
  { s: "Lichtenstein and colleagues found that people underestimate rare causes of death.", t: false, why: "Rare causes were overestimated; common ones underestimated." },
  { s: "Automatic enrolment raised pension participation from 37.4% to 85.9% in Madrian and Shea's company.", t: true, why: "37.4% before, 85.9% after." },
  { s: "Superforecasters regressed to the mean in the year after they were identified.", t: false, why: "They kept high accuracy for two years running." },
  { s: "Gilovich, Vallone and Tversky's controlled shooting experiment used 26 Cornell players.", t: true, why: "14 men and 12 women." },
  { s: "DellaVigna and Linos analysed 126 randomised trials.", t: true, why: "Covering 23 million people." },
  { s: "Gigerenzer and Hoffrage's 1995 frequency-format study had 60 participants.", t: true, why: "60 students, 15 problems each." },
  { s: "Finucane and colleagues' second affect-heuristic study had 213 participants.", t: true, why: "213 University of Oregon undergraduates." },
];

const STEPS = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1];
const W = 300;
const H = 300;
const PAD = 36;

/** Brier score explorer: the penalty for one forecast, if the event happens or not. */
export function BrierExplorer({ title = "Try it: how the Brier score punishes a forecast" }: { title?: string }) {
  const [p, setP] = useState(0.8);
  const hit = (p - 1) ** 2;
  const miss = p ** 2;
  const CW = 640;
  const CH = 200;
  const x = (v: number) => 40 + v * (CW - 60);
  const y = (v: number) => 12 + (1 - v) * (CH - 44);
  const curve = (f: (q: number) => number) =>
    Array.from({ length: 51 }, (_, i) => i / 50)
      .map((q) => `${x(q)},${y(f(q))}`)
      .join(" ");
  return (
    <Frame
      title={title}
      caption="Arithmetic, not data. The score for one forecast is the squared gap between the probability you gave and what happened (1 if it happened, 0 if not). Lower is better. Confident misses cost far more than cautious ones."
    >
      <Slider label="Your probability that it happens" value={p} min={0} max={1} step={0.05} onChange={setP} format={(v) => `${Math.round(v * 100)}%`} />
      <svg
        viewBox={`0 0 ${CW} ${CH}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`For a forecast of ${Math.round(p * 100)}%, the Brier score is ${hit.toFixed(2)} if the event happens and ${miss.toFixed(2)} if it does not.`}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={x(0)} x2={x(1)} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={34} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g.toFixed(2)}
            </text>
            <text x={x(g)} y={CH - 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {Math.round(g * 100)}%
            </text>
          </g>
        ))}
        <text x={x(0.5)} y={CH - 2} textAnchor="middle" fontSize="11" fill={C.soft}>
          probability you gave
        </text>
        <polyline fill="none" stroke={C.good} strokeWidth="2.5" points={curve((q) => (q - 1) ** 2)} />
        <polyline fill="none" stroke={C.bad} strokeWidth="2.5" points={curve((q) => q ** 2)} />
        <line x1={x(p)} x2={x(p)} y1={y(1)} y2={y(0)} stroke={C.soft} strokeDasharray="4 4" />
        <circle cx={x(p)} cy={y(hit)} r="5" fill={C.good} />
        <circle cx={x(p)} cy={y(miss)} r="5" fill={C.bad} />
      </svg>
      <p className="mt-2 text-sm">
        If it happens: <strong className="tabular-nums" style={{ color: C.good }}>{hit.toFixed(2)}</strong>. If it does not:{" "}
        <strong className="tabular-nums" style={{ color: C.bad }}>{miss.toFixed(2)}</strong>. Saying 50% always scores 0.25.
      </p>
    </Frame>
  );
}

/** Calibration game: probabilities for true/false statements, then a calibration curve and Brier score. */
export function CalibrationGame({ title = "Try it: how well calibrated are you?" }: { title?: string }) {
  const [answers, setAnswers] = useState<(number | null)[]>(ITEMS.map(() => null));
  const [i, setI] = useState(0);
  const done = answers.filter((a) => a !== null).length;
  const current = answers[i];
  const item = ITEMS[i];

  const scored = ITEMS.map((it, k) => ({ p: answers[k], t: it.t ? 1 : 0 })).filter((r): r is { p: number; t: number } => r.p !== null);
  const brier = scored.length ? scored.reduce((a, r) => a + (r.p - r.t) ** 2, 0) / scored.length : null;

  // Calibration: group answers by the probability given (pooling p and 1-p is not done, so both sides show).
  const bins = STEPS.map((s) => {
    const inBin = scored.filter((r) => Math.abs(r.p - s) < 1e-9);
    return { s, n: inBin.length, freq: inBin.length ? inBin.reduce((a, r) => a + r.t, 0) / inBin.length : 0 };
  }).filter((b) => b.n > 0);

  const x = (v: number) => PAD + v * (W - PAD - 10);
  const y = (v: number) => 10 + (1 - v) * (H - PAD - 10);

  return (
    <Frame
      title={title}
      caption="Your own answers, not study data. The statements come from this module's lessons. For each, give the probability that it is true. A well-calibrated forecaster's dots sit on the diagonal: of the statements they call 70% likely, about 70% are true."
    >
      <div className="text-sm text-muted tabular-nums">
        Statement {i + 1} of {ITEMS.length} · {done} answered
      </div>
      <p className="mt-2 rounded-lg border border-line p-3">{item.s}</p>
      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Probability that the statement is true">
        {STEPS.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={current === s}
            onClick={() => setAnswers((a) => a.map((v, k) => (k === i ? s : v)))}
            className={`rounded-full border px-2.5 py-1 text-sm tabular-nums ${current === s ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {Math.round(s * 100)}%
          </button>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-xs text-muted">
        <span>sure it is false</span>
        <span>sure it is true</span>
      </div>
      {current !== null && (
        <p className="mt-2 text-sm">
          It is <strong>{item.t ? "true" : "false"}</strong>. {item.why} Your score on this one:{" "}
          <strong className="tabular-nums">{(current - (item.t ? 1 : 0)) ** 2 === 0 ? "0" : ((current - (item.t ? 1 : 0)) ** 2).toFixed(2)}</strong>.
        </p>
      )}
      <div className="mt-2 flex gap-3 text-sm">
        <button type="button" disabled={i === 0} onClick={() => setI((k) => k - 1)} className="text-accent underline underline-offset-2 disabled:opacity-40">
          Previous
        </button>
        <button type="button" disabled={i === ITEMS.length - 1} onClick={() => setI((k) => k + 1)} className="text-accent underline underline-offset-2 disabled:opacity-40">
          Next
        </button>
        <button
          type="button"
          onClick={() => {
            setAnswers(ITEMS.map(() => null));
            setI(0);
          }}
          className="text-accent underline underline-offset-2"
        >
          Start again
        </button>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,300px)_1fr]">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          role="img"
          aria-label={`Calibration chart for ${scored.length} answers. ${bins.map((b) => `Said ${Math.round(b.s * 100)}%: ${b.n} statements, ${Math.round(b.freq * 100)}% true`).join(". ")}.`}
        >
          {[0, 0.5, 1].map((g) => (
            <g key={g}>
              <line x1={x(0)} x2={x(1)} y1={y(g)} y2={y(g)} stroke={C.grid} />
              <line x1={x(g)} x2={x(g)} y1={y(0)} y2={y(1)} stroke={C.grid} />
              <text x={x(0) - 5} y={y(g) + 4} textAnchor="end" fontSize="10" fill={C.soft}>
                {Math.round(g * 100)}%
              </text>
              <text x={x(g)} y={y(0) + 14} textAnchor="middle" fontSize="10" fill={C.soft}>
                {Math.round(g * 100)}%
              </text>
            </g>
          ))}
          <line x1={x(0)} y1={y(0)} x2={x(1)} y2={y(1)} stroke={C.soft} strokeDasharray="4 4" />
          <text x={x(0.5)} y={H - 4} textAnchor="middle" fontSize="10" fill={C.soft}>
            probability you gave
          </text>
          <text x={10} y={y(0.5)} textAnchor="middle" fontSize="10" fill={C.soft} transform={`rotate(-90 10 ${y(0.5)})`}>
            share actually true
          </text>
          {bins.length > 1 && <polyline fill="none" stroke={C.a} strokeWidth="2" points={bins.map((b) => `${x(b.s)},${y(b.freq)}`).join(" ")} />}
          {bins.map((b) => (
            <circle key={b.s} cx={x(b.s)} cy={y(b.freq)} r={3 + Math.sqrt(b.n) * 2} fill={C.a} opacity="0.8" />
          ))}
        </svg>
        <div className="text-sm">
          <p>
            Your Brier score so far: <strong className="tabular-nums">{brier === null ? "-" : brier.toFixed(3)}</strong>{" "}
            {scored.length > 0 && <span className="text-muted">({scored.length} answers)</span>}
          </p>
          <ul className="mt-2 space-y-1 text-muted">
            <li>Always saying 50%: 0.250</li>
            <li>Always 100% sure and always right: 0.000</li>
            <li>Always 100% sure and always wrong: 1.000</li>
          </ul>
          {brier !== null && scored.length >= 8 && (
            <p className="mt-2">
              {brier < 0.25
                ? "You are beating the always-50% forecaster. Look at the chart: dots below the diagonal on the right mean you were overconfident about statements being true."
                : "You are doing no better than saying 50% every time. Confident misses are costly: when unsure, move towards 50%."}
            </p>
          )}
        </div>
      </div>
    </Frame>
  );
}

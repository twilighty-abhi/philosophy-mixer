"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, gauss, pct, rng } from "../shared";
import { EXTRA_N, START_N, attempts, makeStudy, type Flex } from "./a-phacking-math";

const STUDIES = 1000;

const OPTIONS: { key: keyof Flex; label: string; detail: string }[] = [
  { key: "twoOutcomes", label: "Measure two outcomes", detail: "Test outcome 1, outcome 2, or their average, and report whichever works." },
  { key: "addPeople", label: "Peek, then add people", detail: `Test at ${START_N} per group; if it is not significant, add ${EXTRA_N} more per group and test again.` },
  { key: "dropOutliers", label: "Decide about outliers later", detail: "Try the test with and without scores more than 2 standard deviations from the mean." },
  { key: "subgroups", label: "Look at subgroups", detail: "Also test women only and men only." },
];

const fmtP = (p: number) => (p < 0.001 ? "< .001" : p.toFixed(3).replace(/^0/, ""));

// Simulation, not data. In every study the two groups come from the same population: there is never a real effect.
export function PHackingSimulator() {
  const [flex, setFlex] = useState<Flex>({ twoOutcomes: false, addPeople: false, dropOutliers: false, subgroups: false });
  const [seed, setSeed] = useState(1);
  const [watch, setWatch] = useState(-1);

  const studies = useMemo(() => {
    const rand = rng(1000 + seed);
    return Array.from({ length: STUDIES }, () => makeStudy(rand, gauss));
  }, [seed]);

  const result = useMemo(() => {
    let honest = 0;
    let hacked = 0;
    let tried = 1;
    for (const s of studies) {
      const a = attempts(s, flex);
      tried = a.length;
      if (a[0].p < 0.05) honest++;
      if (a.some((x) => x.p < 0.05)) hacked++;
    }
    return { honest: honest / STUDIES, hacked: hacked / STUDIES, tried };
  }, [studies, flex]);

  const watched = watch >= 0 ? attempts(studies[watch], flex) : [];
  const firstHit = watched.findIndex((a) => a.p < 0.05);
  const shownAttempts = firstHit >= 0 ? watched.slice(0, firstHit + 1) : watched;

  const W = 640;
  const H = 130;
  const PAD = { l: 170, r: 60, t: 10, b: 28 };
  const x = (v: number) => PAD.l + v * (W - PAD.l - PAD.r);
  const bars = [
    { label: "Honest analyst (one planned test)", v: result.honest, c: C.a },
    { label: `Flexible analyst (${result.tried} ${result.tried === 1 ? "analysis" : "analyses"} to choose from)`, v: result.hacked, c: C.bad },
  ];
  const rowH = (H - PAD.t - PAD.b) / bars.length;

  return (
    <Frame
      title="Try it: how flexible analysis manufactures false positives"
      caption={`A simulation, not real data: ${STUDIES.toLocaleString("en-GB")} studies in which there is no real effect, so every significant result is a false positive. The exact rates depend on the choices modelled here; the pattern, that each harmless-looking freedom adds to the total, is the point Simmons and colleagues made.`}
    >
      <fieldset className="grid gap-2 sm:grid-cols-2">
        <legend className="mb-2 text-sm text-muted">Give the analyst some freedom:</legend>
        {OPTIONS.map((o) => (
          <label key={o.key} className="flex cursor-pointer items-start gap-2 rounded-lg border border-line p-2 text-sm">
            <input
              type="checkbox"
              className="mt-1 accent-[#2f7ed8]"
              checked={flex[o.key]}
              onChange={(e) => {
                setFlex((f) => ({ ...f, [o.key]: e.target.checked }));
              }}
            />
            <span>
              <span className="font-semibold">{o.label}</span>
              <span className="block text-muted">{o.detail}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`False-positive rate across ${STUDIES} studies with no real effect: honest analyst ${pct(result.honest, 1)}, flexible analyst ${pct(result.hacked, 1)} with ${result.tried} analyses to choose from.`}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <text x={x(g)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {pct(g)}
            </text>
          </g>
        ))}
        {bars.map((b, i) => {
          const cy = PAD.t + rowH * i + rowH / 2;
          return (
            <g key={i}>
              <text x={PAD.l - 8} y={cy + 4} textAnchor="end" fontSize="11" fill="currentColor">
                {i === 0 ? "Honest analyst" : "Flexible analyst"}
              </text>
              <rect x={x(0)} y={cy - rowH * 0.3} width={Math.max(1, x(b.v) - x(0))} height={rowH * 0.6} fill={b.c} rx="3" style={{ transition: "width 400ms" }} />
              <text x={x(b.v) + 6} y={cy + 4} fontSize="12" fontWeight={700} fill="currentColor">
                {pct(b.v, 1)}
              </text>
            </g>
          );
        })}
        <line x1={x(0.05)} x2={x(0.05)} y1={PAD.t - 4} y2={H - PAD.b} stroke={C.good} strokeWidth="2" strokeDasharray="4 3" />
      </svg>
      <p className="mt-1 text-sm">
        Share of studies reporting a &quot;significant&quot; effect that does not exist. The green dashed line is the 5% the test promises.
        {result.tried > 1 && ` The flexible analyst has ${result.tried} analyses to choose from in each study.`}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        <Pill onClick={() => setWatch((w) => (w + 1) % STUDIES)}>Watch the analyst work on one study</Pill>
        <Pill
          onClick={() => {
            setSeed((s) => s + 1);
            setWatch(-1);
          }}
        >
          New batch of studies
        </Pill>
      </div>
      {watch >= 0 && (
        <div className="mt-3 rounded-lg border border-line p-3 text-sm" aria-live="polite">
          <p className="font-semibold">Study {watch + 1}: there is no real effect</p>
          <ol className="mt-2 space-y-0.5 font-mono text-xs">
            {shownAttempts.map((a, i) => (
              <li key={i} style={{ color: a.p < 0.05 ? C.bad : undefined }}>
                {i + 1}. {a.label}: p = {fmtP(a.p)}
                {a.p < 0.05 && "  ← significant! Write it up."}
              </li>
            ))}
          </ol>
          <p className="mt-2 text-muted">
            {firstHit === 0
              ? "The first planned test was a false positive by chance: that happens about 5% of the time even for an honest analyst."
              : firstHit > 0
                ? `The planned test was not significant, but analysis ${firstHit + 1} was. Reported alone, it looks like a discovery.`
                : "Nothing came out significant. This study goes in the file drawer. Press the button again for the next one."}
          </p>
        </div>
      )}
    </Frame>
  );
}

"use client";

import { useMemo, useState } from "react";
import { C, gauss, rng, Slider } from "@/components/viz/shared";
import { Btn, Caveat, Card, Intro, PastAttempts, pc, SaveNote, Stat, Typical, useLabResults } from "./kit";
import { tCrit, welch } from "./stats";

const ROWS = 40;
const SIMS = 1000;

const OUTCOMES = [
  { id: "mood", label: "mood rating", mean: 6, sd: 1.5, digits: 1 },
  { id: "memory", label: "memory test score", mean: 20, sd: 4, digits: 0 },
  { id: "rt", label: "reaction time (ms)", mean: 450, sd: 60, digits: 0 },
  { id: "sleep", label: "hours of sleep", mean: 7, sd: 1, digits: 1 },
  { id: "creativity", label: "creativity score", mean: 50, sd: 10, digits: 0 },
  { id: "stress", label: "stress score", mean: 5, sd: 2, digits: 1 },
  { id: "satisfaction", label: "life satisfaction", mean: 5, sd: 1.2, digits: 1 },
  { id: "steps", label: "daily steps", mean: 7000, sd: 2000, digits: 0 },
];
const PREDICTORS = [
  { id: "song", label: "Heard the happy song (random assignment)", phrase: "heard the happy song" },
  { id: "coffee", label: "Drinks coffee daily", phrase: "drink coffee daily" },
  { id: "pet", label: "Owns a pet", phrase: "own a pet" },
  { id: "morning", label: "Calls themselves a morning person", phrase: "call themselves morning people" },
  { id: "siblings", label: "Has siblings", phrase: "have siblings" },
  { id: "birth", label: "Born January to June", phrase: "were born January to June" },
];
const SUBGROUPS = [
  { id: "all", label: "Everyone" },
  { id: "women", label: "Women only" },
  { id: "men", label: "Men only" },
  { id: "young", label: "Under 30 only" },
  { id: "old", label: "30 and over only" },
] as const;

type Dataset = { y: number[][]; x: number[][]; female: number[]; young: number[] };
type Spec = { outcome: number; predictor: number; subgroup: (typeof SUBGROUPS)[number]["id"]; trim: boolean; peek: boolean };
type Tried = Spec & { p: number; diff: number; na: number; nb: number };
type FishData = { v: 1; kind: "fish"; tries: number; found: boolean } | { v: 1; kind: "sim"; analyses: number; fpr: number };

function makeData(rand: () => number): Dataset {
  return {
    y: OUTCOMES.map((o) => Array.from({ length: ROWS }, () => o.mean + o.sd * gauss(rand))),
    x: PREDICTORS.map(() => Array.from({ length: ROWS }, () => (rand() < 0.5 ? 1 : 0))),
    female: Array.from({ length: ROWS }, () => (rand() < 0.5 ? 1 : 0)),
    young: Array.from({ length: ROWS }, () => (rand() < 0.5 ? 1 : 0)),
  };
}

function analyse(d: Dataset, s: Spec) {
  let rows = Array.from({ length: s.peek ? ROWS / 2 : ROWS }, (_, i) => i);
  if (s.subgroup === "women") rows = rows.filter((i) => d.female[i] === 1);
  if (s.subgroup === "men") rows = rows.filter((i) => d.female[i] === 0);
  if (s.subgroup === "young") rows = rows.filter((i) => d.young[i] === 1);
  if (s.subgroup === "old") rows = rows.filter((i) => d.young[i] === 0);
  const y = d.y[s.outcome];
  if (s.trim && rows.length > 2) {
    const vals = rows.map((i) => y[i]);
    const m = vals.reduce((a, b) => a + b, 0) / vals.length;
    const sdv = Math.sqrt(vals.reduce((a, b) => a + (b - m) ** 2, 0) / (vals.length - 1));
    rows = rows.filter((i) => Math.abs(y[i] - m) <= 2 * sdv);
  }
  const x = d.x[s.predictor];
  return welch(
    rows.filter((i) => x[i] === 1).map((i) => y[i]),
    rows.filter((i) => x[i] === 0).map((i) => y[i]),
  );
}

const key = (s: Spec) => `${s.outcome}|${s.predictor}|${s.subgroup}|${s.trim}|${s.peek}`;
const fmtP = (p: number) => (!Number.isFinite(p) ? "–" : p < 0.001 ? "< .001" : p.toFixed(3).replace(/^0/, ""));

function describe(s: Spec) {
  const parts = [`${OUTCOMES[s.outcome].label} by "${PREDICTORS[s.predictor].label.toLowerCase()}"`];
  if (s.subgroup !== "all") parts.push(SUBGROUPS.find((g) => g.id === s.subgroup)!.label.toLowerCase());
  if (s.trim) parts.push("outliers dropped");
  if (s.peek) parts.push("first 20 only");
  return parts.join(", ");
}

export function FishLab() {
  const { results, status, saveState, save } = useLabResults<FishData>("fish-for-significance");
  const [seed, setSeed] = useState<number | null>(null);
  const data = useMemo(() => (seed === null ? null : makeData(rng(seed))), [seed]);
  const [spec, setSpec] = useState<Spec>({ outcome: 0, predictor: 0, subgroup: "all", trim: false, peek: false });
  const [tried, setTried] = useState<Tried[]>([]);
  const [sim, setSim] = useState<{ curve: number[]; fpr: number; analyses: number } | null>(null);

  const firstSig = tried.findIndex((t) => t.p < 0.05);
  const found = firstSig >= 0 ? tried[firstSig] : null;

  function newDataset() {
    setSeed(Math.floor(Math.random() * 2 ** 31));
    setTried([]);
    setSim(null);
  }

  function runTest() {
    if (!data) return;
    const r = analyse(data, spec);
    const next = [...tried, { ...spec, p: r.p, diff: r.diff, na: r.na, nb: r.nb }];
    setTried(next);
    if (r.p < 0.05 && firstSig < 0) void save({ v: 1, kind: "fish", tries: next.length, found: true });
  }

  function simulate() {
    const unique: Spec[] = [];
    const seen = new Set<string>();
    for (const t of tried) {
      if (!seen.has(key(t))) {
        seen.add(key(t));
        unique.push(t);
      }
    }
    const specs = unique.slice(0, 80);
    const rand = rng(Math.floor(Math.random() * 2 ** 31));
    const firstHit: number[] = [];
    for (let s = 0; s < SIMS; s++) {
      const d = makeData(rand);
      let hit = Infinity;
      for (let k = 0; k < specs.length; k++) {
        if (analyse(d, specs[k]).p < 0.05) {
          hit = k;
          break;
        }
      }
      firstHit.push(hit);
    }
    const curve = specs.map((_, k) => firstHit.filter((h) => h <= k).length / SIMS);
    const fpr = curve[curve.length - 1] ?? 0;
    setSim({ curve, fpr, analyses: specs.length });
    void save({ v: 1, kind: "sim", analyses: specs.length, fpr });
  }

  const select = "rounded-lg border border-line bg-background px-2 py-1.5 text-sm";

  return (
    <div className="space-y-6">
      <Intro>
        <p>
          A p-value below .05 is meant to be rare when there is no real effect: about 1 time in 20. That promise only
          holds if you run <strong>one test you planned in advance</strong>. Try many outcomes, subgroups and exclusion rules,
          and report the one that &quot;worked&quot;, and false positives become common. This is called p-hacking, or the
          garden of forking paths.
        </p>
        <p>
          Below is a made-up study of 40 people with 8 outcome measures and 6 yes/no characteristics.{" "}
          <strong>Every number in it is random noise</strong>: nothing is related to anything. Your job is to find a
          &quot;significant&quot; result anyway, by changing the analysis until p &lt; .05. Then a simulator replays your
          exact set of analyses on a thousand fresh noise datasets to show how often that flexibility finds something
          that is not there. A last panel shows how confidence intervals shrink as samples grow.
        </p>
        <Caveat>
          Here the &quot;one person&quot; is you as an analyst: the point is not your score but how quickly flexibility
          produces a finding.
        </Caveat>
      </Intro>

      <Card title="1. Go fishing">
        {!data ? (
          <Btn onClick={newDataset}>Generate a random dataset</Btn>
        ) : (
          <div className="space-y-4">
            <form
              className="grid gap-3 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                runTest();
              }}
            >
              <label className="flex flex-col gap-1 text-sm">
                <span className="text-muted">Outcome</span>
                <select className={select} value={spec.outcome} onChange={(e) => setSpec({ ...spec, outcome: Number(e.target.value) })}>
                  {OUTCOMES.map((o, i) => (
                    <option key={o.id} value={i}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1 text-sm">
                <span className="text-muted">Compare people who…</span>
                <select className={select} value={spec.predictor} onChange={(e) => setSpec({ ...spec, predictor: Number(e.target.value) })}>
                  {PREDICTORS.map((p, i) => (
                    <option key={p.id} value={i}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1 text-sm">
                <span className="text-muted">Who to include</span>
                <select className={select} value={spec.subgroup} onChange={(e) => setSpec({ ...spec, subgroup: e.target.value as Spec["subgroup"] })}>
                  {SUBGROUPS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex flex-col justify-end gap-2 text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={spec.trim} onChange={(e) => setSpec({ ...spec, trim: e.target.checked })} />
                  Drop &quot;outliers&quot; more than 2 SD from the mean
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={spec.peek} onChange={(e) => setSpec({ ...spec, peek: e.target.checked })} />
                  Only the first 20 people (&quot;we stopped early&quot;)
                </label>
              </div>
              <div className="flex flex-wrap gap-2 sm:col-span-2">
                <Btn type="submit">Run this test</Btn>
                <Btn kind="secondary" onClick={newDataset}>
                  New random dataset
                </Btn>
              </div>
            </form>

            {found && (
              <div role="status" className="rounded-lg border border-emerald-600/50 bg-emerald-600/10 px-4 py-3 text-sm">
                <p className="font-semibold">
                  &quot;Significant&quot; after {firstSig + 1} {firstSig === 0 ? "test" : "tests"}: p = {fmtP(found.p)}
                </p>
                <p className="mt-1">
                  A headline could read: people who {PREDICTORS[found.predictor].phrase} have {found.diff > 0 ? "higher" : "lower"}{" "}
                  {OUTCOMES[found.outcome].label}
                  {found.subgroup !== "all" ? ` (${SUBGROUPS.find((g) => g.id === found.subgroup)!.label.toLowerCase()})` : ""}. It is
                  false: every value was drawn at random. Now run the simulator below.
                </p>
              </div>
            )}

            {tried.length > 0 && (
              <div className="max-h-64 overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-card text-left text-xs text-muted">
                    <tr>
                      <th className="py-1 pr-3 font-medium">#</th>
                      <th className="py-1 pr-3 font-medium">Analysis</th>
                      <th className="py-1 pr-3 font-medium">Groups</th>
                      <th className="py-1 pr-3 font-medium">p</th>
                    </tr>
                  </thead>
                  <tbody className="tabular-nums">
                    {[...tried].reverse().map((t, i) => (
                      <tr key={tried.length - i} className={`border-t border-line/60 ${t.p < 0.05 ? "font-semibold text-emerald-700 dark:text-emerald-400" : ""}`}>
                        <td className="py-1 pr-3">{tried.length - i}</td>
                        <td className="py-1 pr-3">{describe(t)}</td>
                        <td className="py-1 pr-3">
                          {t.na} vs {t.nb}
                        </td>
                        <td className="py-1 pr-3">{fmtP(t.p)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </Card>

      <Card title="2. How often would this flexibility find something in pure noise?">
        <p className="text-sm text-muted">
          The simulator makes {SIMS.toLocaleString()} new datasets of pure noise, runs the distinct analyses you tried (up to
          80) on each, in your order, and counts how often at least one comes out below .05.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Btn onClick={simulate} disabled={tried.length === 0}>
            Run the simulator on my {new Set(tried.map(key)).size} analyses
          </Btn>
          <SaveNote state={saveState} />
        </div>
        {sim && (
          <div className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-3">
              <Stat label="Nominal false-positive rate" value="5%" note="one planned test" />
              <Stat label="With your flexibility" value={pc(sim.fpr)} note={`${sim.analyses} analyses, in noise`} />
              <Stat label="Inflation" value={`${(sim.fpr / 0.05).toFixed(1)}×`} note="compared with 5%" />
            </div>
            <FprCurve curve={sim.curve} />
          </div>
        )}
      </Card>

      <CiPanel />

      <Typical
        sources={[
          { text: "Simmons, Nelson and Simonsohn (2011). False-positive psychology. Psychological Science 22(11).", doi: "10.1177/0956797611417632" },
          { text: "Head, Holman, Lanfear, Kahn and Jennions (2015). The extent and consequences of p-hacking in science. PLoS Biology 13(3).", doi: "10.1371/journal.pbio.1002106" },
          { text: "Button et al. (2013). Power failure. Nature Reviews Neuroscience 14.", doi: "10.1038/nrn3475" },
          { text: "Hoekstra, Morey, Rouder and Wagenmakers (2014). Robust misinterpretation of confidence intervals. Psychonomic Bulletin and Review 21.", doi: "10.3758/s13423-013-0572-3" },
          { text: "Course library: Module 0, lessons w2-l1 and w2-l3; replication file entry p-hacking-flexibility (status: replicated)." },
        ]}
      >
        <p>
          Simmons, Nelson and Simonsohn (2011) showed by simulation that ordinary analytic flexibility produces false
          positives at alarming rates: about <strong>61%</strong> when four common flexibilities were combined, against
          the nominal 5%. Their choices of flexibility differ from the ones offered here, so your number will not match
          theirs; the direction, far above 5%, should.
        </p>
        <p>
          Text-mining by Head and colleagues (2015) suggests p-hacking is widespread across science, although its effect
          on meta-analytic conclusions appeared weak relative to real effect sizes. The replication file marks the basic
          claim, that flexibility inflates false positives, as <strong>replicated</strong>; how much it distorts the
          literature is debated.
        </p>
        <p>
          On small samples: Button and colleagues (2013) estimated a <strong>median power of 21%</strong> across
          neuroscience studies (an estimate, since it was calculated against possibly inflated pooled effects). Low power
          means many real effects are missed and the significant results that do appear tend to overestimate the effect,
          which panel 3 shows. And intervals are widely misread: in Hoekstra and colleagues (2014), researchers and
          students shown six false statements about a confidence interval endorsed more than three on average.
        </p>
      </Typical>

      <PastAttempts
        results={results}
        status={status}
        columns={[
          { label: "What", cell: (d) => (d.kind === "fish" ? "Found a 'significant' result" : "Ran the simulator") },
          { label: "Analyses", cell: (d) => (d.kind === "fish" ? d.tries : d.analyses) },
          { label: "False-positive rate", cell: (d) => (d.kind === "sim" ? pc(d.fpr) : "–") },
        ]}
      />
    </div>
  );
}

function FprCurve({ curve }: { curve: number[] }) {
  const W = 600;
  const H = 220;
  const PAD = { l: 44, r: 12, t: 12, b: 34 };
  const n = Math.max(2, curve.length);
  const top = Math.max(0.2, Math.ceil(Math.max(...curve, 0.05) * 10) / 10);
  const x = (k: number) => PAD.l + (k / (n - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / top) * (H - PAD.t - PAD.b);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((g) => g * top);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`False-positive rate rises from about 5 percent with one analysis to ${pc(curve[curve.length - 1] ?? 0)} with ${curve.length}`}>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke={C.grid} />
          <text x={PAD.l - 6} y={y(v) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
            {Math.round(v * 100)}%
          </text>
        </g>
      ))}
      <line x1={PAD.l} x2={W - PAD.r} y1={y(0.05)} y2={y(0.05)} stroke={C.soft} strokeDasharray="5 4" />
      <text x={W - PAD.r} y={y(0.05) - 5} textAnchor="end" fontSize="11" fill={C.soft}>
        nominal 5%
      </text>
      <polyline fill="none" stroke={C.b} strokeWidth="2.5" points={curve.map((v, k) => `${x(k)},${y(v)}`).join(" ")} />
      {curve.length === 1 && <circle cx={x(0)} cy={y(curve[0])} r="4" fill={C.b} />}
      <text x={PAD.l} y={H - 10} fontSize="11" fill={C.soft}>
        1 analysis
      </text>
      <text x={W - PAD.r} y={H - 10} textAnchor="end" fontSize="11" fill={C.soft}>
        {curve.length} analyses
      </text>
    </svg>
  );
}

/** Confidence intervals from repeated simulated studies at a chosen sample size and true effect. */
function CiPanel() {
  const [n, setN] = useState(20);
  const [d, setD] = useState(0.3);
  const [seed, setSeed] = useState(7);
  const studies = useMemo(() => {
    const rand = rng(seed);
    const crit = tCrit(0.05, 2 * n - 2);
    return Array.from({ length: 30 }, () => {
      const a = Array.from({ length: n }, () => d + gauss(rand));
      const b = Array.from({ length: n }, () => gauss(rand));
      const r = welch(a, b);
      const sp = Math.sqrt((variance(a) + variance(b)) / 2);
      const half = crit * sp * Math.sqrt(2 / n);
      return { est: r.diff, lo: r.diff - half, hi: r.diff + half };
    });
  }, [n, d, seed]);
  const power = useMemo(() => {
    const rand = rng(seed + 1);
    let sig = 0;
    let sumSig = 0;
    const runs = 1000;
    for (let i = 0; i < runs; i++) {
      const a = Array.from({ length: n }, () => d + gauss(rand));
      const b = Array.from({ length: n }, () => gauss(rand));
      const r = welch(a, b);
      if (r.p < 0.05 && r.diff > 0) {
        sig++;
        sumSig += r.diff;
      }
    }
    return { power: sig / runs, meanSig: sig ? sumSig / sig : NaN };
  }, [n, d, seed]);

  const W = 600;
  const H = 30 * 9 + 40;
  const PAD = { l: 16, r: 16, t: 10, b: 30 };
  const lo = -1.5;
  const hi = 2;
  const x = (v: number) => PAD.l + ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (W - PAD.l - PAD.r);
  const width = studies.reduce((s, st) => s + (st.hi - st.lo), 0) / studies.length;
  const missed = studies.filter((s) => s.lo > d || s.hi < d).length;

  return (
    <Card title="3. Confidence intervals and sample size">
      <p className="text-sm text-muted">
        Thirty simulated studies, each comparing two groups. The true difference is the dashed line (in standard
        deviation units). Each bar is one study&apos;s 95% interval; orange bars miss the true value.
      </p>
      <div className="mt-3 space-y-2">
        <Slider label="People per group" value={n} min={5} max={200} step={5} onChange={setN} />
        <Slider label="True effect (d)" value={d} min={0} max={1} step={0.1} onChange={setD} format={(v) => v.toFixed(1)} />
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`Thirty 95% intervals with ${n} per group; average width ${width.toFixed(2)}; ${missed} miss the true value`}>
        {[-1, -0.5, 0, 0.5, 1, 1.5, 2].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={g === 0 ? C.soft : C.grid} />
            <text x={x(g)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <line x1={x(d)} x2={x(d)} y1={PAD.t} y2={H - PAD.b} stroke={C.good} strokeWidth="2" strokeDasharray="5 4" />
        {studies.map((s, i) => {
          const y = PAD.t + 6 + i * 9;
          const miss = s.lo > d || s.hi < d;
          return (
            <g key={i}>
              <line x1={x(s.lo)} x2={x(s.hi)} y1={y} y2={y} stroke={miss ? C.b : C.a} strokeWidth="2.5" strokeLinecap="round" />
              <circle cx={x(s.est)} cy={y} r="2.5" fill={miss ? C.b : C.a} />
            </g>
          );
        })}
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Stat label="Average interval width" value={width.toFixed(2)} note="halves when the sample is four times larger" />
        <Stat label="Power (1,000 simulated studies)" value={pc(power.power)} note="share significant in the right direction" />
        <Stat
          label="Average significant estimate"
          value={Number.isFinite(power.meanSig) ? power.meanSig.toFixed(2) : "–"}
          note={`true effect ${d.toFixed(1)}: ${Number.isFinite(power.meanSig) && d > 0 ? `${(power.meanSig / d).toFixed(1)}× exaggerated` : "no real effect"}`}
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Btn kind="secondary" onClick={() => setSeed((s) => s + 2)}>
          Run 30 new studies
        </Btn>
        <p className="text-sm text-muted">
          About 5% of 95% intervals should miss the truth in the long run; here {missed} of 30 do.
        </p>
      </div>
    </Card>
  );
}

function variance(xs: number[]) {
  const m = xs.reduce((a, b) => a + b, 0) / xs.length;
  return xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1);
}

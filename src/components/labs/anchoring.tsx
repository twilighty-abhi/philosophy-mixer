"use client";

import { useRef, useState } from "react";
import { C } from "@/components/viz/shared";
import {
  Btn,
  Cancelled,
  Caveat,
  Card,
  eventTime,
  focusStage,
  Intro,
  Kbd,
  median,
  PastAttempts,
  SaveNote,
  shuffle,
  Stage,
  STAGE_FG,
  Stat,
  Typical,
  useLabResults,
  useRun,
  type Run,
} from "./kit";

type Item = { id: string; q: string; unit: string; truth: number; max?: number };

// Reference values are rounded, widely published figures.
const ITEMS: Item[] = [
  { id: "everest", q: "the height of Mount Everest", unit: "metres", truth: 8849 },
  { id: "africa-un", q: "the percentage of United Nations member states that are in Africa", unit: "%", truth: 28, max: 99 },
  { id: "eiffel", q: "the height of the Eiffel Tower, including its antennas", unit: "metres", truth: 330 },
  { id: "bones", q: "the number of bones in an adult human body", unit: "bones", truth: 206 },
  { id: "moon", q: "the average distance from the Earth to the Moon", unit: "km", truth: 384400 },
  { id: "piano", q: "the number of keys on a standard piano", unit: "keys", truth: 88 },
  { id: "burj", q: "the height of the Burj Khalifa in Dubai", unit: "metres", truth: 828 },
  { id: "elements", q: "the number of chemical elements in the periodic table", unit: "elements", truth: 118 },
  { id: "sound", q: "the speed of sound in air at 20 °C", unit: "metres per second", truth: 343 },
  { id: "baikal", q: "the greatest depth of Lake Baikal", unit: "metres", truth: 1642 },
  { id: "liberty", q: "the height of the Statue of Liberty from the ground to the tip of the torch", unit: "metres", truth: 93 },
  { id: "london-ny", q: "the straight-line distance between London and New York", unit: "km", truth: 5570 },
];

type Kind = "high" | "low";
type Answer = { id: string; kind: Kind; anchor: number; above: boolean; estimate: number; truth: number };
type AnchorData = { v: 1; items: Answer[]; gmHigh: number; gmLow: number; pullHigh: number; pullLow: number };

const fmt = (n: number) => n.toLocaleString("en-GB", { maximumFractionDigits: 1 });

function round2(n: number) {
  if (n <= 0) return 1;
  const p = Math.pow(10, Math.max(0, Math.floor(Math.log10(n)) - 1));
  return Math.max(1, Math.round(n / p) * p);
}

function makeAnchor(item: Item, kind: Kind) {
  const f = kind === "high" ? 1.6 + Math.random() * 1.4 : 0.25 + Math.random() * 0.35;
  const a = round2(item.truth * f);
  return item.max ? Math.min(item.max, a) : a;
}

function geoMean(xs: number[]) {
  const ok = xs.filter((x) => x > 0);
  return ok.length ? Math.exp(ok.reduce((s, x) => s + Math.log(x), 0) / ok.length) : NaN;
}

function summarise(items: Answer[]): AnchorData {
  const by = (k: Kind) => items.filter((i) => i.kind === k);
  const pull = (k: Kind) => median(by(k).map((i) => (i.estimate - i.truth) / (i.anchor - i.truth)));
  return {
    v: 1,
    items,
    gmHigh: geoMean(by("high").map((i) => i.estimate / i.truth)),
    gmLow: geoMean(by("low").map((i) => i.estimate / i.truth)),
    pullHigh: pull("high"),
    pullLow: pull("low"),
  };
}

const times = (v: number) => (Number.isFinite(v) ? `${v.toFixed(2)}×` : "–");

export function AnchoringLab() {
  const { results, status, saveState, save } = useLabResults<AnchorData>("anchoring");
  const [phase, setPhase] = useState<"intro" | "spin" | "compare" | "estimate" | "done">("intro");
  const [current, setCurrent] = useState<{ index: number; item: Item; anchor: number } | null>(null);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<AnchorData | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const submitRef = useRef<((n: number) => void) | null>(null);
  const { start, press, stop } = useRun();

  async function spin(run: Run, anchor: number, item: Item) {
    const el = wheelRef.current;
    const t0 = await run.frame();
    let t = t0;
    const top = item.max ?? item.truth * 3;
    while (t - t0 < 1100) {
      if (el) el.textContent = fmt(round2(Math.random() * top + 1));
      t = await run.paintAfter(t, 60);
    }
    if (el) el.textContent = fmt(anchor);
  }

  async function begin() {
    const run = start();
    setResult(null);
    focusStage(stageRef.current);
    try {
      const order = shuffle(ITEMS);
      const kinds = shuffle<Kind>([...Array<Kind>(6).fill("high"), ...Array<Kind>(6).fill("low")]);
      const answers: Answer[] = [];
      for (let i = 0; i < order.length; i++) {
        const item = order[i];
        const kind = kinds[i];
        const anchor = makeAnchor(item, kind);
        setCurrent({ index: i, item, anchor });
        if (wheelRef.current) wheelRef.current.textContent = "?";
        setPhase("spin");
        await run.listen(["space", "spin"]).done;
        await spin(run, anchor, item);
        setPhase("compare");
        const cmp = await run.listen(["h", "l"]).done;
        setValue("");
        setError("");
        setPhase("estimate");
        const estimate = await run.external<number>((resolve) => {
          submitRef.current = resolve;
        });
        submitRef.current = null;
        focusStage(stageRef.current);
        answers.push({ id: item.id, kind, anchor, above: cmp?.key === "h", estimate, truth: item.truth });
      }
      const data = summarise(answers);
      setCurrent(null);
      setResult(data);
      setPhase("done");
      await save(data);
    } catch (e) {
      if (!(e instanceof Cancelled)) throw e;
    }
  }

  function abort() {
    stop();
    setCurrent(null);
    setPhase("intro");
  }

  function submit() {
    const n = Number(value.replace(/[^0-9.]/g, ""));
    if (!value.trim() || !Number.isFinite(n) || n <= 0) {
      setError("Enter a positive number.");
      return;
    }
    submitRef.current?.(n);
  }

  const r = result;
  const running = phase !== "intro" && phase !== "done";

  return (
    <div className="space-y-6">
      <Intro>
        <p>
          <strong>Anchoring</strong> is the pull that a number you have just seen exerts on a later estimate, even when you
          know the number is meaningless. In the classic version people first say whether a quantity is higher or lower than
          a number, and then give their own estimate.
        </p>
        <p>
          You will estimate 12 quantities. Before each, press <Kbd>Space</Kbd> to spin a number wheel. It is genuinely
          random: for half the questions it lands well above the true value, for the other half well below, and you
          cannot tell which. Say whether the answer is higher (<Kbd>H</Kbd>) or lower (<Kbd>L</Kbd>) than the wheel&apos;s
          number, then type your best estimate and press <Kbd>Enter</Kbd>. Do not look anything up.
        </p>
        <p>
          At the end you see where each estimate landed between the true value and the wheel&apos;s number, and whether your
          answers after high numbers ran higher than your answers after low ones.
        </p>
        <Caveat>
          This is especially true here: an effect like anchoring is a difference between groups of people. Twelve answers
          from one person, on different questions, are an illustration of the idea, not a test of it. Knowing what the lab
          is about may also change how you answer.
        </Caveat>
      </Intro>

      <Card>
        <Stage stageRef={stageRef} label="Anchoring task" interactive height={300}>
          <div className="flex w-full max-w-xl flex-col items-center gap-4 px-6 text-center">
            {current && (
              <>
                <p className="text-sm opacity-70">
                  Question {current.index + 1} of {ITEMS.length}
                </p>
                <div
                  className="flex h-28 w-28 items-center justify-center rounded-full border-4 text-xl font-bold tabular-nums"
                  style={{ borderColor: "#facc15", color: STAGE_FG }}
                >
                  <div ref={wheelRef}>?</div>
                </div>
                {phase === "spin" && <p>Press Space to spin the wheel.</p>}
                {(phase === "compare" || phase === "estimate") && (
                  <p className="text-lg">
                    {phase === "compare" ? "Is " : "Your estimate of "}
                    {current.item.q}
                    {phase === "compare" ? ` higher or lower than ${fmt(current.anchor)} ${current.item.unit}?` : ` (${current.item.unit})?`}
                  </p>
                )}
              </>
            )}
            {phase === "intro" && <p className="opacity-80">Press Start below.</p>}
            {phase === "done" && <p className="text-lg">Done. Your results are below.</p>}
          </div>
        </Stage>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          {phase === "spin" && (
            <button type="button" tabIndex={-1} onClick={(e) => press("spin", eventTime(e))} className="rounded-lg border border-line px-4 py-2 text-sm">
              Spin (Space)
            </button>
          )}
          {phase === "compare" && (
            <>
              <button type="button" tabIndex={-1} onClick={(e) => press("h", eventTime(e))} className="rounded-lg border border-line px-4 py-2 text-sm">
                Higher (H)
              </button>
              <button type="button" tabIndex={-1} onClick={(e) => press("l", eventTime(e))} className="rounded-lg border border-line px-4 py-2 text-sm">
                Lower (L)
              </button>
            </>
          )}
          {phase === "estimate" && current && (
            <form
              className="flex flex-wrap items-center gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <label htmlFor="anchor-estimate" className="text-sm">
                Estimate ({current.item.unit})
              </label>
              <input
                id="anchor-estimate"
                autoFocus
                autoComplete="off"
                inputMode="decimal"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-44 rounded-lg border border-line bg-background px-3 py-2 tabular-nums"
              />
              <Btn type="submit">Next</Btn>
              {error && (
                <span role="alert" className="text-sm text-red-700 dark:text-red-300">
                  {error}
                </span>
              )}
            </form>
          )}
        </div>
        <div className="mt-4 flex gap-2">
          {running ? (
            <Btn kind="secondary" onClick={abort}>
              Stop
            </Btn>
          ) : (
            <Btn onClick={begin}>{phase === "done" ? "Run again" : "Start"}</Btn>
          )}
        </div>
      </Card>

      {r && <AnchorResult data={r} saveState={saveState} />}

      <Typical
        sources={[
          { text: "Tversky and Kahneman (1974). Judgment under uncertainty: heuristics and biases. Science 185(4157).", doi: "10.1126/science.185.4157.1124" },
          { text: "Klein et al. (2014). Investigating variation in replicability: Many Labs 1. Social Psychology 45(3).", doi: "10.1027/1864-9335/a000178" },
          { text: "Klein et al. (2018). Many Labs 2. Advances in Methods and Practices in Psychological Science.", doi: "10.1177/2515245918810225" },
          { text: "Wilson, Houston, Etling and Brekke (1996). A new look at anchoring effects. J Experimental Psychology: General.", doi: "10.1037/0096-3445.125.4.387" },
          { text: "Course library: Module 4, lesson w1-l1; replication file entry anchoring (status: replicated)." },
        ]}
      >
        <p>
          In Tversky and Kahneman&apos;s rigged-wheel study, people first saw the wheel stop at 10 or 65 and then estimated
          the percentage of African countries in the United Nations. The median estimates were <strong>25</strong> for the
          group that saw 10 and <strong>45</strong> for the group that saw 65, and paying for accuracy did not reduce the
          effect. (The true figure today is about 28%.)
        </p>
        <p>
          Numeric anchoring is one of the sturdiest findings in psychology. Many Labs 1 repeated four anchoring questions in
          36 samples and the effect was significant in every sample; the weighted effect sizes were{" "}
          <strong>d = 2.42</strong> (babies born), <strong>2.23</strong> (height of Mount Everest), <strong>1.79</strong>{" "}
          (population of Chicago) and{" "}
          <strong>1.17</strong> (distance to New York), against 0.93 originally. A d of 2 means the average high-anchor
          answer sat about two standard deviations above the average low-anchor answer. Warnings do not remove the effect
          (Wilson and colleagues 1996).
        </p>
        <p>
          The strong evidence is for explicit numbers like the wheel. An incidental number in the surroundings (in the
          original study, a phone model called P97 versus P17) did not move estimates when Many Labs 2 repeated it with 6,826
          people: d = 0.04, close to zero.
        </p>
      </Typical>

      <PastAttempts
        results={results}
        status={status}
        columns={[
          { label: "After high numbers", cell: (d) => times(d.gmHigh) },
          { label: "After low numbers", cell: (d) => times(d.gmLow) },
          { label: "Pull (high / low)", cell: (d) => `${pc0(d.pullHigh)} / ${pc0(d.pullLow)}` },
        ]}
      />
    </div>
  );
}

const pc0 = (v: number) => (Number.isFinite(v) ? `${Math.round(v * 100)}%` : "–");

function AnchorResult({ data, saveState }: { data: AnchorData; saveState: "idle" | "saving" | "saved" | "error" }) {
  const W = 640;
  const ROW = 30;
  const PAD = { l: 150, r: 16, t: 26, b: 30 };
  const H = PAD.t + ROW * data.items.length + PAD.b;
  const lo = Math.log(1 / 8);
  const hi = Math.log(8);
  const x = (ratio: number) => PAD.l + ((Math.min(hi, Math.max(lo, Math.log(Math.max(ratio, 1e-9)))) - lo) / (hi - lo)) * (W - PAD.l - PAD.r);
  const items = [...data.items].sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "high" ? -1 : 1));
  const name = (id: string) => ITEMS.find((i) => i.id === id)?.q.replace(/^the /, "") ?? id;
  const short = (s: string) => (s.length > 22 ? `${s.slice(0, 21)}…` : s);
  const gap = data.gmHigh / data.gmLow;

  return (
    <Card title="Your result">
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="After a high number" value={times(data.gmHigh)} note="your estimates, as a multiple of the true value (geometric mean)" />
        <Stat label="After a low number" value={times(data.gmLow)} note="same, for low numbers" />
        <Stat
          label="Pull toward the number"
          value={`${pc0(data.pullHigh)} / ${pc0(data.pullLow)}`}
          note="median share of the way from the true value to the wheel (high / low)"
        />
      </div>
      <p className="mt-3 text-sm">
        {Number.isFinite(gap) && gap > 1
          ? `Your estimates after high numbers were on average ${gap.toFixed(1)} times your estimates after low numbers, relative to the true values: the direction anchoring predicts.`
          : "Your estimates after high numbers were not higher than after low ones this time. With 12 different questions, how much you happen to know about each one can easily swamp the effect."}
      </p>
      <div className="mt-4 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-130" role="img" aria-label="For each question, your estimate and the wheel's number, shown relative to the true value on a ratio scale">
          {[1 / 8, 1 / 4, 1 / 2, 1, 2, 4, 8].map((g) => (
            <g key={g}>
              <line x1={x(g)} x2={x(g)} y1={PAD.t - 6} y2={H - PAD.b} stroke={g === 1 ? C.soft : C.grid} strokeWidth={g === 1 ? 1.5 : 1} />
              <text x={x(g)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
                {g === 1 ? "true" : g < 1 ? `÷${1 / g}` : `×${g}`}
              </text>
            </g>
          ))}
          <text x={PAD.l} y={14} fontSize="11" fill={C.soft}>
            ● your estimate · ▲ wheel number · orange = high number, blue = low number
          </text>
          {items.map((it, i) => {
            const y = PAD.t + i * ROW + ROW / 2;
            const col = it.kind === "high" ? C.b : C.a;
            const ex = x(it.estimate / it.truth);
            const ax = x(it.anchor / it.truth);
            return (
              <g key={it.id}>
                <text x={PAD.l - 8} y={y + 4} textAnchor="end" fontSize="11" fill="currentColor">
                  <title>{`${name(it.id)}: you said ${fmt(it.estimate)}, wheel ${fmt(it.anchor)}, true about ${fmt(it.truth)}`}</title>
                  {short(name(it.id))}
                </text>
                <line x1={x(1)} x2={ex} y1={y} y2={y} stroke={col} strokeWidth="2" opacity="0.5" />
                <polygon points={`${ax},${y - 6} ${ax + 6},${y + 5} ${ax - 6},${y + 5}`} fill="none" stroke={col} strokeWidth="1.5" />
                <circle cx={ex} cy={y} r="5.5" fill={col} />
              </g>
            );
          })}
        </svg>
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted">Answers and true values</summary>
        <table className="mt-2 w-full text-left">
          <thead className="text-xs text-muted">
            <tr>
              <th className="py-1 pr-3 font-medium">Question</th>
              <th className="py-1 pr-3 font-medium">Wheel</th>
              <th className="py-1 pr-3 font-medium">You said</th>
              <th className="py-1 pr-3 font-medium">About</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((it) => (
              <tr key={it.id} className="border-t border-line/60">
                <td className="py-1 pr-3">{name(it.id)}</td>
                <td className="py-1 pr-3 tabular-nums">
                  {fmt(it.anchor)} ({it.kind})
                </td>
                <td className="py-1 pr-3 tabular-nums">{fmt(it.estimate)}</td>
                <td className="py-1 pr-3 tabular-nums">{fmt(it.truth)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <div className="mt-2">
        <SaveNote state={saveState} />
      </div>
    </Card>
  );
}

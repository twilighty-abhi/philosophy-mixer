"use client";

import { useEffect, useRef, useState } from "react";
import { C } from "@/components/viz/shared";
import {
  Btn,
  Cancelled,
  Caveat,
  Card,
  eventTime,
  focusStage,
  formatDate,
  Intro,
  Kbd,
  PastAttempts,
  pc,
  randInt,
  SaveNote,
  shuffle,
  Stage,
  STAGE_FG,
  Stat,
  Typical,
  useLabResults,
  useRun,
  type LabResult,
  type Run,
} from "./kit";

const POOL = [
  "anchor", "basket", "blanket", "bottle", "bridge", "button", "candle", "carpet", "castle", "cherry", "coffee", "collar",
  "cotton", "desert", "dragon", "engine", "feather", "forest", "garden", "guitar", "hammer", "helmet", "island", "jacket",
  "kettle", "ladder", "lemon", "magnet", "mirror", "monkey", "needle", "onion", "orange", "parrot", "pencil", "pepper",
  "pillow", "planet", "pocket", "rabbit", "saddle", "shovel", "spider", "statue", "ticket", "tunnel", "violin", "wallet",
  "window", "zipper", "barrel", "cactus", "compass", "lantern", "marble", "napkin", "oyster", "trumpet",
];
const N = 12;
const STUDY_MS = 2000;
const PRACTICE_S = 60;
const FILLER_S = 120;
const TEST_S = 90;
const RETEST_AFTER_H = 12;

type Method = "reread" | "retrieve";
type Session = {
  v: 1;
  kind: "session";
  key: string;
  lists: Record<Method, string[]>;
  first: Method;
  practiceRecalled: number;
  confidence: Record<Method, { now: number; tomorrow: number }>;
  test: Record<Method, number>;
  filler: { correct: number; total: number };
};
type Retest = { v: 1; kind: "retest"; key: string; hoursLater: number; test: Record<Method, number> };
type RpData = Session | Retest;

const NAME: Record<Method, string> = { reread: "the list you reread", retrieve: "the list you recalled" };
const SHORT: Record<Method, string> = { reread: "Reread", retrieve: "Recalled" };

function levenshtein(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/** Counts list words found in typed text, allowing one typo in words of five letters or more. */
function score(typed: string, list: string[]): number {
  const words = [...new Set(typed.toLowerCase().split(/[^a-z]+/).filter(Boolean))];
  const found = new Set<string>();
  for (const w of words) {
    const hit = list.find((l) => !found.has(l) && (l === w || l === w.replace(/s$/, "") || (l.length >= 5 && levenshtein(l, w) <= 1)));
    if (hit) found.add(hit);
  }
  return found.size;
}

type Step =
  | { s: "idle" }
  | { s: "study"; list: number; method: Method }
  | { s: "reread"; list: number; left: number; words: string[] }
  | { s: "retrieve"; list: number; left: number }
  | { s: "confidence"; methods: Method[] }
  | { s: "filler"; left: number; problem: string; correct: number; total: number }
  | { s: "test"; method: Method; left: number; label: string }
  | { s: "done" };

export function RetrievalLab() {
  const { results, status, saveState, save } = useLabResults<RpData>("retrieval-practice");
  const [step, setStep] = useState<Step>({ s: "idle" });
  const [text, setText] = useState("");
  const textRef = useRef("");
  const doneRef = useRef(false);
  const [conf, setConf] = useState<Record<Method, { now: number; tomorrow: number }>>({
    reread: { now: 50, tomorrow: 50 },
    retrieve: { now: 50, tomorrow: 50 },
  });
  // Mirror of the confidence sliders for the async run to read after submit.
  const confRef = useRef(conf);
  const confSubmit = useRef<(() => void) | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [retest, setRetest] = useState<{ retest: Retest; session: Session } | null>(null);
  const [now, setNow] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const { start, press, stop } = useRun();

  // The clock is read in a timer callback, not during render, so renders stay pure.
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 60000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  function setTyped(v: string) {
    textRef.current = v;
    setText(v);
  }

  /** Counts down `seconds`, calling `tick` with whole seconds left. Stops early if doneRef is set. */
  async function countdown(run: Run, seconds: number, tick: (left: number) => void) {
    const t0 = performance.now();
    doneRef.current = false;
    for (;;) {
      const left = Math.max(0, Math.ceil(seconds - (performance.now() - t0) / 1000));
      tick(left);
      if (left <= 0 || doneRef.current) return;
      await run.wait(200);
    }
  }

  async function study(run: Run, list: string[], index: number, method: Method) {
    setStep({ s: "study", list: index, method });
    await run.frame();
    await run.frame();
    let t = await run.paint(() => wordRef.current && (wordRef.current.textContent = `List ${index + 1}: get ready`));
    t = await run.paintAfter(t, 1500, () => wordRef.current && (wordRef.current.textContent = ""));
    for (const w of shuffle(list)) {
      t = await run.paintAfter(t, 300, () => wordRef.current && (wordRef.current.textContent = w));
      t = await run.paintAfter(t, STUDY_MS - 300, () => wordRef.current && (wordRef.current.textContent = ""));
    }
    await run.paintAfter(t, 300);
  }

  async function recallBox(run: Run, seconds: number, make: (left: number) => Step): Promise<string> {
    setTyped("");
    await countdown(run, seconds, (left) => setStep(make(left)));
    return textRef.current;
  }

  async function filler(run: Run) {
    let correct = 0;
    let total = 0;
    const t0 = performance.now();
    for (;;) {
      const left = FILLER_S - (performance.now() - t0) / 1000;
      if (left <= 0) break;
      const a = randInt(12, 49);
      const b = randInt(6, 39);
      const truth = Math.random() < 0.5;
      const shown = truth ? a + b : a + b + shuffle([-10, -2, -1, 1, 2, 10])[0];
      setStep({ s: "filler", left: Math.ceil(left), problem: `${a} + ${b} = ${shown}`, correct, total });
      const hit = await run.listen(["y", "n"], left * 1000).done;
      if (!hit) break;
      total++;
      if ((hit.key === "y") === truth) correct++;
    }
    return { correct, total };
  }

  async function begin() {
    const run = start();
    setSession(null);
    setRetest(null);
    focusStage(stageRef.current);
    try {
      const words = shuffle(POOL).slice(0, N * 2);
      const lists: Record<Method, string[]> = { reread: words.slice(0, N), retrieve: words.slice(N) };
      const first: Method = Math.random() < 0.5 ? "reread" : "retrieve";
      const order: Method[] = first === "reread" ? ["reread", "retrieve"] : ["retrieve", "reread"];
      let practiceRecalled = 0;
      for (let i = 0; i < 2; i++) {
        const m = order[i];
        await study(run, lists[m], i, m);
        if (m === "reread") {
          const grid = shuffle(lists.reread);
          await countdown(run, PRACTICE_S, (left) => setStep({ s: "reread", list: i, left, words: grid }));
        } else {
          const typed = await recallBox(run, PRACTICE_S, (left) => ({ s: "retrieve", list: i, left }));
          practiceRecalled = score(typed, lists.retrieve);
        }
      }
      setStep({ s: "confidence", methods: order });
      await run.external<void>((resolve) => {
        confSubmit.current = resolve;
      });
      confSubmit.current = null;
      const confidence = structuredClone(confRef.current);
      focusStage(stageRef.current);
      const fill = await filler(run);
      const test: Record<Method, number> = { reread: 0, retrieve: 0 };
      for (const [k, m] of shuffle(order).entries()) {
        const typed = await recallBox(run, TEST_S, (left) => ({ s: "test", method: m, left, label: `Test ${k + 1} of 2` }));
        test[m] = score(typed, lists[m]);
      }
      const data: Session = {
        v: 1,
        kind: "session",
        key: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
        lists,
        first,
        practiceRecalled,
        confidence,
        test,
        filler: fill,
      };
      setSession(data);
      setStep({ s: "done" });
      await save(data);
    } catch (e) {
      if (!(e instanceof Cancelled)) throw e;
    }
  }

  async function beginRetest(target: LabResult<RpData>) {
    const s = target.data as Session;
    const run = start();
    setSession(null);
    setRetest(null);
    focusStage(stageRef.current);
    try {
      const test: Record<Method, number> = { reread: 0, retrieve: 0 };
      for (const [k, m] of shuffle<Method>(["reread", "retrieve"]).entries()) {
        const typed = await recallBox(run, TEST_S, (left) => ({ s: "test", method: m, left, label: `Retest ${k + 1} of 2` }));
        test[m] = score(typed, s.lists[m]);
      }
      const hoursLater = Math.round(((Date.now() - new Date(target.at).getTime()) / 3600000) * 10) / 10;
      const data: Retest = { v: 1, kind: "retest", key: s.key, hoursLater, test };
      setRetest({ retest: data, session: s });
      setStep({ s: "done" });
      await save(data);
    } catch (e) {
      if (!(e instanceof Cancelled)) throw e;
    }
  }

  function updateConf(m: Method, key: "now" | "tomorrow", v: number) {
    const next = { ...confRef.current, [m]: { ...confRef.current[m], [key]: v } };
    confRef.current = next;
    setConf(next);
  }

  function abort() {
    stop();
    setStep({ s: "idle" });
  }

  const sessions = results.filter((r): r is LabResult<Session> => r.data.kind === "session");
  const retests = results.filter((r): r is LabResult<Retest> => r.data.kind === "retest");
  const pending = sessions.find((s) => !retests.some((r) => r.data.key === s.data.key));
  const running = step.s !== "idle" && step.s !== "done";
  const ageH = pending && now !== null ? (now - new Date(pending.at).getTime()) / 3600000 : null;

  return (
    <div className="space-y-6">
      <Intro>
        <p>
          The <strong>testing effect</strong>: pulling information out of memory (recalling it from a blank page) strengthens
          it more than putting it in again (rereading). Rereading feels smoother, and people often take that fluency as a
          sign of learning, so they tend to rate rereading as more effective even when it is not. This lab compares the two
          on you, and compares how confident you felt with how you actually did.
        </p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            Study two lists of {N} words, shown one at a time for 2 seconds each. After one list you get {PRACTICE_S} seconds
            to <strong>reread</strong> it; after the other you get {PRACTICE_S} seconds to <strong>recall</strong> it into a
            blank box, with no feedback. Which list gets which method is random.
          </li>
          <li>Rate how much of each list you expect to remember, in a few minutes and tomorrow.</li>
          <li>
            Do {FILLER_S / 60} minutes of quick sums (<Kbd>Y</Kbd> if correct, <Kbd>N</Kbd> if not), so the words leave your
            immediate memory.
          </li>
          <li>Write down as many words as you can from each list, up to {TEST_S} seconds each.</li>
          <li>Come back tomorrow: the page will offer a retest of the same lists from your saved session.</li>
        </ol>
        <Caveat>
          Twelve words per condition is a tiny test, and the two lists differ in how memorable their words happen to be.
        </Caveat>
      </Intro>

      {pending && !running && pending.data.key !== session?.key && (
        <Card title="Retest from your saved session">
          <p className="text-sm">
            Session of {formatDate(pending.at)}: you scored {pending.data.test.reread} of {N} (reread) and{" "}
            {pending.data.test.retrieve} of {N} (recalled).{" "}
            {ageH === null
              ? ""
              : ageH >= RETEST_AFTER_H
                ? `That was ${Math.round(ageH)} hours ago, a good delay for the retest.`
                : `That was only ${ageH.toFixed(1)} hours ago. The comparison means most after a day; you can retest now, but you then lose the delayed test for this session.`}
          </p>
          <div className="mt-3">
            <Btn onClick={() => beginRetest(pending)}>Start the retest</Btn>
          </div>
        </Card>
      )}

      <Card>
        <Stage stageRef={stageRef} label="Retrieval practice task" interactive height={step.s === "confidence" ? 400 : step.s === "reread" || step.s === "retrieve" || step.s === "test" ? 340 : 260}>
          {step.s === "idle" && <p className="opacity-80">Press Start below. It takes about 10 minutes; find a quiet moment.</p>}
          {step.s === "study" && <div ref={wordRef} className="text-5xl font-semibold tracking-wide" />}
          {step.s === "reread" && (
            <div className="w-full px-6 text-center">
              <p className="text-sm opacity-70">
                List {step.list + 1}: read through the words again carefully. {step.left} s
              </p>
              <ul className="mx-auto mt-4 grid max-w-lg grid-cols-3 gap-x-6 gap-y-3 text-xl">
                {step.words.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          )}
          {(step.s === "retrieve" || step.s === "test") && (
            <div className="flex w-full max-w-xl flex-col gap-3 px-6">
              <p className="text-sm opacity-80">
                {step.s === "retrieve"
                  ? `List ${step.list + 1}: type every word you can remember, in any order. ${step.left} s`
                  : `${step.label}: type every word you remember from ${NAME[step.method]}. ${step.left} s`}
              </p>
              <textarea
                autoFocus
                value={text}
                onChange={(e) => setTyped(e.target.value)}
                rows={5}
                spellCheck={false}
                autoComplete="off"
                aria-label="Words you remember"
                className="w-full rounded-lg border border-white/20 bg-black/30 p-3 text-lg"
                style={{ color: STAGE_FG }}
              />
              {step.s === "test" && (
                <div>
                  <button type="button" onClick={() => (doneRef.current = true)} className="rounded-lg border border-white/30 px-4 py-1.5 text-sm">
                    I can&apos;t remember any more
                  </button>
                </div>
              )}
            </div>
          )}
          {step.s === "confidence" && (
            <div className="w-full max-w-xl space-y-5 px-6">
              {step.methods.map((m, i) => (
                <fieldset key={m} className="space-y-2">
                  <legend className="font-medium">
                    List {i + 1} ({m === "reread" ? "you reread it" : "you recalled it"})
                  </legend>
                  {(["now", "tomorrow"] as const).map((k) => (
                    <label key={k} className="flex items-center gap-3 text-sm">
                      <span className="w-48 opacity-80">{k === "now" ? "Expect to recall in 5 minutes" : "Expect to recall tomorrow"}</span>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={conf[m][k]}
                        onChange={(e) => updateConf(m, k, Number(e.target.value))}
                        className="flex-1 accent-[#facc15]"
                      />
                      <span className="w-10 text-right tabular-nums">{conf[m][k]}%</span>
                    </label>
                  ))}
                </fieldset>
              ))}
              <button type="button" onClick={() => confSubmit.current?.()} className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black">
                Continue to the filler task
              </button>
            </div>
          )}
          {step.s === "filler" && (
            <div className="text-center">
              <p className="text-sm opacity-70">
                Is this sum correct? {step.left} s left · {step.correct} of {step.total} right
              </p>
              <p className="mt-4 text-4xl font-semibold tabular-nums">{step.problem}</p>
              <div className="mt-6 flex justify-center gap-3">
                <button type="button" tabIndex={-1} onClick={(e) => press("y", eventTime(e))} className="rounded-lg border border-white/30 px-5 py-2 text-sm">
                  Yes (Y)
                </button>
                <button type="button" tabIndex={-1} onClick={(e) => press("n", eventTime(e))} className="rounded-lg border border-white/30 px-5 py-2 text-sm">
                  No (N)
                </button>
              </div>
            </div>
          )}
          {step.s === "done" && <p className="text-lg">Done. Your results are below.</p>}
        </Stage>
        <div className="mt-4 flex gap-2">
          {running ? (
            <Btn kind="secondary" onClick={abort}>
              Stop
            </Btn>
          ) : (
            <Btn onClick={begin}>{step.s === "done" ? "New session with new words" : "Start"}</Btn>
          )}
        </div>
      </Card>

      {session && <SessionResult s={session} saveState={saveState} />}
      {retest && <RetestResult r={retest.retest} s={retest.session} saveState={saveState} />}

      <Typical
        sources={[
          { text: "Roediger and Karpicke (2006). Test-enhanced learning. Psychological Science 17(3).", doi: "10.1111/j.1467-9280.2006.01693.x" },
          { text: "Karpicke and Roediger (2008). The critical importance of retrieval for learning. Science 319.", doi: "10.1126/science.1152408" },
          { text: "Rowland (2014). The effect of testing versus restudy on retention: a meta-analytic review. Psychological Bulletin 140(6).", doi: "10.1037/a0037559" },
          { text: "Course library: Module 0, lesson w1-l1 (retrieval and spacing); replication file entry testing-effect (status: replicated)." },
        ]}
      >
        <p>
          In Roediger and Karpicke&apos;s (2006) first experiment, 120 students studied prose passages and then either
          restudied them or took a recall test with no feedback. The answer depends on <strong>when you test</strong>:
        </p>
        <table className="w-full max-w-md text-sm">
          <thead className="text-xs text-muted">
            <tr>
              <th className="py-1 text-left font-medium">Final test after</th>
              <th className="py-1 text-left font-medium">Restudied</th>
              <th className="py-1 text-left font-medium">Tested</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            <tr className="border-t border-line">
              <td className="py-1">5 minutes</td>
              <td>81%</td>
              <td>75%</td>
            </tr>
            <tr className="border-t border-line">
              <td className="py-1">2 days</td>
              <td>54%</td>
              <td>68%</td>
            </tr>
            <tr className="border-t border-line">
              <td className="py-1">1 week</td>
              <td>42%</td>
              <td>56%</td>
            </tr>
          </tbody>
        </table>
        <p>
          So after a few minutes rereading can be level or ahead, and the advantage of retrieval shows up after a delay:
          that is why this lab asks you back tomorrow. Restudying also raised people&apos;s confidence, and in Karpicke and
          Roediger (2008) students&apos; predictions of their own performance were uncorrelated with how they actually did.
          Meta-analyses (Rowland 2014) find that testing beats restudy on average, with bigger benefits from recall tests
          than from recognition tests. The replication file marks the testing effect as <strong>replicated</strong>.
        </p>
      </Typical>

      <PastAttempts
        results={results}
        status={status}
        columns={[
          { label: "Kind", cell: (d) => (d.kind === "session" ? "Session" : `Retest (${d.hoursLater} h later)`) },
          { label: "Reread", cell: (d) => `${d.test.reread} of ${N}` },
          { label: "Recalled", cell: (d) => `${d.test.retrieve} of ${N}` },
          {
            label: "Expected in 5 min (reread / recalled)",
            cell: (d) => (d.kind === "session" ? `${d.confidence.reread.now}% / ${d.confidence.retrieve.now}%` : "–"),
          },
        ]}
      />
    </div>
  );
}

function PairedBars({
  groups,
  label,
}: {
  groups: { label: string; a: number; b: number }[];
  label: string;
}) {
  const W = 560;
  const H = 230;
  const PAD = { l: 44, r: 12, t: 14, b: 36 };
  const y = (v: number) => PAD.t + (1 - Math.max(0, Math.min(1, v))) * (H - PAD.t - PAD.b);
  const gw = (W - PAD.l - PAD.r) / groups.length;
  const bw = Math.min(64, gw / 3);
  return (
    <div>
      <div className="flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} /> Actual recall
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} /> Your confidence
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-1 w-full" role="img" aria-label={label}>
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {Math.round(g * 100)}%
            </text>
          </g>
        ))}
        {groups.map((g, i) => {
          const cx = PAD.l + gw * i + gw / 2;
          return (
            <g key={g.label}>
              {[g.a, g.b].map((v, k) => (
                <g key={k}>
                  <rect x={cx - bw + k * bw + 2} y={y(v)} width={bw - 4} height={H - PAD.b - y(v)} fill={k === 0 ? C.a : C.b} rx="3" />
                  <text x={cx - bw / 2 + k * bw} y={y(v) - 5} textAnchor="middle" fontSize="12" fill="currentColor">
                    {Math.round(v * 100)}%
                  </text>
                </g>
              ))}
              <text x={cx} y={H - 14} textAnchor="middle" fontSize="12" fill="currentColor">
                {g.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function SessionResult({ s, saveState }: { s: Session; saveState: "idle" | "saving" | "saved" | "error" }) {
  const methods: Method[] = ["reread", "retrieve"];
  return (
    <Card title="Your result">
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Reread list" value={`${s.test.reread} of ${N}`} note={`you expected ${s.confidence.reread.now}%`} />
        <Stat label="Recalled list" value={`${s.test.retrieve} of ${N}`} note={`you expected ${s.confidence.retrieve.now}%`} />
        <Stat label="During recall practice" value={`${s.practiceRecalled} of ${N}`} note={`sums: ${s.filler.correct} of ${s.filler.total} right`} />
      </div>
      <div className="mt-4">
        <PairedBars
          label={`Actual recall and confidence. Reread: ${pc(s.test.reread / N)} recalled, ${s.confidence.reread.now}% expected. Recalled: ${pc(s.test.retrieve / N)} recalled, ${s.confidence.retrieve.now}% expected.`}
          groups={methods.map((m) => ({ label: SHORT[m], a: s.test[m] / N, b: s.confidence[m].now / 100 }))}
        />
      </div>
      <p className="mt-3 text-sm text-muted">
        {s.confidence.reread.now > s.confidence.retrieve.now
          ? "You felt more confident about the reread list, the common pattern. "
          : s.confidence.reread.now < s.confidence.retrieve.now
            ? "You felt more confident about the recalled list, which is less common. "
            : "You felt equally confident about both. "}
        At a delay of a few minutes, rereading often does as well or better; the test that matters is tomorrow&apos;s. The
        retest will appear at the top of this page when you come back.
      </p>
      <div className="mt-2">
        <SaveNote state={saveState} />
      </div>
    </Card>
  );
}

function RetestResult({ r, s, saveState }: { r: Retest; s: Session; saveState: "idle" | "saving" | "saved" | "error" }) {
  const methods: Method[] = ["reread", "retrieve"];
  return (
    <Card title={`Retest result (${r.hoursLater} hours later)`}>
      <div className="grid gap-3 sm:grid-cols-2">
        {methods.map((m) => (
          <Stat
            key={m}
            label={`${SHORT[m]} list`}
            value={`${s.test[m]} → ${r.test[m]} of ${N}`}
            note={`first test → retest · you expected ${s.confidence[m].tomorrow}% for tomorrow`}
          />
        ))}
      </div>
      <div className="mt-4">
        <PairedBars
          label="Retest recall and your confidence for tomorrow, for each method"
          groups={methods.map((m) => ({ label: SHORT[m], a: r.test[m] / N, b: s.confidence[m].tomorrow / 100 }))}
        />
      </div>
      <p className="mt-3 text-sm text-muted">
        {r.test.retrieve > r.test.reread
          ? "After the delay the recalled list held up better, the direction the research finds."
          : r.test.retrieve === r.test.reread
            ? "After the delay both lists came out level."
            : "After the delay the reread list did better this time. With twelve words per list, a couple of memorable words can decide it."}
      </p>
      <div className="mt-2">
        <SaveNote state={saveState} />
      </div>
    </Card>
  );
}

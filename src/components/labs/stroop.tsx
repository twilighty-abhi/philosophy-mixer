"use client";

import { useRef, useState } from "react";
import { C } from "@/components/viz/shared";
import {
  BarChart,
  Btn,
  Cancelled,
  Caveat,
  Card,
  eventTime,
  focusStage,
  Histogram,
  Intro,
  Kbd,
  mean,
  median,
  ms,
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
  type Run,
} from "./kit";

const INKS = [
  { name: "red", key: "r", hex: "#ef4444" },
  { name: "green", key: "g", hex: "#22c55e" },
  { name: "blue", key: "b", hex: "#3b82f6" },
  { name: "yellow", key: "y", hex: "#facc15" },
] as const;
const KEYS = INKS.map((i) => i.key) as string[];
const TIMEOUT = 3000;
const TOO_FAST = 200;

type Trial = { word: number; ink: number };
type Done = Trial & { rt: number | null; correct: boolean };
type Cond = { n: number; acc: number; meanRt: number; medianRt: number };
type StroopData = {
  v: 1;
  congruent: Cond;
  incongruent: Cond;
  interference: number;
  /** [congruent 1/0, ink, word, rt or -1, correct 1/0] */
  trials: [number, number, number, number, number][];
};

function mainTrials(): Trial[] {
  const list: Trial[] = [];
  for (let i = 0; i < 4; i++) for (let r = 0; r < 6; r++) list.push({ word: i, ink: i });
  for (let w = 0; w < 4; w++) for (let k = 0; k < 4; k++) if (w !== k) for (let r = 0; r < 2; r++) list.push({ word: w, ink: k });
  return constrainedShuffle(list);
}

function practiceTrials(): Trial[] {
  const list: Trial[] = [];
  for (let i = 0; i < 4; i++) list.push({ word: i, ink: i });
  for (let i = 0; i < 4; i++) list.push({ word: i, ink: (i + 1 + randInt(0, 2)) % 4 });
  return constrainedShuffle(list);
}

/** Shuffle, retrying so that the same ink never appears on two trials in a row. */
function constrainedShuffle(list: Trial[]): Trial[] {
  let best = shuffle(list);
  for (let tries = 0; tries < 500; tries++) {
    if (best.every((t, i) => i === 0 || t.ink !== best[i - 1].ink)) return best;
    best = shuffle(list);
  }
  return best;
}

function summarise(done: Done[]): StroopData {
  const cond = (congruent: boolean): Cond => {
    const set = done.filter((d) => (d.word === d.ink) === congruent);
    const rts = set.filter((d) => d.correct && d.rt !== null && d.rt >= TOO_FAST).map((d) => d.rt as number);
    return { n: set.length, acc: set.filter((d) => d.correct).length / Math.max(1, set.length), meanRt: mean(rts), medianRt: median(rts) };
  };
  const congruent = cond(true);
  const incongruent = cond(false);
  return {
    v: 1,
    congruent,
    incongruent,
    interference: incongruent.meanRt - congruent.meanRt,
    trials: done.map((d) => [d.word === d.ink ? 1 : 0, d.ink, d.word, d.rt === null ? -1 : Math.round(d.rt), d.correct ? 1 : 0]),
  };
}

export function StroopLab() {
  const { results, status, saveState, save } = useLabResults<StroopData>("stroop");
  const [phase, setPhase] = useState<"intro" | "running" | "done">("intro");
  const [label, setLabel] = useState("");
  const [result, setResult] = useState<StroopData | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const { start, press, stop } = useRun();

  function show(text: string, color: string = STAGE_FG, size = 64) {
    const el = textRef.current;
    if (!el) return;
    el.textContent = text;
    el.style.color = color;
    el.style.fontSize = `${size}px`;
  }

  async function block(run: Run, trials: Trial[], practice: boolean): Promise<Done[]> {
    const out: Done[] = [];
    for (let i = 0; i < trials.length; i++) {
      const tr = trials[i];
      setLabel(`${practice ? "Practice" : "Trial"} ${i + 1} of ${trials.length}`);
      const tFix = await run.paint(() => show("+", STAGE_FG, 48));
      const onset = await run.paintAfter(tFix, 500, () => show(INKS[tr.word].name.toUpperCase(), INKS[tr.ink].hex, 64));
      const hit = await run.listen(KEYS, TIMEOUT).done;
      const rt = hit ? hit.t - onset : null;
      const correct = !!hit && hit.key === INKS[tr.ink].key && (rt ?? 0) >= TOO_FAST;
      out.push({ ...tr, rt, correct });
      if (practice || !hit || (rt !== null && rt < TOO_FAST)) {
        const msg = !hit
          ? "Too slow: answer within 3 seconds"
          : rt !== null && rt < TOO_FAST
            ? "Too fast: wait for the word"
            : correct
              ? "Correct"
              : `The ink was ${INKS[tr.ink].name}`;
        const t = await run.paint(() => show(msg, correct ? "#86efac" : "#fca5a5", 22));
        await run.paintAfter(t, 900, () => show(""));
      } else {
        await run.paint(() => show(""));
      }
      await run.wait(randInt(400, 700));
    }
    return out;
  }

  async function begin(practice: boolean) {
    const run = start();
    setResult(null);
    setPhase("running");
    focusStage(stageRef.current);
    try {
      if (practice) {
        await block(run, practiceTrials(), true);
      }
      setLabel("Main block: 48 trials");
      await run.paint(() => show("Press Space to start", STAGE_FG, 24));
      await run.listen(["space"]).done;
      await run.paint(() => show(""));
      await run.wait(800);
      const done = await block(run, mainTrials(), false);
      const data = summarise(done);
      setResult(data);
      setPhase("done");
      await save(data);
    } catch (e) {
      if (!(e instanceof Cancelled)) throw e;
    }
  }

  function abort() {
    stop();
    setPhase("intro");
  }

  const r = result;
  const allRts = r
    ? {
        c: r.trials.filter((t) => t[0] === 1 && t[4] === 1 && t[3] >= TOO_FAST).map((t) => t[3]),
        i: r.trials.filter((t) => t[0] === 0 && t[4] === 1 && t[3] >= TOO_FAST).map((t) => t[3]),
      }
    : null;

  return (
    <div className="space-y-6">
      <Intro>
        <p>
          Colour words appear one at a time, printed in coloured ink. Your job is to report the <strong>ink colour</strong> and
          ignore the word. On <em>congruent</em> trials the word and ink match (RED in red). On <em>incongruent</em> trials
          they conflict (RED in blue). Reading is so practised that the word is processed whether you want it or not, and
          the clash between the two answers costs time.
        </p>
        <p>
          The lab measures your mean reaction time and accuracy on each kind of trial, and the{" "}
          <strong>interference score</strong>: incongruent minus congruent reaction time, using correct answers only.
          There are 8 practice trials with feedback, then 48 trials (24 of each kind) in a shuffled order.
        </p>
        <p>
          Keys: <Kbd>R</Kbd> red, <Kbd>G</Kbd> green, <Kbd>B</Kbd> blue, <Kbd>Y</Kbd> yellow. Rest four fingers on the keys
          before you start, and answer as fast as you can without guessing.
        </p>
        <Caveat>
          Keyboards and screens add a delay of their own that differs between devices, so compare your two conditions with
          each other rather than with anyone else&apos;s numbers.
        </Caveat>
      </Intro>

      <Card>
        <Stage stageRef={stageRef} label="Stroop stimulus area" height={260}>
          <div ref={textRef} className="font-bold tracking-wide" aria-live="off" />
          {phase === "intro" && <p className="absolute text-base opacity-80">Press a start button below.</p>}
        </Stage>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted" aria-live="polite">
            {phase === "running" ? label : phase === "done" ? "Finished." : "Ready."}
          </p>
          <div className="flex gap-2" aria-hidden={phase !== "running"}>
            {INKS.map((ink) => (
              <button
                key={ink.key}
                type="button"
                tabIndex={-1}
                disabled={phase !== "running"}
                onPointerDown={(e) => {
                  e.preventDefault();
                  press(ink.key, eventTime(e));
                }}
                className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm disabled:opacity-40"
              >
                <span className="h-3 w-3 rounded-full" style={{ background: ink.hex }} />
                {ink.key.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {phase !== "running" ? (
            <>
              <Btn onClick={() => begin(true)}>{phase === "done" ? "Run again with practice" : "Start with practice"}</Btn>
              <Btn kind="secondary" onClick={() => begin(false)}>
                Skip practice
              </Btn>
            </>
          ) : (
            <Btn kind="secondary" onClick={abort}>
              Stop
            </Btn>
          )}
        </div>
      </Card>

      {r && allRts && (
        <Card title="Your result">
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Congruent: mean RT" value={ms(r.congruent.meanRt)} note={`median ${ms(r.congruent.medianRt)} · ${pc(r.congruent.acc)} correct`} />
            <Stat label="Incongruent: mean RT" value={ms(r.incongruent.meanRt)} note={`median ${ms(r.incongruent.medianRt)} · ${pc(r.incongruent.acc)} correct`} />
            <Stat label="Interference score" value={Number.isFinite(r.interference) ? `${r.interference > 0 ? "+" : ""}${ms(r.interference)}` : "–"} note="incongruent minus congruent" />
          </div>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <BarChart
              label={`Mean reaction time: congruent ${ms(r.congruent.meanRt)}, incongruent ${ms(r.incongruent.meanRt)}`}
              bars={[
                { label: "Congruent", value: r.congruent.meanRt, color: C.a },
                { label: "Incongruent", value: r.incongruent.meanRt, color: C.b },
              ]}
              max={Math.max(600, Math.ceil(Math.max(r.congruent.meanRt || 0, r.incongruent.meanRt || 0) / 200) * 200 + 200)}
              unit={(v) => `${Math.round(v)}`}
            />
            <Histogram
              label="Distribution of correct reaction times in each condition"
              series={[
                { name: "Congruent", values: allRts.c, color: C.a },
                { name: "Incongruent", values: allRts.i, color: C.b },
              ]}
              min={200}
              max={1800}
            />
          </div>
          <p className="mt-3 text-sm text-muted">
            {r.interference > 0
              ? `Conflicting words slowed you by about ${Math.round(r.interference)} ms on average, the direction research finds.`
              : "Your incongruent trials were not slower this time. With 24 trials per condition, practice, a lapse or a few slow trials can hide the effect; try another run."}{" "}
            Reaction times only count correct answers between 200 ms and 3 s.
          </p>
          <div className="mt-2">
            <SaveNote state={saveState} />
          </div>
        </Card>
      )}

      <Typical
        sources={[
          { text: "Stroop (1935). Studies of interference in serial verbal reactions. J Experimental Psychology 18(6).", doi: "10.1037/h0054651" },
          { text: "MacLeod (1991). Half a century of research on the Stroop effect. Psychological Bulletin 109(2).", doi: "10.1037/0033-2909.109.2.163" },
          { text: "Course replication file, entry stroop-effect (status: replicated; Many Labs 3 via the FLoRA record)." },
        ]}
      >
        <p>
          Naming the ink is slower when the word names a different colour. The course&apos;s replication file lists the
          Stroop effect as <strong>replicated</strong>: Many Labs 3 included it and counted it as replicated, and it is
          described as among the most replicated results in psychology.
        </p>
        <p>
          The library does not hold a pooled size for the effect in milliseconds, so no typical number is shown here. The
          prediction to check against your own data is the direction: incongruent slower than congruent. Stroop&apos;s 1935
          experiments used cards read aloud, not key presses, so the size of a keyboard version is not directly comparable.
        </p>
        <p className="text-sm text-muted">
          Why it matters: the effect shows that a well-practised process (reading) runs automatically and competes with the
          task you chose, which is why it became a standard tool for studying attention and cognitive control.
        </p>
      </Typical>

      <PastAttempts
        results={results}
        status={status}
        columns={[
          { label: "Congruent", cell: (d) => ms(d.congruent.meanRt) },
          { label: "Incongruent", cell: (d) => ms(d.incongruent.meanRt) },
          { label: "Interference", cell: (d) => ms(d.interference) },
          { label: "Accuracy (C / I)", cell: (d) => `${pc(d.congruent.acc)} / ${pc(d.incongruent.acc)}` },
        ]}
      />
    </div>
  );
}

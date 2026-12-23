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
  sd,
  shuffle,
  Stage,
  STAGE_FG,
  Stat,
  Typical,
  useLabResults,
  useRun,
  type Run,
} from "./kit";

type Kind = "simple" | "choice";
type Side = "left" | "centre" | "right";
type Block = { rts: number[]; misses: number; errors: number; falseStarts: number; n: number };
type RtData = {
  v: 1;
  simple?: { mean: number; median: number; sd: number; n: number; falseStarts: number; rts: number[] };
  choice?: { mean: number; median: number; sd: number; n: number; acc: number; falseStarts: number; rts: number[] };
  donders?: number;
};

const N_MAIN = 20;
const MIN_RT = 100;
const LIMIT = 2000;

export function ReactionTimeLab() {
  const { results, status, saveState, save } = useLabResults<RtData>("reaction-time");
  const [phase, setPhase] = useState<"intro" | "running" | "done">("intro");
  const [label, setLabel] = useState("");
  const [result, setResult] = useState<RtData | null>(null);
  const [kindNow, setKindNow] = useState<Kind>("simple");
  const stageRef = useRef<HTMLDivElement>(null);
  const msgRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const { start, press, stop } = useRun();

  function message(text: string, color = STAGE_FG, size = 22) {
    const el = msgRef.current;
    if (!el) return;
    el.textContent = text;
    el.style.color = color;
    el.style.fontSize = `${size}px`;
  }
  function dot(side: Side | null) {
    const el = dotRef.current;
    if (!el) return;
    if (!side) {
      el.style.display = "none";
      return;
    }
    el.style.display = "block";
    el.style.left = side === "left" ? "22%" : side === "right" ? "78%" : "50%";
  }

  async function trial(run: Run, kind: Kind, side: Side, feedback: boolean) {
    const tFix = await run.paint(() => {
      dot(null);
      message("+", STAGE_FG, 40);
    });
    const fore = randInt(1000, 3000);
    const keys = kind === "simple" ? ["space"] : ["f", "j"];
    const w = run.listen(keys, fore + LIMIT);
    let shown = false;
    const onset = await run.paintAfter(
      tFix,
      fore,
      () => {
        message("");
        dot(side);
        shown = true;
      },
      () => w.hit !== null,
    );
    const hit = await w.done;
    const rt = hit ? hit.t - onset : null;
    let outcome: "early" | "miss" | "error" | "ok";
    if (!shown || (rt !== null && rt < MIN_RT)) outcome = "early";
    else if (!hit) outcome = "miss";
    else if (kind === "choice" && hit.key !== (side === "left" ? "f" : "j")) outcome = "error";
    else outcome = "ok";

    if (outcome !== "ok" || feedback) {
      const text =
        outcome === "early"
          ? "Too soon: wait for the circle"
          : outcome === "miss"
            ? "Missed: respond within 2 seconds"
            : outcome === "error"
              ? `Wrong key: that was the ${side} side`
              : `${Math.round(rt as number)} ms`;
      const t = await run.paint(() => {
        dot(null);
        message(text, outcome === "ok" ? "#86efac" : "#fca5a5", 22);
      });
      await run.paintAfter(t, outcome === "ok" ? 700 : 1100, () => message(""));
    } else {
      await run.paint(() => dot(null));
    }
    await run.wait(randInt(300, 600));
    return { outcome, rt };
  }

  async function runBlock(run: Run, kind: Kind, practice: number): Promise<Block> {
    setKindNow(kind);
    const intro =
      kind === "simple"
        ? "Simple task: press Space as soon as the circle appears. Press Space to begin."
        : "Choice task: F if the circle is on the left, J if on the right. Press Space to begin.";
    await run.paint(() => {
      dot(null);
      message(intro, STAGE_FG, 18);
    });
    await run.listen(["space"]).done;
    await run.paint(() => message(""));
    await run.wait(600);

    const sides = (n: number): Side[] =>
      kind === "simple" ? Array<Side>(n).fill("centre") : shuffle([...Array<Side>(n / 2).fill("left"), ...Array<Side>(n / 2).fill("right")]);

    for (const [i, side] of sides(practice).entries()) {
      setLabel(`${kind === "simple" ? "Simple" : "Choice"} practice ${i + 1} of ${practice}`);
      let o = await trial(run, kind, side, true);
      while (o.outcome === "early") o = await trial(run, kind, side, true);
    }

    const block: Block = { rts: [], misses: 0, errors: 0, falseStarts: 0, n: 0 };
    const order = sides(N_MAIN);
    for (let i = 0; i < order.length; i++) {
      setLabel(`${kind === "simple" ? "Simple" : "Choice"} trial ${i + 1} of ${N_MAIN}`);
      const o = await trial(run, kind, order[i], false);
      if (o.outcome === "early") {
        // A false start is repeated, so every block ends with the same number of real trials.
        block.falseStarts++;
        i--;
        continue;
      }
      block.n++;
      if (o.outcome === "miss") block.misses++;
      else if (o.outcome === "error") block.errors++;
      else block.rts.push(o.rt as number);
    }
    return block;
  }

  async function begin(which: "both" | Kind, practice: boolean) {
    const run = start();
    setResult(null);
    setPhase("running");
    focusStage(stageRef.current);
    try {
      const data: RtData = { v: 1 };
      if (which !== "choice") {
        const b = await runBlock(run, "simple", practice ? 3 : 0);
        data.simple = { mean: mean(b.rts), median: median(b.rts), sd: sd(b.rts), n: b.rts.length, falseStarts: b.falseStarts, rts: b.rts.map(Math.round) };
      }
      if (which !== "simple") {
        const b = await runBlock(run, "choice", practice ? 4 : 0);
        data.choice = {
          mean: mean(b.rts),
          median: median(b.rts),
          sd: sd(b.rts),
          n: b.rts.length,
          acc: b.rts.length / Math.max(1, b.n),
          falseStarts: b.falseStarts,
          rts: b.rts.map(Math.round),
        };
      }
      if (data.simple && data.choice) data.donders = data.choice.median - data.simple.median;
      await run.paint(() => {
        dot(null);
        message("Done", STAGE_FG, 28);
      });
      setResult(data);
      setPhase("done");
      await save(data);
    } catch (e) {
      if (!(e instanceof Cancelled)) throw e;
    }
  }

  function abort() {
    stop();
    dot(null);
    message("");
    setPhase("intro");
  }

  const r = result;
  const top = r ? Math.max(500, Math.ceil(Math.max(r.simple?.mean ?? 0, r.choice?.mean ?? 0) / 100) * 100 + 100) : 500;

  return (
    <div className="space-y-6">
      <Intro>
        <p>
          In 1868 the Dutch physiologist F. C. Donders compared a <strong>simple</strong> reaction (one signal, one response)
          with a <strong>choice</strong> reaction (two signals, each with its own response). The choice task needs everything
          the simple task needs plus a decision, so he argued that subtracting one time from the other estimates how long
          the decision takes. This is the <em>subtraction method</em>, an early attempt to time a mental step.
        </p>
        <p>
          Simple task: a circle appears in the middle after an unpredictable wait of 1 to 3 seconds; press <Kbd>Space</Kbd>{" "}
          as soon as you see it. Choice task: the circle appears on the left or right; press <Kbd>F</Kbd> for left or{" "}
          <Kbd>J</Kbd> for right. Each task has a few practice trials and then 20 trials. Pressing before the circle (or
          within 100 ms of it, faster than a real reaction) counts as a false start and the trial is repeated.
        </p>
        <Caveat>
          Your keyboard, screen and browser add a delay of their own, often tens of milliseconds and different on every
          device, so the absolute numbers here run slower than lab measurements. The difference between the two tasks is
          less affected, because both carry the same delay.
        </Caveat>
      </Intro>

      <Card>
        <Stage stageRef={stageRef} label="Reaction time stimulus area" height={260}>
          <div ref={msgRef} className="max-w-md px-6 text-center" />
          <div
            ref={dotRef}
            className="absolute top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ display: "none", background: "#facc15" }}
          />
          {phase === "intro" && <p className="absolute text-base opacity-80">Press a start button below.</p>}
        </Stage>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted" aria-live="polite">
            {phase === "running" ? label : phase === "done" ? "Finished." : "Ready."}
          </p>
          {phase === "running" && (
            <div className="flex gap-2">
              {(kindNow === "simple" ? [["space", "Space"]] : [["f", "F (left)"], ["j", "J (right)"]]).map(([k, text]) => (
                <button
                  key={k}
                  type="button"
                  tabIndex={-1}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    press(k, eventTime(e));
                  }}
                  className="rounded-lg border border-line px-4 py-2 text-sm"
                >
                  {text}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {phase !== "running" ? (
            <>
              <Btn onClick={() => begin("both", true)}>Run both tasks</Btn>
              <Btn kind="secondary" onClick={() => begin("simple", true)}>
                Simple only
              </Btn>
              <Btn kind="secondary" onClick={() => begin("choice", true)}>
                Choice only
              </Btn>
            </>
          ) : (
            <Btn kind="secondary" onClick={abort}>
              Stop
            </Btn>
          )}
        </div>
      </Card>

      {r && (
        <Card title="Your result">
          <div className="grid gap-3 sm:grid-cols-3">
            {r.simple && (
              <Stat
                label="Simple: median RT"
                value={ms(r.simple.median)}
                note={`mean ${ms(r.simple.mean)} · SD ${ms(r.simple.sd)} · ${r.simple.falseStarts} false starts`}
              />
            )}
            {r.choice && (
              <Stat
                label="Choice: median RT"
                value={ms(r.choice.median)}
                note={`mean ${ms(r.choice.mean)} · ${pc(r.choice.acc)} correct · ${r.choice.falseStarts} false starts`}
              />
            )}
            {r.donders !== undefined && (
              <Stat label="Choice minus simple" value={ms(r.donders)} note="Donders' estimate of decision time (medians)" />
            )}
          </div>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <BarChart
              label="Mean reaction time per task, with the Woods et al. 2015 average for simple reaction time"
              bars={[
                ...(r.simple ? [{ label: "Simple", value: r.simple.mean, color: C.a }] : []),
                ...(r.choice ? [{ label: "Choice", value: r.choice.mean, color: C.b }] : []),
              ]}
              max={top}
              unit={(v) => `${Math.round(v)}`}
              refs={[{ value: 231, label: "Woods 2015 simple mean ≈ 231 ms" }]}
            />
            <Histogram
              label="Distribution of your reaction times"
              series={[
                ...(r.simple ? [{ name: "Simple", values: r.simple.rts, color: C.a }] : []),
                ...(r.choice ? [{ name: "Choice", values: r.choice.rts, color: C.b }] : []),
              ]}
              min={100}
              max={900}
            />
          </div>
          <p className="mt-3 text-sm text-muted">
            Reaction time distributions are usually skewed: most responses bunch together with a tail of slow ones, which is
            why the median is the steadier summary. Only correct responses count.
          </p>
          <div className="mt-2">
            <SaveNote state={saveState} />
          </div>
        </Card>
      )}

      <Typical
        sources={[
          {
            text: "Woods, Wyma, Yund, Herron and Reed (2015). Factors influencing the latency of simple reaction time. Frontiers in Human Neuroscience 9.",
            doi: "10.3389/fnhum.2015.00131",
          },
          { text: "Donders (1868). Die Schnelligkeit psychischer Processe. Archiv für Anatomie, Physiologie und wissenschaftliche Medicin, 657-681." },
          { text: "Course library: Module 1, lesson w1-l1 (What is psychology?)." },
        ]}
      >
        <p>
          <strong>Simple reaction time.</strong> In a community sample of 1,469 adults aged 18 to 65, Woods and colleagues
          (2015) found a mean simple visual reaction time of about <strong>231 ms</strong> (about 213 ms after correcting for
          their hardware delay), rising by about 0.55 ms per year of age, with no effect of sex or education. Expect a
          browser on a home computer to come out slower than that.
        </p>
        <p>
          <strong>Choice reaction time.</strong> Choice reactions are slower than simple ones: that difference is what
          Donders&apos; method is built on. The library holds no modern typical figure for a two-choice task, so no number
          is shown for it here.
        </p>
        <p className="text-sm text-muted">
          A caution about the subtraction method: it assumes that adding a decision leaves every other stage unchanged.
          Two reaction times alone cannot check that assumption, so treat your difference score as a rough illustration of
          the idea that mental steps take measurable time.
        </p>
      </Typical>

      <PastAttempts
        results={results}
        status={status}
        columns={[
          { label: "Simple (median)", cell: (d) => (d.simple ? ms(d.simple.median) : "–") },
          { label: "Choice (median)", cell: (d) => (d.choice ? ms(d.choice.median) : "–") },
          { label: "Difference", cell: (d) => (d.donders !== undefined ? ms(d.donders) : "–") },
          { label: "Choice accuracy", cell: (d) => (d.choice ? pc(d.choice.acc) : "–") },
        ]}
      />
    </div>
  );
}

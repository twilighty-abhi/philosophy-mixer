"use client";

import { useRef, useState } from "react";
import { C } from "@/components/viz/shared";
import {
  BarChart,
  Btn,
  Cancelled,
  Caveat,
  Card,
  focusStage,
  Intro,
  Kbd,
  PastAttempts,
  randInt,
  SaveNote,
  Stage,
  STAGE_FG,
  Stat,
  Typical,
  useLabResults,
  useRun,
  type Run,
} from "./kit";

type Mode = "plain" | "chunked";
type SpanData = { v: 1; mode: Mode; span: number; trials: [number, number][] };

const ON = 800;
const OFF = 200;
const GROUP_PAUSE = 700;
const START = 3;
const MAX = 15;

function makeSequence(len: number): number[] {
  const out: number[] = [];
  while (out.length < len) {
    const d = randInt(0, 9);
    if (d !== out[out.length - 1]) out.push(d);
  }
  return out;
}

/** Group sizes for chunked presentation: threes, with a leftover single folded into the last group (10 → 3-3-4). */
function groupsOf(len: number): number[] {
  const g = Array<number>(Math.floor(len / 3)).fill(3);
  const rest = len % 3;
  if (rest === 1 && g.length) g[g.length - 1] = 4;
  else if (rest) g.push(rest);
  return g;
}

export function DigitSpanLab() {
  const { results, status, saveState, save } = useLabResults<SpanData>("digit-span");
  const [phase, setPhase] = useState<"intro" | "running" | "recall" | "done">("intro");
  const [label, setLabel] = useState("");
  const [result, setResult] = useState<SpanData | null>(null);
  const [answer, setAnswer] = useState("");
  const stageRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const submitRef = useRef<((s: string) => void) | null>(null);
  const { start, stop } = useRun();

  function message(text: string, size = 22) {
    const box = boxRef.current;
    if (!box) return;
    const p = document.createElement("p");
    p.textContent = text;
    p.style.fontSize = `${size}px`;
    p.style.color = STAGE_FG;
    p.style.textAlign = "center";
    box.replaceChildren(p);
  }

  /** Lays out the display for one sequence and returns a function that shows digit i (or nothing). */
  function layout(seq: number[], mode: Mode): (i: number | null) => void {
    const box = boxRef.current;
    if (!box) return () => {};
    if (mode === "plain") {
      const d = document.createElement("div");
      d.style.fontSize = "96px";
      d.style.fontWeight = "700";
      d.style.fontVariantNumeric = "tabular-nums";
      d.style.color = STAGE_FG;
      box.replaceChildren(d);
      return (i) => {
        d.textContent = i === null ? "" : String(seq[i]);
      };
    }
    const row = document.createElement("div");
    row.style.display = "flex";
    row.style.gap = "28px";
    const slots: HTMLSpanElement[] = [];
    for (const size of groupsOf(seq.length)) {
      const g = document.createElement("div");
      g.style.display = "flex";
      g.style.gap = "6px";
      for (let k = 0; k < size; k++) {
        const s = document.createElement("span");
        s.style.display = "inline-block";
        s.style.width = "34px";
        s.style.textAlign = "center";
        s.style.fontSize = "48px";
        s.style.fontWeight = "700";
        s.style.color = STAGE_FG;
        s.style.borderBottom = `2px solid ${STAGE_FG}55`;
        s.style.height = "60px";
        slots.push(s);
        g.appendChild(s);
      }
      row.appendChild(g);
    }
    box.replaceChildren(row);
    return (i) => {
      slots.forEach((s, k) => (s.textContent = k === i ? String(seq[k]) : ""));
    };
  }

  async function present(run: Run, seq: number[], mode: Mode) {
    let t = await run.paint(() => message("Get ready", 20));
    t = await run.paintAfter(t, 700, () => message(""));
    const show = layout(seq, mode);
    t = await run.paintAfter(t, 300);
    const bounds = new Set<number>();
    let acc = 0;
    for (const size of groupsOf(seq.length)) bounds.add((acc += size));
    for (let i = 0; i < seq.length; i++) {
      const gap = i === 0 ? 0 : mode === "chunked" && bounds.has(i) ? OFF + GROUP_PAUSE : OFF;
      t = await run.paintAfter(t, gap, () => show(i));
      t = await run.paintAfter(t, ON, () => show(null));
    }
    await run.paintAfter(t, 300, () => message("Type the digits in order, then press Enter", 18));
  }

  async function ask(run: Run): Promise<string> {
    setAnswer("");
    setPhase("recall");
    const typed = await run.external<string>((resolve) => {
      submitRef.current = resolve;
    });
    submitRef.current = null;
    setPhase("running");
    focusStage(stageRef.current);
    return typed.replace(/\D/g, "");
  }

  async function begin(mode: Mode, practice: boolean) {
    const run = start();
    setResult(null);
    setPhase("running");
    focusStage(stageRef.current);
    try {
      if (practice) {
        setLabel("Practice: 3 digits");
        const seq = makeSequence(3);
        await present(run, seq, mode);
        const typed = await ask(run);
        const t = await run.paint(() => message(typed === seq.join("") ? "Correct. The real test starts now." : `It was ${seq.join(" ")}. The real test starts now.`, 20));
        await run.paintAfter(t, 1800);
      }
      const trials: [number, number][] = [];
      let longest = 0;
      for (let len = START; len <= MAX; len++) {
        let right = 0;
        for (let k = 0; k < 2; k++) {
          setLabel(`${len} digits, try ${k + 1} of 2`);
          const seq = makeSequence(len);
          await present(run, seq, mode);
          const typed = await ask(run);
          const ok = typed === seq.join("");
          trials.push([len, ok ? 1 : 0]);
          if (ok) right++;
          const t = await run.paint(() => message(ok ? "Correct" : `It was ${seq.join(" ")}`, 22));
          await run.paintAfter(t, ok ? 700 : 1500, () => message(""));
        }
        if (right === 0) break;
        longest = len;
      }
      const data: SpanData = { v: 1, mode, span: longest, trials };
      message(`Your span: ${longest}`, 28);
      setResult(data);
      setPhase("done");
      await save(data);
    } catch (e) {
      if (!(e instanceof Cancelled)) throw e;
    }
  }

  function abort() {
    stop();
    message("");
    setPhase("intro");
  }

  const latest = (mode: Mode) => {
    if (result?.mode === mode) return result.span;
    return results.find((r) => r.data.mode === mode)?.data.span;
  };
  const plain = latest("plain");
  const chunked = latest("chunked");

  return (
    <div className="space-y-6">
      <Intro>
        <p>
          <strong>Digit span</strong> is the longest string of digits you can repeat back in order straight after hearing or
          seeing it. It is one of the oldest measures of short-term memory, the small amount of information you can hold in
          mind for a few seconds.
        </p>
        <p>
          Digits appear one at a time, one per second. When the sequence ends, type it and press <Kbd>Enter</Kbd>. You start
          with 3 digits and get two tries at each length; if you get at least one right the length goes up by one. The test
          stops when you miss both tries at a length, and your span is the longest length you got right.
        </p>
        <p>
          Run it twice: once <strong>plain</strong>, and once <strong>grouped</strong>, where the digits come in groups of
          three (like a phone number) with a short pause and a visible gap between groups. Comparing the two shows how
          grouping, a simple form of chunking, changes what you can hold.
        </p>
        <Caveat>Spans also rise with practice on the task itself, so the order in which you run the two versions matters.</Caveat>
      </Intro>

      <Card>
        <Stage stageRef={stageRef} label="Digit display" height={220}>
          <div ref={boxRef} className="flex items-center justify-center" />
          {phase === "intro" && <p className="absolute text-base opacity-80">Press a start button below.</p>}
        </Stage>
        <p className="mt-3 text-sm text-muted" aria-live="polite">
          {phase === "running" || phase === "recall" ? label : phase === "done" ? "Finished." : "Ready."}
        </p>
        {phase === "recall" && (
          <form
            className="mt-3 flex flex-wrap items-center gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              submitRef.current?.(answer);
            }}
          >
            <label className="text-sm" htmlFor="span-answer">
              Digits in order
            </label>
            <input
              id="span-answer"
              autoFocus
              autoComplete="off"
              inputMode="numeric"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-56 rounded-lg border border-line bg-background px-3 py-2 font-mono text-lg tracking-widest"
            />
            <Btn type="submit">Submit</Btn>
          </form>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {phase === "intro" || phase === "done" ? (
            <>
              <Btn onClick={() => begin("plain", true)}>Plain</Btn>
              <Btn onClick={() => begin("chunked", true)}>Grouped in threes</Btn>
            </>
          ) : (
            <Btn kind="secondary" onClick={abort}>
              Stop
            </Btn>
          )}
        </div>
      </Card>

      {(result || plain !== undefined || chunked !== undefined) && (
        <Card title="Your result">
          <div className="grid gap-3 sm:grid-cols-3">
            {result && <Stat label={`This run (${result.mode === "plain" ? "plain" : "grouped"})`} value={result.span} note="digits" />}
            <Stat label="Latest plain span" value={plain ?? "–"} />
            <Stat label="Latest grouped span" value={chunked ?? "–"} />
          </div>
          {plain !== undefined && chunked !== undefined && (
            <div className="mt-4">
              <BarChart
                label={`Latest span: plain ${plain}, grouped ${chunked}, with Miller's seven plus or minus two marked`}
                bars={[
                  { label: "Plain", value: plain, color: C.a },
                  { label: "Grouped", value: chunked, color: C.b },
                ]}
                max={12}
                refs={[
                  { value: 7, label: "Miller 1956: about 7" },
                  { value: 4, label: "Cowan 2001: about 4 chunks" },
                ]}
              />
              <p className="mt-2 text-sm text-muted">
                {chunked > plain
                  ? "Grouping raised your span, the direction chunking predicts."
                  : chunked === plain
                    ? "Grouping made no difference this time."
                    : "Grouping did not help this time. One run of each is a small sample; a run that comes second also benefits from practice."}
              </p>
            </div>
          )}
          {result && (
            <p className="mt-3 text-sm text-muted">
              Trials: {result.trials.map(([len, ok]) => `${len}${ok ? "✓" : "✗"}`).join(" ")}
            </p>
          )}
          <div className="mt-2">
            <SaveNote state={saveState} />
          </div>
        </Card>
      )}

      <Typical
        sources={[
          { text: "Miller (1956). The magical number seven, plus or minus two. Psychological Review 63(2).", doi: "10.1037/h0043158" },
          { text: "Cowan (2001). The magical number 4 in short-term memory. Behavioral and Brain Sciences 24(1).", doi: "10.1017/S0140525X01003922" },
          { text: "Course library: Module 3, lesson w2-l1 (short-term memory); replication file entry millers-magic-seven (status: mixed)." },
        ]}
      >
        <p>
          <strong>Miller (1956)</strong> noted that across many tasks people hold about <strong>seven, plus or minus two</strong>,
          items, and stressed that the unit is a <em>chunk</em>, a meaningful group. Miller himself called seven a rough
          estimate.
        </p>
        <p>
          <strong>Cowan (2001)</strong> argued that when rehearsal and chunking are blocked, the limit is about{" "}
          <strong>3 to 5 chunks</strong>, averaging about 4. The two figures measure different things: Miller&apos;s includes
          the strategies people use, Cowan&apos;s tries to measure the raw limit. This lab lets you rehearse silently, so
          Miller&apos;s range is the fairer comparison for your plain span. The replication file marks the &quot;seven&quot;
          claim as <strong>mixed</strong>: the limit is real, the exact number is revised downward.
        </p>
        <p>
          The library has no figure for how much grouped presentation raises digit span, so none is given. The prediction
          from chunking is only the direction: if the groups become units, you should hold more digits.
        </p>
      </Typical>

      <PastAttempts
        results={results}
        status={status}
        columns={[
          { label: "Version", cell: (d) => (d.mode === "plain" ? "Plain" : "Grouped") },
          { label: "Span", cell: (d) => d.span },
          { label: "Trials", cell: (d) => d.trials.length },
        ]}
      />
    </div>
  );
}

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
  Intro,
  Kbd,
  median,
  PastAttempts,
  randInt,
  SaveNote,
  shuffle,
  Stat,
  Typical,
  useLabResults,
  useRun,
  type Run,
} from "./kit";

const COLS = 5;
const ROWS = 4;
const CW = 120;
const CH = 100;
const W = COLS * CW;
const H = ROWS * CH;
const SCENE_MS = 240;
const BLANK_MS = 80;
const LIMIT_MS = 60000;
const PALETTE = ["#ef4444", "#3b82f6", "#22c55e", "#eab308", "#a855f7", "#f97316", "#e5e7eb"];
const SHAPES = ["circle", "square", "triangle", "diamond"] as const;

type Item = { cell: number; shape: (typeof SHAPES)[number]; color: string; x: number; y: number; r: number };
type Scene = { a: Item[]; b: Item[]; target: number; change: "colour" | "presence" };
type Cond = "flicker" | "none";
type TrialResult = { cond: Cond; found: boolean; time: number; wrong: number; change: Scene["change"] };
type CbData = {
  v: 1;
  flicker: { median: number; found: number; n: number };
  none: { median: number; found: number; n: number };
  trials: TrialResult[];
};

function makeScene(): Scene {
  const cells = shuffle(Array.from({ length: COLS * ROWS }, (_, i) => i)).slice(0, 14);
  const a: Item[] = cells.map((cell) => ({
    cell,
    shape: SHAPES[randInt(0, SHAPES.length - 1)],
    color: PALETTE[randInt(0, PALETTE.length - 1)],
    x: (cell % COLS) * CW + CW / 2 + randInt(-18, 18),
    y: Math.floor(cell / COLS) * CH + CH / 2 + randInt(-14, 14),
    r: randInt(20, 30),
  }));
  const ti = randInt(0, a.length - 1);
  const change: Scene["change"] = Math.random() < 0.5 ? "colour" : "presence";
  const b =
    change === "presence"
      ? a.filter((_, i) => i !== ti)
      : a.map((it, i) => (i === ti ? { ...it, color: shuffle(PALETTE.filter((c) => c !== it.color))[0] } : it));
  return { a, b, target: a[ti].cell, change };
}

function Shape({ it }: { it: Item }) {
  const { x, y, r, color } = it;
  if (it.shape === "circle") return <circle cx={x} cy={y} r={r} fill={color} />;
  if (it.shape === "square") return <rect x={x - r * 0.85} y={y - r * 0.85} width={r * 1.7} height={r * 1.7} fill={color} rx="3" />;
  if (it.shape === "triangle") return <polygon points={`${x},${y - r} ${x + r},${y + r * 0.8} ${x - r},${y + r * 0.8}`} fill={color} />;
  return <polygon points={`${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`} fill={color} />;
}

const ARROWS: Record<string, number> = { arrowleft: -1, arrowright: 1, arrowup: -COLS, arrowdown: COLS };

export function ChangeBlindnessLab() {
  const { results, status, saveState, save } = useLabResults<CbData>("change-blindness");
  const [phase, setPhase] = useState<"intro" | "running" | "done">("intro");
  const [label, setLabel] = useState("");
  const [scene, setScene] = useState<Scene | null>(null);
  const [cursor, setCursor] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);
  const [note, setNote] = useState("");
  const [result, setResult] = useState<CbData | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const aRef = useRef<SVGGElement>(null);
  const bRef = useRef<SVGGElement>(null);
  const blankRef = useRef<SVGRectElement>(null);
  const { start, press, stop } = useRun();

  function view(which: "a" | "b" | "blank" | "none") {
    aRef.current?.setAttribute("display", which === "a" ? "inline" : "none");
    bRef.current?.setAttribute("display", which === "b" ? "inline" : "none");
    blankRef.current?.setAttribute("display", which === "blank" ? "inline" : "none");
  }

  /** Alternates the two scenes until Space or the time limit. Returns the flicker time used. */
  async function flicker(run: Run, cond: Cond, budget: number): Promise<{ pressed: boolean; used: number }> {
    const w = run.listen(["space", "pressed"]);
    const steps: ("a" | "b" | "blank")[] = cond === "flicker" ? ["a", "blank", "b", "blank"] : ["a", "b"];
    const durs = cond === "flicker" ? [SCENE_MS, BLANK_MS, SCENE_MS, BLANK_MS] : [SCENE_MS, SCENE_MS];
    let k = 0;
    const t0 = await run.paint(() => view(steps[0]));
    let t = t0;
    while (!w.hit && t - t0 < budget) {
      const next = (k + 1) % steps.length;
      t = await run.paintAfter(t, durs[k], () => view(steps[next]), () => w.hit !== null);
      if (!w.hit) k = next;
    }
    if (!w.hit) {
      w.cancel();
      return { pressed: false, used: budget };
    }
    return { pressed: true, used: Math.min(budget, Math.max(0, w.hit.t - t0)) };
  }

  /** Lets the learner point at the change with arrows and Enter, or a click. Resolves the chosen cell, or null for Escape. */
  async function choose(run: Run): Promise<number | null> {
    let c = Math.floor((ROWS / 2) * COLS) + Math.floor(COLS / 2);
    setCursor(c);
    const cellKeys = Array.from({ length: COLS * ROWS }, (_, i) => `cell:${i}`);
    for (;;) {
      const hit = await run.listen([...Object.keys(ARROWS), "enter", "space", "escape", ...cellKeys]).done;
      if (!hit) continue;
      if (hit.key.startsWith("cell:")) {
        setCursor(null);
        return Number(hit.key.slice(5));
      }
      if (hit.key === "enter" || hit.key === "space") {
        setCursor(null);
        return c;
      }
      if (hit.key === "escape") {
        setCursor(null);
        return null;
      }
      const d = ARROWS[hit.key];
      const col = c % COLS;
      if ((d === -1 && col === 0) || (d === 1 && col === COLS - 1)) continue;
      const n = c + d;
      if (n >= 0 && n < COLS * ROWS) c = n;
      setCursor(c);
    }
  }

  async function trial(run: Run, cond: Cond): Promise<TrialResult> {
    const sc = makeScene();
    setScene(sc);
    setReveal(false);
    // Let React commit the new scene before the loop starts toggling it.
    await run.frame();
    await run.frame();
    let used = 0;
    let wrong = 0;
    for (;;) {
      setNote(cond === "flicker" ? "Scenes alternating with a blank. Press Space when you see the change." : "Scenes alternating with no blank. Press Space when you see the change.");
      const f = await flicker(run, cond, LIMIT_MS - used);
      used += f.used;
      view("a");
      if (!f.pressed) {
        setNote("Time is up. The change is outlined.");
        setReveal(true);
        await run.wait(2500);
        return { cond, found: false, time: LIMIT_MS, wrong, change: sc.change };
      }
      setNote("Where was the change? Arrow keys and Enter, or click the spot. Escape to keep looking.");
      const cell = await choose(run);
      if (cell === sc.target) {
        setNote(`Found in ${(used / 1000).toFixed(1)} s.`);
        setReveal(true);
        await run.wait(1500);
        return { cond, found: true, time: used, wrong, change: sc.change };
      }
      if (cell !== null) {
        wrong++;
        setNote("Not there. Keep looking.");
        await run.wait(900);
      }
    }
  }

  async function begin(practice: boolean) {
    const run = start();
    setResult(null);
    setPhase("running");
    focusStage(stageRef.current);
    try {
      if (practice) {
        setLabel("Practice (no blank, so the change should be easy)");
        await trial(run, "none");
      }
      const order = shuffle<Cond>(["flicker", "flicker", "flicker", "flicker", "flicker", "none", "none", "none"]);
      const done: TrialResult[] = [];
      for (let i = 0; i < order.length; i++) {
        setLabel(`Scene ${i + 1} of ${order.length}`);
        view("none");
        setScene(null);
        setNote("Press Space for the next scene.");
        await run.listen(["space", "pressed"]).done;
        done.push(await trial(run, order[i]));
      }
      const sum = (c: Cond) => {
        const set = done.filter((d) => d.cond === c);
        return { median: median(set.map((d) => d.time)), found: set.filter((d) => d.found).length, n: set.length };
      };
      const data: CbData = { v: 1, flicker: sum("flicker"), none: sum("none"), trials: done.map((d) => ({ ...d, time: Math.round(d.time) })) };
      setScene(null);
      setNote("");
      setResult(data);
      setPhase("done");
      await save(data);
    } catch (e) {
      if (!(e instanceof Cancelled)) throw e;
    }
  }

  function abort() {
    stop();
    setScene(null);
    setCursor(null);
    setNote("");
    setPhase("intro");
  }

  const r = result;
  const sec = (v: number) => (Number.isFinite(v) ? `${(v / 1000).toFixed(1)} s` : "–");
  const targetItem = scene ? scene.a.find((it) => it.cell === scene.target) : undefined;

  return (
    <div className="space-y-6">
      <Intro>
        <p>
          <strong>Change blindness</strong> is failing to notice a large change in a scene when it happens during a
          disruption such as an eye movement, a blink, a film cut or a flicker. In the <em>flicker task</em> a scene and a
          changed copy of it alternate, with a brief blank between them. The blank removes the flash of motion that would
          normally pull your attention straight to the change, so you have to search item by item.
        </p>
        <p>
          Each scene holds 14 shapes. In the changed copy one shape either changes colour or disappears. Here each scene
          shows for {SCENE_MS} ms with a {BLANK_MS} ms blank between. Press <Kbd>Space</Kbd> as soon as you see the change,
          then point to it with the arrow keys and <Kbd>Enter</Kbd> (or click it). There are 8 scenes: 5 with the blank and
          3 control scenes without it. Each scene stops after 60 seconds.
        </p>
        <p>The measure is the flicker time before you found the change. Time spent pointing does not count.</p>
        <Caveat>Shapes on a grid are much simpler than the photographs used in research, so your times will not match published ones.</Caveat>
      </Intro>

      <Card>
        <div
          ref={stageRef}
          tabIndex={-1}
          aria-label="Change blindness scene"
          className="relative overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-accent"
          style={{ background: "#16181c" }}
        >
          <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={scene ? "A scene of coloured shapes" : "Empty scene area"}>
            <rect width={W} height={H} fill="#16181c" />
            {scene && (
              <>
                <g ref={aRef} display="none">
                  {scene.a.map((it) => (
                    <Shape key={it.cell} it={it} />
                  ))}
                </g>
                <g ref={bRef} display="none">
                  {scene.b.map((it) => (
                    <Shape key={it.cell} it={it} />
                  ))}
                </g>
              </>
            )}
            <rect ref={blankRef} width={W} height={H} fill="#5f636b" display="none" />
            {cursor !== null && (
              <rect
                x={(cursor % COLS) * CW + 3}
                y={Math.floor(cursor / COLS) * CH + 3}
                width={CW - 6}
                height={CH - 6}
                fill="none"
                stroke="#facc15"
                strokeWidth="3"
                rx="6"
              />
            )}
            {cursor !== null &&
              Array.from({ length: COLS * ROWS }, (_, i) => (
                <rect
                  key={i}
                  x={(i % COLS) * CW}
                  y={Math.floor(i / COLS) * CH}
                  width={CW}
                  height={CH}
                  fill="transparent"
                  className="cursor-pointer"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    press(`cell:${i}`, eventTime(e));
                  }}
                />
              ))}
            {reveal && targetItem && (
              <circle cx={targetItem.x} cy={targetItem.y} r={targetItem.r + 14} fill="none" stroke="#facc15" strokeWidth="4" strokeDasharray="6 4" />
            )}
            {phase === "intro" && (
              <text x={W / 2} y={H / 2} textAnchor="middle" fontSize="18" fill="#e8e6e1" opacity="0.8">
                Press a start button below.
              </text>
            )}
          </svg>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted" aria-live="polite">
            {phase === "running" ? `${label}. ${note}` : phase === "done" ? "Finished." : "Ready."}
          </p>
          {phase === "running" && cursor === null && (
            <button
              type="button"
              tabIndex={-1}
              onPointerDown={(e) => {
                e.preventDefault();
                press("pressed", eventTime(e));
              }}
              className="rounded-lg border border-line px-4 py-2 text-sm"
            >
              I see it (Space)
            </button>
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {phase !== "running" ? (
            <>
              <Btn onClick={() => begin(true)}>Start with practice</Btn>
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

      {r && (
        <Card title="Your result">
          <div className="grid gap-3 sm:grid-cols-2">
            <Stat label="With a blank: median time to find" value={sec(r.flicker.median)} note={`${r.flicker.found} of ${r.flicker.n} found within 60 s`} />
            <Stat label="No blank: median time to find" value={sec(r.none.median)} note={`${r.none.found} of ${r.none.n} found within 60 s`} />
          </div>
          <div className="mt-4">
            <BarChart
              label={`Median time to find the change: with blank ${sec(r.flicker.median)}, without ${sec(r.none.median)}`}
              bars={[
                { label: "With blank", value: r.flicker.median / 1000, color: C.b, text: sec(r.flicker.median) },
                { label: "No blank", value: r.none.median / 1000, color: C.a, text: sec(r.none.median) },
              ]}
              max={Math.max(5, Math.ceil(Math.max(r.flicker.median || 0, r.none.median || 0) / 5000) * 5)}
              unit={(v) => `${v.toFixed(0)} s`}
            />
          </div>
          <p className="mt-3 text-sm text-muted">
            Each scene: {r.trials.map((t) => `${t.cond === "flicker" ? "blank" : "none"} ${t.found ? sec(t.time) : "not found"}`).join(" · ")}.
            Scenes not found count as 60 s.
          </p>
          <div className="mt-2">
            <SaveNote state={saveState} />
          </div>
        </Card>
      )}

      <Typical
        sources={[
          {
            text: "Rensink, O'Regan and Clark (1997). To see or not to see: the need for attention to perceive changes in scenes. Psychological Science 8(5).",
            doi: "10.1111/j.1467-9280.1997.tb00427.x",
          },
          { text: "Simons and Rensink (2005). Change blindness: past, present, and future. Trends in Cognitive Sciences 9(1).", doi: "10.1016/j.tics.2004.11.006" },
          { text: "Simons and Levin (1998). Failure to detect changes to people during a real-world interaction. Psychonomic Bulletin and Review 5(4).", doi: "10.3758/BF03208840" },
          { text: "Course library: Module 3, lesson w1-l2; replication file entry change-blindness (status: replicated, review evidence)." },
        ]}
      >
        <p>
          In Rensink and colleagues&apos; flicker task, even large changes can take <strong>many seconds</strong> to find
          unless attention happens to land on the changing item; without the blank, the change is easy to see. Their
          conclusion was that seeing a change needs attention on the thing that changes. The library does not hold their
          detection times, so no typical number is shown: the prediction to check is that your scenes with a blank take
          clearly longer than the ones without.
        </p>
        <p>
          The effect is robust across many methods (Simons and Rensink 2005, a review; it gives no pooled effect size). It
          also happens outside the lab: in Simons and Levin&apos;s 1998 field study, a stranger asking for directions was
          swapped for a different person while a door was carried between them, and only 7 of 15 pedestrians noticed in the
          first experiment.
        </p>
      </Typical>

      <PastAttempts
        results={results}
        status={status}
        columns={[
          { label: "With blank (median)", cell: (d) => sec(d.flicker.median) },
          { label: "No blank (median)", cell: (d) => sec(d.none.median) },
          { label: "Found", cell: (d) => `${d.flicker.found + d.none.found} of ${d.flicker.n + d.none.n}` },
        ]}
      />
    </div>
  );
}

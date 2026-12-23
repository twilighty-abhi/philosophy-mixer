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
  mean,
  PastAttempts,
  randInt,
  SaveNote,
  shuffle,
  STAGE_BG,
  STAGE_FG,
  Stat,
  Typical,
  useLabResults,
  useRun,
} from "./kit";

type Fins = "in" | "out" | "none";
type TrialType = "adjust-in" | "adjust-out" | "control";
type Trial = { type: TrialType; std: number; startLen: number; adjustTop: boolean; offTop: number; offBottom: number };
type Done = { type: TrialType; std: number; adj: number; errorPct: number };
type MlData = { v: 1; illusionPct: number; inPct: number; outPct: number; controlAbsPct: number; trials: Done[] };

const W = 640;
const H = 300;
const FIN = 28;
const ANGLE = (36 * Math.PI) / 180;
const ADJUST_KEYS = ["arrowleft", "arrowright", "arrowup", "arrowdown", "shift+arrowleft", "shift+arrowright", "shift+arrowup", "shift+arrowdown", "enter", "confirm"];

function Figure({ cx, y, len, fins, color = STAGE_FG }: { cx: number; y: number; len: number; fins: Fins; color?: string }) {
  const x0 = cx - len / 2;
  const x1 = cx + len / 2;
  const dx = FIN * Math.cos(ANGLE);
  const dy = FIN * Math.sin(ANGLE);
  // "in": arrowheads, fins fold back over the shaft (<-->). "out": tails, fins point away (>--<).
  const s = fins === "in" ? 1 : -1;
  return (
    <g stroke={color} strokeWidth="3" strokeLinecap="round">
      <line x1={x0} x2={x1} y1={y} y2={y} />
      {fins !== "none" && (
        <>
          <line x1={x0} y1={y} x2={x0 + s * dx} y2={y - dy} />
          <line x1={x0} y1={y} x2={x0 + s * dx} y2={y + dy} />
          <line x1={x1} y1={y} x2={x1 - s * dx} y2={y - dy} />
          <line x1={x1} y1={y} x2={x1 - s * dx} y2={y + dy} />
        </>
      )}
    </g>
  );
}

function makeTrials(): Trial[] {
  const types: TrialType[] = ["adjust-in", "adjust-in", "adjust-in", "adjust-out", "adjust-out", "adjust-out", "control", "control"];
  return shuffle(types).map((type) => {
    const std = randInt(180, 240);
    return {
      type,
      std,
      startLen: Math.round(std * (0.7 + Math.random() * 0.6)),
      adjustTop: Math.random() < 0.5,
      offTop: randInt(-50, 50),
      offBottom: randInt(-50, 50),
    };
  });
}

function finsFor(type: TrialType): { adj: Fins; std: Fins } {
  if (type === "adjust-in") return { adj: "in", std: "out" };
  if (type === "adjust-out") return { adj: "out", std: "in" };
  return { adj: "none", std: "none" };
}

export function MullerLyerLab() {
  const { results, status, saveState, save } = useLabResults<MlData>("muller-lyer");
  const [phase, setPhase] = useState<"intro" | "running" | "done">("intro");
  const [trial, setTrial] = useState<{ index: number; t: Trial } | null>(null);
  const [len, setLen] = useState(200);
  const lenRef = useRef(200);
  const stageRef = useRef<HTMLDivElement>(null);
  const [result, setResult] = useState<MlData | null>(null);
  const { start, press, stop } = useRun();

  function setLength(v: number) {
    const clamped = Math.max(60, Math.min(420, Math.round(v)));
    lenRef.current = clamped;
    setLen(clamped);
  }

  async function begin() {
    const run = start();
    setResult(null);
    setPhase("running");
    focusStage(stageRef.current);
    try {
      const trials = makeTrials();
      const done: Done[] = [];
      for (let i = 0; i < trials.length; i++) {
        const t = trials[i];
        setLength(t.startLen);
        setTrial({ index: i, t });
        await run.wait(250);
        for (;;) {
          const hit = await run.listen(ADJUST_KEYS, undefined, { repeat: ADJUST_KEYS.filter((k) => k.includes("arrow")) }).done;
          if (!hit) continue;
          if (hit.key === "enter" || hit.key === "confirm") break;
          const step = hit.key.startsWith("shift") ? 8 : 1;
          const dir = hit.key.endsWith("left") || hit.key.endsWith("down") ? -1 : 1;
          setLength(lenRef.current + dir * step);
        }
        const adj = lenRef.current;
        let errorPct: number;
        if (t.type === "adjust-in") errorPct = (adj / t.std - 1) * 100;
        else if (t.type === "adjust-out") errorPct = (t.std / adj - 1) * 100;
        else errorPct = (adj / t.std - 1) * 100;
        done.push({ type: t.type, std: t.std, adj, errorPct: Math.round(errorPct * 10) / 10 });
        setTrial(null);
        await run.wait(400);
      }
      const ins = done.filter((d) => d.type === "adjust-in").map((d) => d.errorPct);
      const outs = done.filter((d) => d.type === "adjust-out").map((d) => d.errorPct);
      const ctrl = done.filter((d) => d.type === "control").map((d) => Math.abs(d.errorPct));
      const data: MlData = {
        v: 1,
        illusionPct: mean([...ins, ...outs]),
        inPct: mean(ins),
        outPct: mean(outs),
        controlAbsPct: mean(ctrl),
        trials: done,
      };
      setResult(data);
      setPhase("done");
      await save(data);
    } catch (e) {
      if (!(e instanceof Cancelled)) throw e;
    }
  }

  function abort() {
    stop();
    setTrial(null);
    setPhase("intro");
  }

  const f = trial ? finsFor(trial.t.type) : null;
  const yTop = 105;
  const yBottom = 205;
  const r = result;
  const signed = (v: number) => (Number.isFinite(v) ? `${v > 0 ? "+" : ""}${v.toFixed(1)}%` : "–");

  return (
    <div className="space-y-6">
      <Intro>
        <p>
          In the <strong>Müller-Lyer illusion</strong>, a line with arrowheads (&lt;—&gt;) looks shorter than an equal line
          with tails (&gt;—&lt;). One explanation, the <em>carpentered-world hypothesis</em>, is that people raised among
          right-angled buildings learn to read those fins as depth cues.
        </p>
        <p>
          You will see two figures. One is fixed; the one marked with a yellow dot is adjustable. Change its length with{" "}
          <Kbd>←</Kbd> and <Kbd>→</Kbd> (hold <Kbd>Shift</Kbd> for bigger steps) or the slider, until the two{" "}
          <strong>shafts</strong> look the same length, then press <Kbd>Enter</Kbd>. There are 8 figures: 6 with fins and 2
          plain-line controls that show how accurate your matching is without the illusion.
        </p>
        <p>
          The measure is the <strong>illusion size</strong>: how much longer, in percent, the arrowhead line had to be before
          it looked equal to the tailed line.
        </p>
        <Caveat>
          The size of the illusion depends on the drawing (fin length and angle, line thickness), so different versions give
          different numbers even for the same person.
        </Caveat>
      </Intro>

      <Card>
        <div
          ref={stageRef}
          tabIndex={-1}
          aria-label="Müller-Lyer figures"
          className="relative overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-accent"
          style={{ background: STAGE_BG }}
        >
          <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={trial ? `Figure ${trial.index + 1} of 8` : "Figure area"}>
            {trial && f && (
              <>
                <Figure
                  cx={W / 2 + trial.t.offTop}
                  y={yTop}
                  len={trial.t.adjustTop ? len : trial.t.std}
                  fins={trial.t.adjustTop ? f.adj : f.std}
                />
                <Figure cx={W / 2 + trial.t.offBottom} y={yBottom} len={trial.t.adjustTop ? trial.t.std : len} fins={trial.t.adjustTop ? f.std : f.adj} />
                <circle cx={30} cy={trial.t.adjustTop ? yTop : yBottom} r="7" fill="#facc15" />
              </>
            )}
            {phase === "intro" && (
              <text x={W / 2} y={H / 2} textAnchor="middle" fontSize="18" fill={STAGE_FG} opacity="0.8">
                Press Start below.
              </text>
            )}
            {phase === "done" && <Reveal />}
          </svg>
        </div>
        {phase === "running" && trial && (
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <span className="text-sm text-muted">Figure {trial.index + 1} of 8</span>
            <label className="flex flex-1 items-center gap-3 text-sm">
              <span className="text-muted">Length</span>
              <input
                type="range"
                min={60}
                max={420}
                step={1}
                value={len}
                onChange={(e) => setLength(Number(e.target.value))}
                className="min-w-40 flex-1 accent-[#2f7ed8]"
                aria-label="Adjustable line length"
              />
            </label>
            <button
              type="button"
              onClick={(e) => press("confirm", eventTime(e))}
              className="rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background"
            >
              Looks equal (Enter)
            </button>
          </div>
        )}
        <div className="mt-4 flex gap-2">
          {phase === "running" ? (
            <Btn kind="secondary" onClick={abort}>
              Stop
            </Btn>
          ) : (
            <Btn onClick={begin}>{phase === "done" ? "Run again" : "Start"}</Btn>
          )}
        </div>
      </Card>

      {r && (
        <Card title="Your result">
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Illusion size" value={signed(r.illusionPct)} note="how much longer the arrowhead line had to be" />
            <Stat label="By version" value={`${signed(r.inPct)} / ${signed(r.outPct)}`} note="adjusting the arrowhead line / adjusting the tailed line" />
            <Stat label="Control error" value={`${r.controlAbsPct.toFixed(1)}%`} note="average miss with plain lines (no illusion)" />
          </div>
          <div className="mt-4">
            <BarChart
              label={`Illusion size ${signed(r.illusionPct)}, control error ${r.controlAbsPct.toFixed(1)} percent, with the Segall data figure for American undergraduates of about 20 percent`}
              bars={[
                { label: "Illusion size", value: r.illusionPct, color: C.b, text: signed(r.illusionPct) },
                { label: "Control error", value: r.controlAbsPct, color: C.a, text: `${r.controlAbsPct.toFixed(1)}%` },
              ]}
              max={Math.max(30, Math.ceil(Math.max(r.illusionPct || 0, r.controlAbsPct || 0) / 10) * 10 + 10)}
              unit={(v) => `${Math.round(v)}%`}
              refs={[{ value: 20, label: "US undergraduates, Segall data: about a fifth" }]}
            />
          </div>
          <p className="mt-3 text-sm text-muted">
            {r.illusionPct > r.controlAbsPct
              ? "Your matches were pushed in the direction the illusion predicts, by more than your error on plain lines."
              : "Your illusion size was no bigger than your ordinary matching error. Some people, and some whole populations, show little of this illusion."}{" "}
            The figure above now shows two equal shafts with their fins.
          </p>
          <div className="mt-2">
            <SaveNote state={saveState} />
          </div>
        </Card>
      )}

      <Typical
        sources={[
          { text: "Henrich, Heine and Norenzayan (2010). The weirdest people in the world? Behavioral and Brain Sciences 33.", doi: "10.1017/S0140525X0999152X" },
          { text: "Segall, Campbell and Herskovits (1963). Cultural differences in the perception of geometric illusions. Science 139.", doi: "10.1126/science.139.3556.769" },
          { text: "Course library: Module 1, lesson w6-l3 (WEIRD samples); Module 2, lesson w6-l3 (perception as inference)." },
        ]}
      >
        <p>
          In the Segall and colleagues data reviewed by Henrich and colleagues (2010), <strong>American undergraduates</strong>{" "}
          were at the extreme end: they needed the arrowhead line to be <strong>about a fifth (roughly 20%) longer</strong>{" "}
          than the tailed line before they judged the two equal. The <strong>San foragers</strong> of the Kalahari were
          unaffected. Segall&apos;s 1963 report described substantial differences in susceptibility across the 15 societies
          tested.
        </p>
        <p>
          So the illusion is not universal or fixed: its strength varies between people and between cultures, which is why
          it became a standard example of how unusual Western student samples can be. Your number is only comparable with
          the 20% figure in direction, because the drawing differs from Segall&apos;s.
        </p>
      </Typical>

      <PastAttempts
        results={results}
        status={status}
        columns={[
          { label: "Illusion size", cell: (d) => signed(d.illusionPct) },
          { label: "Arrowhead / tailed", cell: (d) => `${signed(d.inPct)} / ${signed(d.outPct)}` },
          { label: "Control error", cell: (d) => `${d.controlAbsPct.toFixed(1)}%` },
        ]}
      />
    </div>
  );
}

/** Two equal shafts with opposite fins and guide lines at their ends. */
function Reveal() {
  const len = 220;
  const cx = W / 2;
  return (
    <g>
      <Figure cx={cx} y={105} len={len} fins="in" />
      <Figure cx={cx} y={205} len={len} fins="out" />
      {[cx - len / 2, cx + len / 2].map((x) => (
        <line key={x} x1={x} x2={x} y1={70} y2={240} stroke="#facc15" strokeDasharray="5 5" strokeWidth="1.5" />
      ))}
      <text x={W / 2} y={278} textAnchor="middle" fontSize="14" fill={STAGE_FG} opacity="0.85">
        These two shafts are exactly the same length.
      </text>
    </g>
  );
}

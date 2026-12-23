"use client";

import { useEffect, useState } from "react";
import { C, Frame } from "../shared";

const W = 640;
const H = 320;
const SHOW_MS = 500;
const BLANK_MS = 120;

type Item = { id: string; kind: "rect" | "circle" | "poly"; x: number; y: number; w?: number; h?: number; r?: number; pts?: string; fill: string };

// A simple invented street scene. Each round changes one item between the two versions.
const SCENE: Item[] = [
  { id: "ground", kind: "rect", x: 0, y: 250, w: 640, h: 70, fill: "#7aa35c" },
  { id: "sun", kind: "circle", x: 560, y: 60, r: 28, fill: "#f2c14e" },
  { id: "cloud1", kind: "circle", x: 120, y: 60, r: 22, fill: "#c9d6e3" },
  { id: "cloud2", kind: "circle", x: 148, y: 52, r: 26, fill: "#c9d6e3" },
  { id: "house", kind: "rect", x: 230, y: 150, w: 180, h: 100, fill: "#c97b5a" },
  { id: "roof", kind: "poly", x: 0, y: 0, pts: "220,150 320,90 420,150", fill: "#7d3c2a" },
  { id: "door", kind: "rect", x: 305, y: 195, w: 32, h: 55, fill: "#5b3a29" },
  { id: "win1", kind: "rect", x: 250, y: 170, w: 34, h: 28, fill: "#bfe0f5" },
  { id: "win2", kind: "rect", x: 358, y: 170, w: 34, h: 28, fill: "#bfe0f5" },
  { id: "chimney", kind: "rect", x: 370, y: 98, w: 18, h: 34, fill: "#7d3c2a" },
  { id: "trunk", kind: "rect", x: 494, y: 190, w: 16, h: 60, fill: "#6b4a2f" },
  { id: "tree", kind: "circle", x: 502, y: 170, r: 38, fill: "#3f7d3a" },
  { id: "post1", kind: "rect", x: 40, y: 220, w: 8, h: 32, fill: "#e8e2d0" },
  { id: "post2", kind: "rect", x: 70, y: 220, w: 8, h: 32, fill: "#e8e2d0" },
  { id: "post3", kind: "rect", x: 100, y: 220, w: 8, h: 32, fill: "#e8e2d0" },
  { id: "post4", kind: "rect", x: 130, y: 220, w: 8, h: 32, fill: "#e8e2d0" },
  { id: "rail", kind: "rect", x: 36, y: 228, w: 108, h: 5, fill: "#e8e2d0" },
  { id: "flower1", kind: "circle", x: 450, y: 262, r: 6, fill: "#d65a8c" },
  { id: "flower2", kind: "circle", x: 470, y: 268, r: 6, fill: "#d65a8c" },
  { id: "bird", kind: "poly", x: 0, y: 0, pts: "420,60 432,52 444,60 432,56", fill: "#444" },
];

const ROUNDS: { target: string; change: Partial<Item> | null; describe: string }[] = [
  { target: "chimney", change: null, describe: "the chimney disappears" },
  { target: "post3", change: null, describe: "one fence post disappears" },
  { target: "win2", change: { fill: "#f2c14e" }, describe: "the right window changes colour" },
  { target: "tree", change: { r: 30 }, describe: "the tree gets smaller" },
];

function draw(items: Item[], round: number, modified: boolean) {
  const rd = ROUNDS[round];
  return items.map((it) => {
    let d = it;
    if (modified && it.id === rd.target) {
      if (!rd.change) return null;
      d = { ...it, ...rd.change };
    }
    const common = { "data-id": it.id, fill: d.fill } as const;
    if (d.kind === "rect") return <rect key={it.id} x={d.x} y={d.y} width={d.w} height={d.h} {...common} />;
    if (d.kind === "circle") return <circle key={it.id} cx={d.x} cy={d.y} r={d.r} {...common} />;
    return <polygon key={it.id} points={d.pts} {...common} />;
  });
}

export function IntrospectionFlickerChange() {
  const [round, setRound] = useState(0);
  const [running, setRunning] = useState(false);
  const [frame, setFrame] = useState(0); // 0 original, 1 blank, 2 modified, 3 blank
  const [cycles, setCycles] = useState(0);
  const [found, setFound] = useState<number | null>(null);
  const [miss, setMiss] = useState(false);
  const [history, setHistory] = useState<(number | "gave up")[]>([]);

  useEffect(() => {
    if (!running) return;
    const ms = frame % 2 === 0 ? SHOW_MS : BLANK_MS;
    const id = setTimeout(() => {
      setFrame((f) => (f + 1) % 4);
      if (frame === 3) setCycles((c) => c + 1);
    }, ms);
    return () => clearTimeout(id);
  }, [running, frame]);

  function start() {
    setFrame(0);
    setCycles(0);
    setFound(null);
    setMiss(false);
    setRunning(true);
  }

  function finish(result: number | "gave up") {
    setRunning(false);
    setHistory((h) => [...h, result]);
    setFound(typeof result === "number" ? result : -1);
  }

  function onSvgClick(target: EventTarget) {
    if (!running) return;
    const id = (target as Element).getAttribute?.("data-id");
    const rd = ROUNDS[round];
    if (id === rd.target) finish(cycles + 1);
    else setMiss(true);
  }

  const showing = running ? frame : 0;
  const blank = running && (showing === 1 || showing === 3);
  const done = found !== null;
  const rd = ROUNDS[round];

  return (
    <Frame
      title="Try it: spot the change (flicker method)"
      caption="A demonstration of the flicker method with an invented scene and timing chosen for this page, not the original study's images or settings. Each cycle shows the original, a brief blank, the changed version and another blank. Click the item that changes. If it has vanished in one version, click it while it is visible."
    >
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="text-muted">Round {round + 1} of {ROUNDS.length}</span>
        {!running && !done && (
          <button type="button" className="rounded-full border border-foreground bg-foreground px-3 py-1 text-background" onClick={start}>
            Start flicker
          </button>
        )}
        {running && (
          <>
            <span className="tabular-nums">Cycles: {cycles}</span>
            <button type="button" className="text-accent underline underline-offset-2" onClick={() => finish("gave up")}>
              Show me the change
            </button>
          </>
        )}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full cursor-crosshair rounded-lg"
        role="img"
        aria-label={
          done
            ? `Round ${round + 1}: the change was that ${rd.describe}.`
            : running
              ? `A street scene flickering between two versions. ${cycles} cycles so far.`
              : "A street scene with a house, tree, fence and sun."
        }
        onClick={(e) => onSvgClick(e.target)}
      >
        <rect x="0" y="0" width={W} height={H} fill={blank ? "currentColor" : "#dbe9f4"} fillOpacity={blank ? 0.06 : 1} />
        {!blank && draw(SCENE, round, showing === 2)}
        {done && (() => {
          const t = SCENE.find((s) => s.id === rd.target)!;
          const cx = t.kind === "circle" ? t.x : t.x + (t.w ?? 0) / 2;
          const cy = t.kind === "circle" ? t.y : t.y + (t.h ?? 0) / 2;
          return <circle cx={cx} cy={cy} r={(t.r ?? Math.max(t.w ?? 0, t.h ?? 0) / 2) + 12} fill="none" stroke={C.bad} strokeWidth="4" />;
        })()}
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p aria-live="polite">
          {done
            ? found && found > 0
              ? `Found after ${found} cycle${found === 1 ? "" : "s"}: ${rd.describe}.`
              : `The change: ${rd.describe}.`
            : miss
              ? "Not that one. Keep looking."
              : running
                ? "Watching..."
                : "Press start, then click the changing item."}
        </p>
        {done && round + 1 < ROUNDS.length && (
          <button
            type="button"
            className="text-accent underline underline-offset-2"
            onClick={() => {
              setRound(round + 1);
              setFound(null);
              setMiss(false);
            }}
          >
            Next round
          </button>
        )}
      </div>
      {history.length > 0 && (
        <p className="mt-1 text-sm text-muted">
          Your rounds: {history.map((h, i) => (h === "gave up" ? `round ${i + 1} gave up` : `round ${i + 1} ${h} cycles`)).join(" · ")}
        </p>
      )}
    </Frame>
  );
}

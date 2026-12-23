"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { C, Frame, Pill } from "../shared";

const W = 640;
const H = 360;

type Round = { label: string; box: [number, number, number, number]; answer: string };

// Each round changes one large thing between picture A and picture B.
const ROUNDS: Round[] = [
  { label: "Scene 1", box: [392, 52, 40, 70], answer: "The chimney on the roof appears and disappears." },
  { label: "Scene 2", box: [40, 250, 170, 70], answer: "The car changes colour, from blue to orange." },
  { label: "Scene 3", box: [520, 120, 40, 200], answer: "The street lamp on the right appears and disappears." },
];

function Scene({ round, changed }: { round: number; changed: boolean }) {
  const chimney = !(round === 0 && changed);
  const carColour = round === 1 && changed ? "#e07b39" : "#2f7ed8";
  const lamp = !(round === 2 && changed);
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill="#cfe6f7" />
      <rect x={0} y={250} width={W} height={110} fill="#9fcf8a" />
      <rect x={0} y={300} width={W} height={50} fill="#8b8f96" />
      {[30, 130, 230, 330, 430, 530].map((x) => (
        <rect key={x} x={x} y={322} width={50} height={6} fill="#f2f2f2" />
      ))}
      <circle cx={80} cy={70} r={34} fill="#f6c744" />
      <ellipse cx={230} cy={60} rx={60} ry={20} fill="#ffffff" />
      <ellipse cx={270} cy={50} rx={40} ry={18} fill="#ffffff" />
      {/* house */}
      {chimney && <rect x={398} y={60} width={28} height={58} fill="#7b4b3a" />}
      <polygon points="300,140 420,60 540,140" fill="#a8483d" />
      <rect x={315} y={140} width={210} height={130} fill="#f1e3c8" />
      <rect x={405} y={200} width={34} height={70} fill="#6b4a2f" />
      <rect x={335} y={160} width={46} height={40} fill="#ffffff" stroke="#6b4a2f" strokeWidth={3} />
      <rect x={460} y={160} width={46} height={40} fill="#ffffff" stroke="#6b4a2f" strokeWidth={3} />
      {/* tree */}
      <rect x={236} y={180} width={20} height={90} fill="#7b5a3a" />
      <circle cx={246} cy={165} r={42} fill="#3f8f4a" />
      <circle cx={220} cy={190} r={26} fill="#3f8f4a" />
      <circle cx={272} cy={190} r={26} fill="#3f8f4a" />
      {/* fence */}
      {[555, 575, 595, 615].map((x) => (
        <rect key={x} x={x} y={236} width={10} height={36} fill="#ffffff" />
      ))}
      <rect x={550} y={248} width={90} height={6} fill="#ffffff" />
      {/* car */}
      <rect x={60} y={276} width={130} height={30} rx={8} fill={carColour} />
      <rect x={88} y={258} width={70} height={24} rx={8} fill={carColour} />
      <rect x={96} y={262} width={24} height={16} fill="#dff1ff" />
      <rect x={126} y={262} width={24} height={16} fill="#dff1ff" />
      <circle cx={90} cy={308} r={11} fill="#222" />
      <circle cx={160} cy={308} r={11} fill="#222" />
      {/* lamp */}
      {lamp && (
        <g>
          <rect x={537} y={140} width={6} height={160} fill="#444" />
          <rect x={526} y={128} width={28} height={16} rx={4} fill="#444" />
          <rect x={530} y={142} width={20} height={6} fill="#f6e27a" />
        </g>
      )}
    </g>
  );
}

// Flash on: picture A, blank, picture B, blank. Flash off: A, B.
const SEQ_FLASH = [0, 1, 2, 1];
const DUR_FLASH = [280, 90, 280, 90];
const SEQ_PLAIN = [0, 2];
const DUR_PLAIN = [450, 450];

type Result = { round: number; flash: boolean; secs: number | null };

export function ChangeBlindnessFlicker() {
  const [round, setRound] = useState(0);
  const [flash, setFlash] = useState(true);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(0);
  const [found, setFound] = useState<null | "found" | "gave-up">(null);
  const [misses, setMisses] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const start = useRef(0);

  const seq = flash ? SEQ_FLASH : SEQ_PLAIN;

  useEffect(() => {
    if (!running) return;
    const s = flash ? SEQ_FLASH : SEQ_PLAIN;
    const d = flash ? DUR_FLASH : DUR_PLAIN;
    const id = window.setTimeout(() => {
      setPhase((p) => (p + 1) % s.length);
      setElapsed((performance.now() - start.current) / 1000);
    }, d[phase % d.length]);
    return () => window.clearTimeout(id);
  }, [running, phase, flash]);

  function begin() {
    start.current = performance.now();
    setPhase(0);
    setElapsed(0);
    setFound(null);
    setMisses(0);
    setRunning(true);
  }

  function stop(outcome: "found" | "gave-up") {
    const secs = (performance.now() - start.current) / 1000;
    setRunning(false);
    setFound(outcome);
    setElapsed(secs);
    setResults((r) => [...r, { round, flash, secs: outcome === "found" ? secs : null }]);
  }

  function onClick(e: MouseEvent<SVGSVGElement>) {
    if (!running) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    const [bx, by, bw, bh] = ROUNDS[round].box;
    const pad = 14;
    if (x >= bx - pad && x <= bx + bw + pad && y >= by - pad && y <= by + bh + pad) stop("found");
    else setMisses((m) => m + 1);
  }

  const shown = seq[phase % seq.length];
  const [bx, by, bw, bh] = ROUNDS[round].box;
  const status = running
    ? `Pictures alternating${flash ? " with a blank flash between them" : " with no flash"}. Click on the thing that changes.`
    : found === "found"
      ? `Found in ${elapsed.toFixed(1)} seconds. ${ROUNDS[round].answer}`
      : found === "gave-up"
        ? `Answer: ${ROUNDS[round].answer}`
        : "Press Start. Two versions of the picture will alternate. One large thing differs.";

  return (
    <Frame
      title="Try it: the flicker task"
      caption="A home-made version of the flicker method, not the original pictures. Do each scene with the flash first, then switch the flash off and try another: without the blank, the change usually jumps out at once."
    >
      <div className="flex flex-wrap items-center gap-2">
        {ROUNDS.map((r, i) => (
          <Pill
            key={r.label}
            active={round === i}
            onClick={() => {
              setRunning(false);
              setFound(null);
              setRound(i);
            }}
          >
            {r.label}
          </Pill>
        ))}
        <span className="mx-1 text-muted">|</span>
        <Pill active={flash} onClick={() => { setRunning(false); setFound(null); setFlash(true); }}>
          Blank flash on
        </Pill>
        <Pill active={!flash} onClick={() => { setRunning(false); setFound(null); setFlash(false); }}>
          Blank flash off
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className={`mt-3 w-full rounded-lg ${running ? "cursor-crosshair" : ""}`}
        role="img"
        aria-label={`Flicker task, ${ROUNDS[round].label}. ${status}`}
        onClick={onClick}
      >
        {shown === 1 ? <rect x={0} y={0} width={W} height={H} fill="#9a9a9a" /> : <Scene round={round} changed={running ? shown === 2 : found !== null} />}
        {!running && found !== null && <rect x={bx - 8} y={by - 8} width={bw + 16} height={bh + 16} rx={8} fill="none" stroke={C.bad} strokeWidth={4} />}
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">{status}</p>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
        {!running ? (
          <button type="button" className="rounded-full border border-line px-3 py-1 hover:border-foreground/40" onClick={begin}>
            {found ? "Try again" : "Start"}
          </button>
        ) : (
          <>
            <span className="tabular-nums text-muted">{elapsed.toFixed(1)} s</span>
            <span className="text-muted">{misses} wrong clicks</span>
            <button type="button" className="text-accent underline underline-offset-2" onClick={() => stop("gave-up")}>
              Give up and show me
            </button>
          </>
        )}
      </div>
      {results.length > 0 && (
        <table className="mt-3 w-full text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="font-normal">Attempt</th>
              <th className="font-normal">Scene</th>
              <th className="font-normal">Flash</th>
              <th className="font-normal">Time to find</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{ROUNDS[r.round].label}</td>
                <td>{r.flash ? "on" : "off"}</td>
                <td className="tabular-nums">{r.secs === null ? "gave up" : `${r.secs.toFixed(1)} s`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Frame>
  );
}

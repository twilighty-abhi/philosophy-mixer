"use client";

import { useEffect, useRef, useState } from "react";
import { C, Frame, Pill } from "../shared";

const W = 640;
const H = 320;

type NodeId = "tone" | "thal" | "cortex" | "amyg" | "out" | "feel";
const NODES: Record<NodeId, { x: number; y: number; w: number; label: string[] }> = {
  tone: { x: 60, y: 160, w: 90, label: ["Tone", "(the cue)"] },
  thal: { x: 190, y: 160, w: 100, label: ["Thalamus", "(sensory relay)"] },
  cortex: { x: 330, y: 60, w: 120, label: ["Sensory cortex", "(detailed analysis)"] },
  amyg: { x: 370, y: 220, w: 100, label: ["Amygdala", "(cue linked to threat)"] },
  out: { x: 530, y: 220, w: 120, label: ["Brainstem and", "hypothalamus"] },
  feel: { x: 540, y: 60, w: 160, label: ["Conscious feeling", "of fear: other networks"] },
};
const NH = 46;

// Times are relative (0 to 1 of the animation), not real milliseconds.
const SEGMENTS: { from: NodeId; to: NodeId; t0: number; t1: number; road: "both" | "low" | "high" }[] = [
  { from: "tone", to: "thal", t0: 0, t1: 0.2, road: "both" },
  { from: "thal", to: "amyg", t0: 0.2, t1: 0.38, road: "low" },
  { from: "thal", to: "cortex", t0: 0.2, t1: 0.45, road: "high" },
  { from: "cortex", to: "amyg", t0: 0.45, t1: 0.7, road: "high" },
];

export function FearCircuit() {
  const [conditioned, setConditioned] = useState(true);
  const [lesion, setLesion] = useState(false);
  const [lowRoad, setLowRoad] = useState(true);
  const [t, setT] = useState(-1);
  const raf = useRef<number | null>(null);

  useEffect(() => () => {
    if (raf.current) cancelAnimationFrame(raf.current);
  }, []);

  function play() {
    if (raf.current) cancelAnimationFrame(raf.current);
    const start = performance.now();
    const tick = (now: number) => {
      const v = Math.min(1, (now - start) / 2600);
      setT(v);
      if (v < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }

  const active = SEGMENTS.filter((s) => s.road === "both" || s.road === "high" || (s.road === "low" && lowRoad));
  const arrival = Math.min(...active.filter((s) => s.to === "amyg").map((s) => s.t1));
  const fires = conditioned && !lesion;
  const responding = fires && t >= arrival;
  const cortexHeard = t >= 0.45;

  const status =
    t < 0
      ? "Press play to sound the tone."
      : !conditioned
        ? "The tone is heard, but it has never been paired with a shock, so it triggers no defensive response."
        : lesion
          ? "The tone still reaches the thalamus and cortex, so it is heard. But with the amygdala damaged, the cue cannot trigger the conditioned defensive response."
          : t < arrival
            ? "The signal is on its way."
            : lowRoad
              ? "The fast route arrives first and starts the defensive response; the detailed cortical analysis arrives later."
              : "With only the cortical route, the response starts after the detailed analysis is done.";

  const label = `Fear conditioning circuit diagram. ${conditioned ? "The tone has been paired with shock" : "The tone has not been paired with shock"}; amygdala ${lesion ? "damaged" : "intact"}; low road ${lowRoad ? "shown" : "hidden"}. ${status}`;

  const box = (id: NodeId, on: boolean, off = false) => {
    const n = NODES[id];
    return (
      <g key={id} opacity={off ? 0.35 : 1}>
        <rect
          x={n.x - n.w / 2}
          y={n.y - NH / 2}
          width={n.w}
          height={NH}
          rx="10"
          fill={on ? C.a : "transparent"}
          fillOpacity={on ? 0.2 : 1}
          stroke={on ? C.a : C.soft}
          strokeWidth={on ? 2.5 : 1.5}
          strokeDasharray={id === "feel" ? "5 4" : undefined}
        />
        {n.label.map((l, i) => (
          <text key={i} x={n.x} y={n.y - 4 + i * 15} textAnchor="middle" fontSize={i === 0 ? 13 : 11} fill={i === 0 ? "currentColor" : C.soft}>
            {l}
          </text>
        ))}
        {off && (
          <g stroke={C.bad} strokeWidth="3">
            <line x1={n.x - 20} y1={n.y - 18} x2={n.x + 20} y2={n.y + 18} />
            <line x1={n.x + 20} y1={n.y - 18} x2={n.x - 20} y2={n.y + 18} />
          </g>
        )}
      </g>
    );
  };

  return (
    <Frame
      title="Try it: the conditioned fear circuit"
      caption="A simplified teaching diagram, not to scale; the timings are relative, not measured. It follows animal fear-conditioning work reviewed by LeDoux (2000). The fast thalamus-to-amygdala 'low road' is LeDoux's proposal and is debated in humans. The dashed box shows the two-system view: the conscious feeling of fear depends on other networks, and how they connect is still argued about."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={!conditioned} onClick={() => { setConditioned(false); setT(-1); }}>
          Before conditioning
        </Pill>
        <Pill active={conditioned} onClick={() => { setConditioned(true); setT(-1); }}>
          After tone-shock pairing
        </Pill>
        <Pill active={lesion} onClick={() => { setLesion((v) => !v); setT(-1); }}>
          {lesion ? "Amygdala damaged" : "Damage the amygdala"}
        </Pill>
        <Pill active={lowRoad} onClick={() => { setLowRoad((v) => !v); setT(-1); }}>
          {lowRoad ? "Low road shown" : "Show the low road"}
        </Pill>
        <button type="button" onClick={play} className="rounded-full border border-foreground px-3 py-1 text-sm">
          Play the tone
        </button>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={label}>
        {SEGMENTS.map((s, i) => {
          const a = NODES[s.from];
          const b = NODES[s.to];
          const shown = s.road !== "low" || lowRoad;
          if (!shown) return null;
          return (
            <g key={i}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={s.road === "low" ? C.b : C.soft}
                strokeWidth={s.road === "low" ? 2.5 : 1.8}
                strokeDasharray={s.road === "low" ? "6 4" : undefined}
              />
            </g>
          );
        })}
        <text x={260} y={210} fontSize="11" fill={C.b} textAnchor="middle" opacity={lowRoad ? 1 : 0}>
          low road: fast, rough
        </text>
        <text x={235} y={96} fontSize="11" fill={C.soft} textAnchor="middle">
          high road: slower, detailed
        </text>
        <line x1={NODES.amyg.x + 50} y1={NODES.amyg.y} x2={NODES.out.x - 60} y2={NODES.out.y} stroke={C.soft} strokeWidth="1.8" />
        <line x1={NODES.cortex.x + 60} y1={NODES.cortex.y} x2={NODES.feel.x - 80} y2={NODES.feel.y} stroke={C.soft} strokeDasharray="4 4" />
        <text x={NODES.feel.x} y={NODES.feel.y + 40} fontSize="11" textAnchor="middle" fill={C.soft}>
          links debated
        </text>

        {box("tone", t >= 0)}
        {box("thal", t >= 0.2)}
        {box("cortex", cortexHeard)}
        {box("amyg", fires && t >= arrival, lesion)}
        {box("out", responding)}
        {box("feel", false)}

        {t >= 0 &&
          t < 1 &&
          active.map((s, i) => {
            if (t < s.t0 || t > s.t1) return null;
            if (lesion && s.to === "amyg" && t > s.t1 - 0.03) return null;
            const a = NODES[s.from];
            const b = NODES[s.to];
            const f = (t - s.t0) / (s.t1 - s.t0);
            return <circle key={i} cx={a.x + (b.x - a.x) * f} cy={a.y + (b.y - a.y) * f} r="7" fill={s.road === "low" ? C.b : C.a} />;
          })}

        {[
          ["Freezing", 270],
          ["Heart rate up", 290],
          ["Stress hormones", 310],
        ].map(([l, y]) => (
          <text key={l} x={NODES.out.x} y={Number(y) - 4} textAnchor="middle" fontSize="12" fill={responding ? C.bad : C.soft} fontWeight={responding ? 700 : 400}>
            {responding ? "▲ " : ""}
            {l}
          </text>
        ))}
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {status}
      </p>
    </Frame>
  );
}

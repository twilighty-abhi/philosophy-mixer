"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Region = "broca" | "wernicke" | "mtl" | "occipital" | "motor" | "prefrontal";

const W = 640;
const H = 300;

// Schematic left-side view of the brain, front to the left. Not anatomically exact.
const OUTLINE = "M110 160 C 100 80, 200 30, 320 30 C 450 30, 545 80, 545 150 C 545 205, 510 238, 455 240 L 330 252 C 260 258, 200 248, 165 228 C 132 208, 114 190, 110 160 Z";
const SHAPES: Record<Region, { d?: string; ellipse?: [number, number, number, number]; label: string; lx: number; ly: number; dashed?: boolean }> = {
  prefrontal: { d: "M112 150 C 108 90, 170 45, 240 38 L 250 120 C 210 130, 160 150, 120 175 Z", label: "prefrontal cortex", lx: 170, ly: 95 },
  broca: { ellipse: [222, 160, 30, 18], label: "Broca's area", lx: 222, ly: 196 },
  motor: { d: "M300 34 L 328 32 L 292 150 L 268 152 Z", label: "motor strip", lx: 300, ly: 20 },
  wernicke: { ellipse: [405, 178, 34, 20], label: "Wernicke's area", lx: 405, ly: 214 },
  occipital: { d: "M478 50 C 520 75, 545 110, 545 150 C 545 200, 515 232, 470 238 C 462 180, 462 110, 478 50 Z", label: "occipital lobe", lx: 505, ly: 262 },
  mtl: { ellipse: [300, 215, 60, 16], label: "medial temporal lobe (inner surface, both sides)", lx: 300, ly: 280, dashed: true },
};

const CASES: { id: string; title: string; symptoms: string; answer: Region; options: Region[]; explain: string }[] = [
  {
    id: "tan",
    title: "Case 1: the man who could say one word",
    symptoms: "He understands what people say to him, but the only syllable he can produce is \"tan\". After his death, the damage is examined.",
    answer: "broca",
    options: ["broca", "wernicke", "occipital", "mtl"],
    explain: "This is Leborgne, Broca's patient of 1861. Broca found damage in the left frontal region now called Broca's area. A 2007 MRI showed the damage also extended significantly into medial regions, beyond what Broca saw.",
  },
  {
    id: "fluent",
    title: "Case 2: fluent but empty speech",
    symptoms: "She talks easily and at normal speed, but what she says makes little sense, and she struggles to understand others.",
    answer: "wernicke",
    options: ["broca", "wernicke", "prefrontal", "motor"],
    explain: "Damage to the left posterior temporal area (Wernicke's area) produces fluent but meaningless speech with poor comprehension. Set beside Broca's patients, it forms a classic dissociation.",
  },
  {
    id: "hm",
    title: "Case 3: no new memories",
    symptoms: "After surgery for severe epilepsy, he keeps his intelligence, can hold a thought for a few seconds, and remembers parts of his past. But he cannot form new everyday memories. He can still improve at a motor skill without remembering the practice.",
    answer: "mtl",
    options: ["occipital", "mtl", "broca", "motor"],
    explain: "This is H.M. (Henry Molaison). In 1953 surgeons removed large parts of the medial temporal lobes on both sides, including most of the hippocampus. The pattern was early evidence for separate memory systems.",
  },
  {
    id: "vision",
    title: "Case 4: eyes fine, sight lost",
    symptoms: "After a stroke, a patient loses part of her vision, although an eye examination finds nothing wrong with her eyes.",
    answer: "occipital",
    options: ["wernicke", "prefrontal", "occipital", "motor"],
    explain: "The occipital lobe holds the primary visual cortex. Damage there can disrupt vision even when the eyes themselves work normally.",
  },
  {
    id: "thumb",
    title: "Case 5: a twitch on demand",
    symptoms: "During surgery under local anaesthetic, the surgeon touches an electrode to the exposed cortex. The patient's thumb twitches, though the patient did not choose to move it.",
    answer: "motor",
    options: ["motor", "occipital", "mtl", "wernicke"],
    explain: "This is the method Penfield and Boldrey used to map the motor and touch strips. Stimulating the motor strip produces movements, laid out roughly like a body.",
  },
  {
    id: "gage",
    title: "Case 6: the iron rod",
    symptoms: "In 1848 an iron rod passes through a railway foreman's skull. He survives and recovers physically, but his doctor reports that his personality has changed.",
    answer: "prefrontal",
    options: ["occipital", "wernicke", "prefrontal", "mtl"],
    explain: "Phineas Gage. A 1994 reconstruction concluded the rod damaged prefrontal cortex on both sides; later simulations suggest the left side only. How much, and how lastingly, his personality changed is also disputed.",
  },
];

const NAMES: Record<Region, string> = {
  broca: "Broca's area (left frontal)",
  wernicke: "Wernicke's area (left posterior temporal)",
  mtl: "Medial temporal lobes, both sides",
  occipital: "Occipital lobe",
  motor: "Motor strip",
  prefrontal: "Prefrontal cortex",
};

function Shape({ r, fill, opacity, stroke }: { r: Region; fill: string; opacity: number; stroke?: string }) {
  const s = SHAPES[r];
  if (s.ellipse) {
    const [cx, cy, rx, ry] = s.ellipse;
    return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} opacity={opacity} stroke={stroke} strokeDasharray={s.dashed ? "5 4" : undefined} strokeWidth="2" />;
  }
  return <path d={s.d} fill={fill} opacity={opacity} stroke={stroke} strokeWidth="2" />;
}

export function LesionDetective() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<Region | null>(null);
  const [score, setScore] = useState<Record<string, boolean>>({});
  const c = CASES[i];
  const solved = pick !== null;
  const right = pick === c.answer;
  const total = Object.values(score).filter(Boolean).length;

  return (
    <Frame
      title="Lesion detective"
      caption="A schematic left-side view of the brain, front to the left; positions are approximate. The medial temporal lobe sits on the inner surface, so it is drawn dashed. Each case is based on a patient or method in this lesson."
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-semibold">{c.title}</span>
        <span className="text-muted">
          Score: {total} of {Object.keys(score).length} answered
        </span>
      </div>
      <p className="mt-2 text-sm">{c.symptoms}</p>
      <p className="mt-2 text-sm text-muted">Where is the damage, or the electrode?</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {c.options.map((o) => {
          const isPick = pick === o;
          const show = solved && (o === c.answer || isPick);
          return (
            <button
              key={o}
              type="button"
              disabled={solved}
              aria-pressed={isPick}
              onClick={() => {
                setPick(o);
                setScore((s) => ({ ...s, [c.id]: o === c.answer }));
              }}
              className="rounded-lg border px-3 py-2 text-left text-sm disabled:cursor-default"
              style={{ borderColor: show ? (o === c.answer ? C.good : C.bad) : "var(--line)" }}
            >
              {NAMES[o]}
            </button>
          );
        })}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={solved ? `Brain diagram highlighting ${NAMES[c.answer]}${right ? "" : `, with your choice, ${NAMES[pick!]}, also marked`}.` : "Brain diagram. Choose an answer to see the region highlighted."}
      >
        <path d={OUTLINE} fill={C.grid} stroke="currentColor" strokeWidth="2" opacity="0.9" />
        {/* lateral fissure and central sulcus, schematic */}
        <path d="M185 172 C 250 160, 320 150, 395 142" fill="none" stroke={C.soft} strokeWidth="2" />
        <path d="M330 32 C 315 80, 300 120, 290 158" fill="none" stroke={C.soft} strokeWidth="2" />
        <text x={120} y={58} fontSize="11" fill={C.soft}>
          front
        </text>
        <text x={540} y={30} fontSize="11" fill={C.soft} textAnchor="end">
          back
        </text>
        {(Object.keys(SHAPES) as Region[]).map((r) => {
          const hot = solved && r === c.answer;
          const wrong = solved && !right && r === pick;
          return <Shape key={r} r={r} fill={hot ? C.good : wrong ? C.bad : "currentColor"} opacity={hot || wrong ? 0.75 : 0.08} stroke={hot ? C.good : wrong ? C.bad : C.soft} />;
        })}
        {solved &&
          [c.answer, ...(right ? [] : [pick!])].map((r) => (
            <text key={r} x={SHAPES[r].lx} y={SHAPES[r].ly} textAnchor="middle" fontSize="12" fontWeight="600" fill={r === c.answer ? C.good : C.bad}>
              {SHAPES[r].label}
            </text>
          ))}
      </svg>
      {solved && (
        <p className="mt-2 text-sm" aria-live="polite">
          <strong style={{ color: right ? C.good : C.bad }}>{right ? "Correct." : "Not this time."}</strong> {c.explain}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-3 text-sm">
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1 hover:border-foreground/40 disabled:opacity-50"
          disabled={i === 0}
          onClick={() => {
            setI(i - 1);
            setPick(null);
          }}
        >
          Previous case
        </button>
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1 hover:border-foreground/40 disabled:opacity-50"
          disabled={i === CASES.length - 1}
          onClick={() => {
            setI(i + 1);
            setPick(null);
          }}
        >
          Next case
        </button>
        <span className="self-center text-muted">
          Case {i + 1} of {CASES.length}
        </span>
      </div>
    </Frame>
  );
}

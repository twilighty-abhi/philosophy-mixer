"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// A simplified, illustrative picture of the elaboration likelihood model (Petty and Cacioppo).
// It encodes the theory's qualitative predictions, not data. The size of the attitude shift is
// for illustration only.

const W = 640;
const H = 290;

function Toggle({ label, value, onChange, yes, no }: { label: string; value: boolean; onChange: (v: boolean) => void; yes: string; no: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className="w-44 text-muted">{label}</span>
      <Pill active={value} onClick={() => onChange(true)}>
        {yes}
      </Pill>
      <Pill active={!value} onClick={() => onChange(false)}>
        {no}
      </Pill>
    </div>
  );
}

export function ElmRoutes() {
  const [relevant, setRelevant] = useState(true);
  const [focused, setFocused] = useState(true);
  const [time, setTime] = useState(true);
  const [strong, setStrong] = useState(true);
  const [cue, setCue] = useState(true);

  const motivated = relevant;
  const able = focused && time;
  const central = motivated && able;

  let shift: number;
  let verdict: string;
  if (central) {
    shift = strong ? 0.8 : 0.1;
    verdict = strong
      ? "Persuaded, because the arguments hold up. The theory predicts this attitude will tend to last, resist counter-arguments and guide behaviour."
      : `Little or no change. The listener is weighing the arguments and notices they are weak${cue ? "; the celebrity counts for little" : ""}.`;
  } else {
    shift = cue ? 0.5 : 0.05;
    verdict = cue
      ? "Persuaded by the cue, whether the arguments are strong or weak. The theory predicts this change is usually less durable and a weaker guide to behaviour."
      : "Little change. Nobody is weighing the arguments and there is no strong cue to lean on.";
  }

  const on = C.a;
  const off = C.grid;
  const edge = (active: boolean) => ({ stroke: active ? on : off, strokeWidth: active ? 3 : 2 });
  const why = !motivated ? "the topic does not matter much to the listener (low motivation)" : !able ? "the listener cannot think it through (low ability)" : "the listener is both motivated and able";

  const diamond = (cx: number, cy: number, active: boolean, text: string) => (
    <g>
      <polygon points={`${cx},${cy - 34} ${cx + 52},${cy} ${cx},${cy + 34} ${cx - 52},${cy}`} fill="none" stroke={active ? on : C.soft} strokeWidth={active ? 2.5 : 1.5} />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="12" fill="currentColor">
        {text}
      </text>
    </g>
  );
  const box = (x: number, y: number, w: number, active: boolean, l1: string, l2: string) => (
    <g>
      <rect x={x} y={y} width={w} height={58} rx={8} fill="none" stroke={active ? on : C.soft} strokeWidth={active ? 2.5 : 1.5} />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontSize="13" fontWeight={600} fill={active ? "currentColor" : C.soft}>
        {l1}
      </text>
      <text x={x + w / 2} y={y + 42} textAnchor="middle" fontSize="11" fill={active ? "currentColor" : C.soft}>
        {l2}
      </text>
    </g>
  );

  return (
    <Frame
      title="Two routes to persuasion: which one runs?"
      caption="A simplified picture of the elaboration likelihood model, not data. In the theory the two routes are ends of a continuum, not a strict switch, and the size of the attitude shift shown here is only illustrative."
    >
      <p className="text-sm text-muted">The message: an advert for a pain reliever, with a famous actor and a list of ingredient claims.</p>
      <div className="mt-3 space-y-2">
        <Toggle label="Does the topic matter to them?" value={relevant} onChange={setRelevant} yes="Yes, they get headaches" no="Not really" />
        <Toggle label="Are they distracted?" value={focused} onChange={setFocused} yes="No, focused" no="Yes, on the phone" />
        <Toggle label="Do they have time?" value={time} onChange={setTime} yes="Plenty" no="Rushing past" />
        <Toggle label="Ingredient arguments" value={strong} onChange={setStrong} yes="Strong" no="Weak" />
        <Toggle label="Celebrity endorser" value={cue} onChange={setCue} yes="Present" no="Absent" />
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`The message takes the ${central ? "central" : "peripheral"} route because ${why}. Predicted outcome: ${verdict}`}
      >
        <defs>
          <marker id="elm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
          </marker>
        </defs>
        {/* edges */}
        <line x1={112} y1={145} x2={146} y2={145} {...edge(true)} markerEnd="url(#elm-arrow)" />
        <polyline points="250,145 290,145 290,80 316,80" fill="none" {...edge(motivated)} markerEnd="url(#elm-arrow)" />
        <text x={296} y={118} fontSize="11" fill={motivated ? on : C.soft}>
          yes
        </text>
        <polyline points="198,179 198,232 424,232" fill="none" {...edge(!motivated)} markerEnd="url(#elm-arrow)" />
        <text x={206} y={212} fontSize="11" fill={!motivated ? on : C.soft}>
          no
        </text>
        <line x1={420} y1={80} x2={428} y2={80} {...edge(central)} markerEnd="url(#elm-arrow)" />
        <text x={424} y={70} fontSize="11" textAnchor="end" fill={central ? on : C.soft}>
          yes
        </text>
        <polyline points="368,114 368,214 424,214" fill="none" {...edge(motivated && !able)} markerEnd="url(#elm-arrow)" />
        <text x={376} y={160} fontSize="11" fill={motivated && !able ? on : C.soft}>
          no
        </text>

        {/* nodes */}
        {box(10, 116, 100, true, "Message", "arrives")}
        {diamond(198, 145, true, "Motivated?")}
        {diamond(368, 80, motivated, "Able?")}
        {box(430, 51, 200, central, "Central route", "weighs the arguments")}
        {box(430, 194, 200, !central, "Peripheral route", "leans on simple cues")}

        {/* attitude meter */}
        <text x={10} y={276} fontSize="11" fill={C.soft}>
          Attitude shift
        </text>
        <rect x={100} y={264} width={530} height={14} rx={7} fill={C.grid} />
        <rect x={100} y={264} width={530 * shift} height={14} rx={7} fill={central ? C.a : C.b} />
      </svg>

      <div className="mt-2 space-y-1 text-sm" aria-live="polite">
        <p>
          <strong>{central ? "Central route." : "Peripheral route."}</strong> It runs because {why}.
        </p>
        <p>{verdict}</p>
      </div>
    </Frame>
  );
}

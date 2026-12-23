"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

type CueKind = "time" | "place" | "after" | "obstacle";

const CUE_KINDS: { key: CueKind; label: string; prefix: string; example: string }[] = [
  { key: "after", label: "After an action I already do", prefix: "After I", example: "pour my morning coffee" },
  { key: "time", label: "A clock time", prefix: "When it is", example: "9 am and I sit down at my desk" },
  { key: "place", label: "A place", prefix: "When I", example: "walk through the gym door" },
  { key: "obstacle", label: "An obstacle", prefix: "If I", example: "feel too tired to go" },
];

const VAGUE = ["sometime", "some time", "soon", "later", "when i can", "when i have time", "when i feel like it", "more", "better", "try", "maybe", "eventually", "at some point", "often", "regularly"];

function findVague(text: string) {
  const t = ` ${text.toLowerCase()} `;
  return VAGUE.filter((w) => new RegExp(`[^a-z]${w.replace(/ /g, "\\s+")}[^a-z]`).test(t));
}

export function PlanBuilder() {
  const [kind, setKind] = useState<CueKind>("after");
  const [cue, setCue] = useState("");
  const [action, setAction] = useState("");
  const [commit, setCommit] = useState(7);
  const [saved, setSaved] = useState<string[]>([]);

  const k = CUE_KINDS.find((c) => c.key === kind)!;
  const vagueCue = findVague(cue);
  const vagueAction = findVague(action);
  const checks = [
    { ok: cue.trim().split(/\s+/).length >= 3 && vagueCue.length === 0, text: vagueCue.length ? `The cue contains vague words: "${vagueCue.join('", "')}". Could someone else tell exactly when it happens?` : "The cue is a specific moment someone else could recognise." },
    { ok: action.trim().split(/\s+/).length >= 2 && vagueAction.length === 0, text: vagueAction.length ? `The action contains vague words: "${vagueAction.join('", "')}". Say exactly what you will do.` : "The action is one specific thing you will do." },
    { ok: /\d/.test(action) || /\b(one|two|three|five|ten|a single|first)\b/i.test(action), text: "The action has a size: a number, a duration or a first step (\"ten squats\", \"open the report\")." },
    { ok: commit >= 5, text: commit >= 5 ? "You want the goal. Plans work best for goals you are committed to." : "Your commitment is low. A plan helps carry out a goal you already want; it cannot create the wanting." },
  ];
  const passed = checks.filter((c) => c.ok).length;
  const plan = cue.trim() && action.trim() ? `${k.prefix} ${cue.trim()}, then I will ${action.trim()}.` : "";

  return (
    <Frame
      title="Build an if-then plan"
      caption="A writing aid, not a measurement. The checks follow the features the research links to stronger effects: a clear cue, a specific response and real commitment to the goal (Gollwitzer and Sheeran 2006). The vague-word list is a rough filter."
    >
      <p className="text-sm text-muted">1. Choose the kind of cue</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {CUE_KINDS.map((c) => (
          <Pill key={c.key} active={kind === c.key} onClick={() => setKind(c.key)}>
            {c.label}
          </Pill>
        ))}
      </div>
      <label className="mt-3 block text-sm">
        <span className="text-muted">2. The cue: {k.prefix} ...</span>
        <input
          type="text"
          value={cue}
          onChange={(e) => setCue(e.target.value)}
          placeholder={k.example}
          className="mt-1 w-full rounded-lg border border-line bg-transparent px-3 py-2"
        />
      </label>
      <label className="mt-3 block text-sm">
        <span className="text-muted">3. The response: then I will ...</span>
        <input
          type="text"
          value={action}
          onChange={(e) => setAction(e.target.value)}
          placeholder={kind === "obstacle" ? "walk for five minutes instead of the full session" : "do ten squats"}
          className="mt-1 w-full rounded-lg border border-line bg-transparent px-3 py-2"
        />
      </label>
      <div className="mt-3">
        <Slider label="4. How much do you want this goal? (0-10)" value={commit} min={0} max={10} step={1} onChange={setCommit} />
      </div>

      <svg viewBox="0 0 640 44" className="mt-3 w-full" role="img" aria-label={`Plan passes ${passed} of ${checks.length} checks.`}>
        {checks.map((c, i) => (
          <g key={i}>
            <rect x={i * 160 + 2} y={6} width={156} height={30} rx={6} fill={c.ok ? C.good : C.grid} style={{ transition: "fill 300ms" }} />
            <text x={i * 160 + 80} y={26} textAnchor="middle" fontSize="12" fill={c.ok ? "#fff" : C.soft}>
              {["Clear cue", "Specific action", "Has a size", "Committed"][i]}
            </text>
          </g>
        ))}
      </svg>
      <ul className="mt-2 space-y-1 text-sm">
        {checks.map((c, i) => (
          <li key={i} style={{ color: c.ok ? undefined : C.bad }}>
            {c.ok ? "✓" : "•"} {c.text}
          </li>
        ))}
      </ul>

      {plan && (
        <div className="mt-3 rounded-lg border border-line p-3">
          <p className="text-sm text-muted">Your plan</p>
          <p className="font-medium">{plan}</p>
          <button
            type="button"
            onClick={() => {
              setSaved((s) => (s.includes(plan) ? s : [...s, plan].slice(-5)));
              setCue("");
              setAction("");
            }}
            className="mt-2 rounded-full border border-line px-3 py-1 text-sm hover:border-foreground/40"
          >
            Keep this plan and write another
          </button>
        </div>
      )}
      {saved.length > 0 && (
        <div className="mt-3 text-sm">
          <p className="text-muted">Plans kept on this page (not saved when you leave). Try one for starting and one for your most likely obstacle:</p>
          <ol className="mt-1 list-decimal space-y-1 pl-5">
            {saved.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </div>
      )}
    </Frame>
  );
}

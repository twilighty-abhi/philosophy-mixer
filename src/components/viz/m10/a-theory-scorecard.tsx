"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type TheoryId = "gnw" | "iit" | "hot" | "illusionism";
type RowId = "is" | "start" | "brain" | "predicts" | "cogitate" | "machines" | "worry";

const ROWS: Record<RowId, string> = {
  is: "Consciousness is",
  start: "Starts from",
  brain: "Key brain claim",
  predicts: "What it predicts",
  cogitate: "Cogitate test (2025)",
  machines: "Could a machine be conscious?",
  worry: "Main worry",
};

// Content follows the module 10 week 3 research briefs. Cogitate wording follows the paper's abstract as the briefs report it.
const THEORIES: Record<TheoryId, { name: string; who: string; regions: ("front" | "parietal" | "posterior")[]; cells: Record<RowId, string> }> = {
  gnw: {
    name: "Global workspace",
    who: "Baars 1988; Dehaene, Changeux and colleagues",
    regions: ["front", "parietal"],
    cells: {
      is: "Broadcast: information that wins the competition is shared with every specialised system.",
      start: "Function: what consciousness lets a system do (share information, report, reason).",
      brain: "Long-range networks linking prefrontal, parietal and other association areas; ignition.",
      predicts: "All-or-none ignition; a late, widespread signal; conscious content available for report, reasoning and memory.",
      cogitate: "Challenged: a general lack of ignition at stimulus offset, and limited representation of some conscious dimensions in prefrontal cortex.",
      machines: "Perhaps, if a machine had a similar broadcast architecture (week 7).",
      worry: "Report confound: frontal activity may reflect reporting, not consciousness. Critics say it explains access, not experience.",
    },
  },
  iit: {
    name: "Integrated information",
    who: "Tononi 2004; later with Koch and others",
    regions: ["posterior"],
    cells: {
      is: "Integrated causal structure, measured by phi: how much the whole constrains its own past and future beyond its parts.",
      start: "Experience itself: axioms about its essential features, turned into postulates about physical systems.",
      brain: "A posterior \"hot zone\" of the cortex, not the frontal lobes.",
      predicts: "Conscious content in posterior cortex; consciousness tracks physical integration, not software.",
      cogitate: "Challenged: no sustained synchronisation within posterior cortex.",
      machines: "A standard digital computer has little or none; a simple but richly interconnected physical lattice might have some.",
      worry: "Testability (the 2023 \"pseudoscience\" letter); phi is almost impossible to compute for real brains; it predicts consciousness in trivial systems.",
    },
  },
  hot: {
    name: "Higher-order",
    who: "Rosenthal",
    regions: ["front"],
    cells: {
      is: "A state that is the target of a suitable higher-order representation: a non-inferential thought that you are in it.",
      start: "The difference between having a state and being aware of having it.",
      brain: "Prefrontal monitoring; links to metacognition.",
      predicts: "A role for prefrontal monitoring and metacognition; cases where processing and awareness come apart.",
      cogitate: "Not tested in that study, which compared only global workspace and integrated information theories.",
      machines: "Not covered in this module's lessons on the theory.",
      worry: "Animals and infants, who may lack higher-order thoughts yet seem to experience; the targetless case.",
    },
  },
  illusionism: {
    name: "Illusionism",
    who: "Frankish; related to Dennett",
    regions: [],
    cells: {
      is: "A misleading introspective model: phenomenal properties only seem to exist.",
      start: "The illusion problem: why introspection gives such a convincing but false picture.",
      brain: "Self-modelling systems that represent the brain's own states.",
      predicts: "That the conviction of an inner glow can be explained as a product of how the brain represents itself.",
      cogitate: "Not tested in that study.",
      machines: "Not covered in this module's lessons on the theory.",
      worry: "The illusion of experience seems itself to be an experience; it seems to deny the thing we are most sure of.",
    },
  },
};

const W = 320;
const H = 190;

function Brain({ regions, label }: { regions: ("front" | "parietal" | "posterior")[]; label: string }) {
  const on = (r: string) => regions.includes(r as "front");
  const hi = "color-mix(in oklab, #e07b39 45%, transparent)";
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-xs" role="img" aria-label={label}>
      {/* Stylised left side view: front of the head on the left. */}
      <path d="M40 110 C 30 50, 120 18, 190 26 C 260 30, 300 70, 290 120 C 284 150, 250 160, 220 156 C 200 175, 160 172, 140 160 C 100 168, 50 150, 40 110 Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M40 110 C 30 50, 100 26, 135 28 L 120 120 C 90 140, 50 140, 40 110 Z" fill={on("front") ? hi : "transparent"} />
      <path d="M135 28 C 170 22, 220 30, 240 50 L 200 110 L 125 112 Z" fill={on("parietal") ? hi : "transparent"} />
      <path d="M240 50 C 280 72, 298 100, 290 122 C 284 150, 250 160, 220 156 C 200 170, 175 170, 160 160 L 200 110 Z" fill={on("posterior") ? hi : "transparent"} />
      <text x="70" y="96" fontSize="11" fill={C.soft}>
        prefrontal
      </text>
      <text x="160" y="72" fontSize="11" fill={C.soft}>
        parietal
      </text>
      <text x="220" y="128" fontSize="11" fill={C.soft}>
        posterior
      </text>
      <text x="40" y="186" fontSize="10" fill={C.soft}>
        front of head
      </text>
      <text x="290" y="186" textAnchor="end" fontSize="10" fill={C.soft}>
        back
      </text>
    </svg>
  );
}

export function TheoryScorecard({ theories = ["gnw", "iit", "hot", "illusionism"], rows = ["is", "start", "brain", "predicts", "cogitate", "machines", "worry"], title = "Theories of consciousness compared", caption }: { theories?: TheoryId[]; rows?: RowId[]; title?: string; caption?: string }) {
  const [row, setRow] = useState<RowId>(rows[0]);
  const [focus, setFocus] = useState<TheoryId>(theories[0]);
  const [table, setTable] = useState(false);
  const f = THEORIES[focus];

  return (
    <Frame
      title={title}
      caption={caption ?? "A summary of what each theory claims, from this module's sources. The Cogitate row reports only what that one study found; it did not test the higher-order theory or illusionism. No theory here is marked as the winner."}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">Pick a question</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {rows.map((r) => (
          <Pill key={r} active={!table && row === r} onClick={() => { setRow(r); setTable(false); }}>
            {ROWS[r]}
          </Pill>
        ))}
        <Pill active={table} onClick={() => setTable(!table)}>
          Show the whole table
        </Pill>
      </div>

      {!table && (
        <div className="mt-3 grid gap-2 sm:grid-cols-2" aria-live="polite">
          {theories.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFocus(t)}
              aria-pressed={focus === t}
              className="rounded-lg border p-3 text-left text-sm"
              style={{ borderColor: focus === t ? C.b : undefined }}
            >
              <span className="font-semibold">{THEORIES[t].name}</span>
              <span className="block text-xs text-muted">{THEORIES[t].who}</span>
              <span className="mt-1 block">
                {row === "cogitate" && THEORIES[t].cells.cogitate.startsWith("Challenged") && (
                  <span className="font-medium" style={{ color: C.bad }}>
                    Challenged.{" "}
                  </span>
                )}
                {row === "cogitate" ? THEORIES[t].cells.cogitate.replace(/^Challenged: /, "") : THEORIES[t].cells[row]}
              </span>
            </button>
          ))}
        </div>
      )}

      {table && (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-xs">
            <thead>
              <tr>
                <th className="border-b border-line p-2" />
                {theories.map((t) => (
                  <th key={t} className="border-b border-line p-2 font-semibold">
                    {THEORIES[t].name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r}>
                  <th className="border-b border-line p-2 align-top font-medium text-muted">{ROWS[r]}</th>
                  {theories.map((t) => (
                    <td key={t} className="border-b border-line p-2 align-top">
                      {THEORIES[t].cells[r]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Brain
          regions={f.regions}
          label={f.regions.length ? `${f.name} theory: highlighted regions are ${f.regions.join(" and ")} cortex.` : `${f.name}: no single brain region is singled out.`}
        />
        <p className="min-w-48 flex-1 text-sm">
          <span className="font-semibold">{f.name}</span>: {f.cells.brain}
          {f.regions.length === 0 && <span className="text-muted"> No single region is highlighted, because the theory is about how the brain models itself, not where.</span>}
          <span className="mt-1 block text-xs text-muted">Pick a theory above to see where it looks in the brain. The drawing is schematic.</span>
        </p>
      </div>
    </Frame>
  );
}

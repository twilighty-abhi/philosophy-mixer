"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Figures from lesson brief w7-l3: Open Science Collaboration 2015 (abstract read),
// Many Labs 1 (Klein et al. 2014) and Many Labs 2 (Klein et al. 2018), both via summaries of the abstracts.
type Project = "osc" | "ml1" | "ml2";
type Cell = "yes" | "weak" | "no";

const OSC_CRITERIA = [
  { key: "orig", label: "Original studies: significant", n: 97, note: "97 of the 100 original studies reported a significant result." },
  { key: "sig", label: "Replications: significant", n: 36, note: "36% of the replications were statistically significant." },
  { key: "ci", label: "Original effect inside replication's 95% range", n: 47, note: "In 47% of cases the original effect size fell inside the replication's 95% confidence interval." },
  { key: "subj", label: "Teams judged it replicated", n: 39, note: "39% were subjectively rated as replicated." },
  { key: "comb", label: "Original and replication combined", n: 68, note: "68% were significant when the original and replication data were combined." },
];

const W = 640;

function cells(project: Project, oscN: number): Cell[] {
  if (project === "osc") return Array.from({ length: 100 }, (_, i) => (i < oscN ? "yes" : "no"));
  if (project === "ml1") return Array.from({ length: 13 }, (_, i) => (i < 10 ? "yes" : i < 11 ? "weak" : "no"));
  return Array.from({ length: 28 }, (_, i) => (i < 15 ? "yes" : "no"));
}

export function ReplicationProjects() {
  const [project, setProject] = useState<Project>("osc");
  const [crit, setCrit] = useState("sig");
  const c = OSC_CRITERIA.find((x) => x.key === crit) ?? OSC_CRITERIA[1];
  const grid = cells(project, c.n);
  const cols = project === "osc" ? 20 : 14;
  const size = 26;
  const gap = 4;
  const rows = Math.ceil(grid.length / cols);
  const H = rows * (size + gap) + 10;
  const x0 = (W - cols * (size + gap) + gap) / 2;
  const fill = (k: Cell) => (k === "yes" ? C.good : k === "weak" ? C.b : C.grid);
  const yes = grid.filter((k) => k === "yes").length;

  const label =
    project === "osc"
      ? `Open Science Collaboration 2015: ${c.note}`
      : project === "ml1"
        ? "Many Labs 1: of 13 effects, 10 replicated consistently, 1 (imagined contact) had weak support, and 2 did not replicate."
        : "Many Labs 2: of 28 findings, 15 showed a significant effect in the original direction.";

  return (
    <Frame
      title="How often did famous findings replicate?"
      caption="Each square is one study or effect that a large project tried to repeat. Real figures as reported in the abstracts of the three projects; the Many Labs figures come from summaries of their abstracts. The projects chose different studies, so their rates are not directly comparable."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={project === "osc"} onClick={() => setProject("osc")}>
          Open Science Collaboration (2015)
        </Pill>
        <Pill active={project === "ml1"} onClick={() => setProject("ml1")}>
          Many Labs 1 (2014)
        </Pill>
        <Pill active={project === "ml2"} onClick={() => setProject("ml2")}>
          Many Labs 2 (2018)
        </Pill>
      </div>
      {project === "osc" && (
        <label className="mt-3 flex flex-wrap items-center gap-3 text-sm">
          <span className="text-muted">What counts as a replication?</span>
          <select value={crit} onChange={(e) => setCrit(e.target.value)} className="rounded-md border border-line bg-card px-2 py-1">
            {OSC_CRITERIA.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label} ({o.n}%)
              </option>
            ))}
          </select>
        </label>
      )}
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={label}>
        {grid.map((k, i) => (
          <rect
            key={`${project}-${i}`}
            x={x0 + (i % cols) * (size + gap)}
            y={5 + Math.floor(i / cols) * (size + gap)}
            width={size}
            height={size}
            rx={4}
            fill={fill(k)}
            style={{ transition: "fill 0.4s ease" }}
          />
        ))}
      </svg>
      <div className="mt-3 text-sm">
        {project === "osc" && (
          <>
            <p>
              <strong className="tabular-nums">{c.n} of 100</strong>. {c.note}
            </p>
            <p className="mt-1 text-muted">
              100 studies from three psychology journals. On average, the replication effects were about half the size of the originals.
            </p>
          </>
        )}
        {project === "ml1" && (
          <>
            <p>
              <strong className="tabular-nums">{yes} of 13</strong> replicated consistently; 1 (imagined contact reducing prejudice) had weak support; 2 (flag priming and currency priming) did not replicate.
            </p>
            <p className="mt-1 text-muted">
              36 samples, 6,344 participants. Whether a sample was in a lab or online, or in the US or elsewhere, did not by and large predict the size of the effects.
            </p>
          </>
        )}
        {project === "ml2" && (
          <>
            <p>
              <strong className="tabular-nums">{yes} of 28</strong> (54%) showed a significant effect in the original direction. 21 had smaller effects than the originals.
            </p>
            <div className="mt-2 grid max-w-md gap-1">
              {[
                { l: "Original studies, median d", v: 0.6 },
                { l: "Replications, median d", v: 0.15 },
              ].map((b) => (
                <div key={b.l} className="flex items-center gap-2">
                  <span className="w-48 text-muted">{b.l}</span>
                  <span className="inline-block h-3 rounded" style={{ width: `${b.v * 220}px`, background: b.v > 0.3 ? C.b : C.a }} />
                  <span className="tabular-nums">{b.v.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <p className="mt-1 text-muted">125 samples, 15,305 participants, 36 countries and territories. All 28 studies were preregistered.</p>
          </>
        )}
        <p className="mt-2 flex flex-wrap gap-4">
          <span>
            <span className="mr-1 inline-block h-2 w-4 rounded" style={{ background: C.good }} />
            {project === "osc" ? "Meets this criterion" : project === "ml2" ? "Significant in the original direction" : "Replicated consistently"}
          </span>
          {project === "ml1" && (
            <span>
              <span className="mr-1 inline-block h-2 w-4 rounded" style={{ background: C.b }} />
              Weak support
            </span>
          )}
          <span>
            <span className="mr-1 inline-block h-2 w-4 rounded border border-line" style={{ background: C.grid }} />
            {project === "osc" ? "Does not" : project === "ml2" ? "Not significant in the original direction" : "Did not replicate"}
          </span>
        </p>
      </div>
    </Frame>
  );
}

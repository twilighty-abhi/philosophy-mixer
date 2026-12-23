"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Reid's brave officer case against Locke's memory criterion, as given in the w5-l1 brief.
// The learner switches between a direct-memory test and a chain (psychological continuity) test,
// and can toggle whether the general remembers the boy's flogging.

type Test = "memory" | "chain";

const STAGES = [
  { id: "boy", label: "The boy", note: "is flogged for stealing" },
  { id: "officer", label: "The young officer", note: "remembers the flogging" },
  { id: "general", label: "The old general", note: "remembers being the officer" },
];

const W = 640;
const H = 200;
const X = [110, 320, 530];
const Y = 70;

export function OfficerChain() {
  const [test, setTest] = useState<Test>("memory");
  const [genRemembersBoy, setGenRemembersBoy] = useState(false);

  const memoryLinks = { ob: true, go: true, gb: genRemembersBoy };
  const same = {
    ob: memoryLinks.ob,
    go: memoryLinks.go,
    gb: test === "memory" ? memoryLinks.gb : memoryLinks.gb || (memoryLinks.go && memoryLinks.ob),
  };
  const contradiction = same.ob && same.go && !same.gb;

  const verdictRow = (a: string, b: string, v: boolean, how: string) => (
    <tr>
      <td className="py-1 pr-3">
        {a} and {b}
      </td>
      <td className="py-1 pr-3 font-semibold" style={{ color: v ? C.good : C.bad }}>
        {v ? "same person" : "not the same person"}
      </td>
      <td className="py-1 text-muted">{how}</td>
    </tr>
  );

  return (
    <Frame
      title="The brave officer: memory versus chains of memory"
      caption="Reid's objection to Locke's memory criterion, in its standard telling. Switch the test and see where the contradiction appears and disappears."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={test === "memory"} onClick={() => setTest("memory")}>
          Locke&apos;s test: direct memory
        </Pill>
        <Pill active={test === "chain"} onClick={() => setTest("chain")}>
          The repair: overlapping chains
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Three stages: boy, officer, general. Test: ${test === "memory" ? "direct memory" : "chains of memory"}. ${contradiction ? "The result breaks transitivity: the general is the officer, the officer is the boy, but the general is not the boy." : "The verdicts are consistent."}`}
      >
        <defs>
          <marker id="b-officer-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
          </marker>
        </defs>
        {/* direct memory links: later remembers earlier */}
        <line x1={X[1] - 60} x2={X[0] + 60} y1={Y} y2={Y} stroke="currentColor" strokeWidth={2} markerEnd="url(#b-officer-arrow)" />
        <text x={(X[0] + X[1]) / 2} y={Y - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
          remembers
        </text>
        <line x1={X[2] - 60} x2={X[1] + 60} y1={Y} y2={Y} stroke="currentColor" strokeWidth={2} markerEnd="url(#b-officer-arrow)" />
        <text x={(X[1] + X[2]) / 2} y={Y - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
          remembers
        </text>
        {/* general to boy: direct memory, or chain */}
        <path
          d={`M ${X[2]} ${Y + 26} Q ${X[1]} ${Y + 110} ${X[0]} ${Y + 26}`}
          fill="none"
          stroke={same.gb ? C.good : C.bad}
          strokeWidth={2}
          strokeDasharray={genRemembersBoy ? undefined : "6 5"}
          markerEnd="url(#b-officer-arrow)"
        />
        <text x={X[1]} y={Y + 84} textAnchor="middle" fontSize="11" fill={same.gb ? C.good : C.bad}>
          {genRemembersBoy
            ? "remembers directly"
            : test === "chain"
              ? "no direct memory, but linked through the officer"
              : "no memory of the flogging: link broken"}
        </text>
        {STAGES.map((s, i) => (
          <g key={s.id}>
            <rect x={X[i] - 60} y={Y - 24} width={120} height={48} rx={8} fill="none" stroke={C.a} strokeWidth={2} />
            <text x={X[i]} y={Y - 4} textAnchor="middle" fontSize="12" fill="currentColor" fontWeight={600}>
              {s.label}
            </text>
            <text x={X[i]} y={Y + 12} textAnchor="middle" fontSize="10" fill={C.soft}>
              {s.note}
            </text>
          </g>
        ))}
        {contradiction && (
          <text x={W / 2} y={H - 6} textAnchor="middle" fontSize="12" fill={C.bad} fontWeight={600}>
            Transitivity broken: if A = B and B = C, then A must = C
          </text>
        )}
      </svg>

      <label className="mt-2 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={genRemembersBoy} onChange={(e) => setGenRemembersBoy(e.target.checked)} />
        The general still remembers the flogging
      </label>

      <table className="mt-3 w-full text-left text-sm">
        <tbody>
          {verdictRow("The officer", "the boy", same.ob, "the officer remembers the flogging")}
          {verdictRow("The general", "the officer", same.go, "the general remembers being the officer")}
          {verdictRow(
            "The general",
            "the boy",
            same.gb,
            genRemembersBoy ? "direct memory" : test === "chain" ? "an overlapping chain runs through the officer" : "no direct memory",
          )}
        </tbody>
      </table>
      <p className="mt-2 text-sm" aria-live="polite">
        {contradiction
          ? "Locke's test says the general is the officer and the officer is the boy, yet the general is not the boy. Identity cannot work like that, so something has to give."
          : test === "chain"
            ? "With overlapping chains, the general and the boy are linked through the officer, and the verdicts fit together. This is psychological continuity, the standard modern form of the view."
            : "With a direct memory, there is no contradiction. The trouble only comes when an old memory fades."}
      </p>
    </Frame>
  );
}

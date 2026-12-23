"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

const SCENARIOS = [
  {
    key: "study",
    label: "Studying word pairs",
    object: "Reading and trying to remember \"tree - cloud\"",
    monitor: "Judgment of learning: \"Will I remember this tomorrow?\"",
    control: "Decide: study it again, or move on",
  },
  {
    key: "tot",
    label: "A name on the tip of your tongue",
    object: "Searching memory for an actor's name",
    monitor: "Feeling of knowing: \"I know it, it starts with M\"",
    control: "Decide: keep searching, or give up for now",
  },
  {
    key: "test",
    label: "Answering a quiz question",
    object: "Choosing an answer",
    monitor: "Confidence: \"I'm about 70% sure\"",
    control: "Decide: submit, change the answer, or switch strategy",
  },
];

const W = 640;
const H = 250;

export function MetacognitionLevels() {
  const [k, setK] = useState(0);
  const s = SCENARIOS[k];
  return (
    <Frame
      title="Monitoring and control: Nelson and Narens's two levels"
      caption="A diagram of the framework, with example judgments and decisions for each situation. The examples are illustrations, not data."
    >
      <div className="flex flex-wrap gap-2">
        {SCENARIOS.map((sc, i) => (
          <Pill key={sc.key} active={k === i} onClick={() => setK(i)}>
            {sc.label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Two boxes. Meta level above, object level below. Object level: ${s.object}. Monitoring flows up: ${s.monitor}. Control flows down: ${s.control}.`}
      >
        <defs>
          <marker id="ml-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
          </marker>
        </defs>
        <rect x="170" y="14" width="300" height="56" rx="10" fill="none" stroke={C.a} strokeWidth="2" />
        <text x="320" y="38" textAnchor="middle" fontSize="14" fontWeight="600" fill="currentColor">
          Meta level
        </text>
        <text x="320" y="58" textAnchor="middle" fontSize="11" fill={C.soft}>
          a model of what the object level is doing
        </text>
        <rect x="170" y="180" width="300" height="56" rx="10" fill="none" stroke={C.b} strokeWidth="2" />
        <text x="320" y="204" textAnchor="middle" fontSize="14" fontWeight="600" fill="currentColor">
          Object level
        </text>
        <text x="320" y="224" textAnchor="middle" fontSize="11" fill={C.soft}>
          {s.object}
        </text>
        <line x1="230" y1="178" x2="230" y2="74" stroke="currentColor" strokeWidth="2" markerEnd="url(#ml-arrow)" />
        <line x1="410" y1="72" x2="410" y2="176" stroke="currentColor" strokeWidth="2" markerEnd="url(#ml-arrow)" />
        <text x="222" y="122" textAnchor="end" fontSize="13" fontWeight="600" fill={C.a}>
          Monitoring
        </text>
        <foreignObject x="0" y="132" width="220" height="44">
          <p style={{ fontSize: 11, textAlign: "right", margin: 0, lineHeight: 1.3 }}>{s.monitor}</p>
        </foreignObject>
        <text x="418" y="122" fontSize="13" fontWeight="600" fill={C.b}>
          Control
        </text>
        <foreignObject x="418" y="132" width="220" height="44">
          <p style={{ fontSize: 11, margin: 0, lineHeight: 1.3 }}>{s.control}</p>
        </foreignObject>
      </svg>
    </Frame>
  );
}

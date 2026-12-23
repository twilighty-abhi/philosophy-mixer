"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Field = { key: string; label: string; technique: string; placeholder: string };

const FIELDS: Field[] = [
  { key: "behaviour", label: "Behaviour, in one sentence", technique: "Goal setting (behaviour)", placeholder: "Walk for 20 minutes after lunch on weekdays" },
  { key: "comb", label: "COM-B diagnosis: which condition is weakest, and why?", technique: "From lesson 1 of this week", placeholder: "Opportunity: meetings run into lunch" },
  { key: "environment", label: "One change to your surroundings", technique: "Restructuring the environment; prompts and cues", placeholder: "Keep walking shoes under my desk" },
  { key: "ifthen", label: "One if-then plan", technique: "Action planning", placeholder: "When I close my lunch box, I will put on my shoes and go out" },
  { key: "monitor", label: "How you will record progress", technique: "Self-monitoring", placeholder: "Tick a paper calendar on the fridge" },
  { key: "social", label: "Who you will report progress to", technique: "Social support", placeholder: "Send my week's ticks to my sister on Sunday" },
  { key: "lapse", label: "Lapse plan: if I miss, then ...", technique: "Action planning (for a lapse)", placeholder: "If I miss two days, then I restart with a five-minute walk" },
];

const MONITOR_TYPES = [
  { key: "head", label: "Keep track in my head", physical: false },
  { key: "paper", label: "Write it down or tick a calendar", physical: true },
  { key: "app", label: "Log it in an app or device", physical: true },
];

function addWeeks(weeks: number) {
  const d = new Date();
  d.setDate(d.getDate() + weeks * 7);
  return d.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
}

export function ChangePlan() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [monitorType, setMonitorType] = useState("paper");
  const [show, setShow] = useState(false);
  const filled = FIELDS.filter((f) => (values[f.key] ?? "").trim()).length;
  const physical = MONITOR_TYPES.find((m) => m.key === monitorType)!.physical;
  const isPublic = (values.social ?? "").trim().length > 0;

  return (
    <Frame
      title="Your personal change plan"
      caption="A planning template, not a measurement. Each step names the technique it uses, from the 93-item taxonomy (Michie and colleagues 2013), so you can look up its evidence. The monitoring note follows Harkin and colleagues (2016): monitoring helped more when it was physically recorded or reported to others. Nothing you type is saved when you leave the page."
    >
      <ol className="space-y-3">
        {FIELDS.map((f, i) => (
          <li key={f.key}>
            <label className="block text-sm">
              <span className="font-medium">
                {String.fromCharCode(97 + i)}. {f.label}
              </span>
              <span className="text-muted"> · {f.technique}</span>
              <input
                type="text"
                value={values[f.key] ?? ""}
                onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                placeholder={f.placeholder}
                className="mt-1 w-full rounded-lg border border-line bg-transparent px-3 py-2"
              />
            </label>
            {f.key === "monitor" && (
              <div className="mt-2 flex flex-wrap gap-2">
                {MONITOR_TYPES.map((m) => (
                  <Pill key={m.key} active={monitorType === m.key} onClick={() => setMonitorType(m.key)}>
                    {m.label}
                  </Pill>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>

      <svg viewBox="0 0 640 30" className="mt-3 w-full" role="img" aria-label={`${filled} of ${FIELDS.length} plan steps filled in.`}>
        {FIELDS.map((f, i) => (
          <rect key={f.key} x={i * (640 / FIELDS.length) + 2} y={4} width={640 / FIELDS.length - 4} height={22} rx={4} fill={(values[f.key] ?? "").trim() ? C.good : C.grid} style={{ transition: "fill 300ms" }} />
        ))}
      </svg>
      <ul className="mt-2 space-y-1 text-sm">
        <li style={{ color: physical ? undefined : C.bad }}>
          {physical ? "✓ Your monitoring is recorded outside your head." : "• Keeping track in your head is the weakest option: in the monitoring meta-analysis, effects were larger when progress was physically recorded."}
        </li>
        <li style={{ color: isPublic ? undefined : C.bad }}>
          {isPublic ? "✓ You will report progress to someone." : "• Consider reporting progress to someone: effects were also larger when results were made public."}
        </li>
      </ul>

      <button
        type="button"
        disabled={filled < 3}
        onClick={() => setShow(true)}
        className="mt-3 rounded-full border border-foreground bg-foreground px-4 py-1 text-sm text-background disabled:opacity-40"
      >
        Show my one-page plan
      </button>
      {show && (
        <div className="mt-3 rounded-lg border border-line p-4 text-sm">
          <p className="font-semibold">{(values.behaviour ?? "").trim() || "My behaviour"}</p>
          <dl className="mt-2 grid gap-1 sm:grid-cols-[12rem_1fr]">
            {FIELDS.slice(1).map((f) => (
              <div key={f.key} className="contents">
                <dt className="text-muted">{f.technique}</dt>
                <dd>{(values[f.key] ?? "").trim() || <span className="text-muted">not filled in</span>}</dd>
              </div>
            ))}
            <dt className="text-muted">Review dates</dt>
            <dd>
              4 weeks: <strong>{addWeeks(4)}</strong> · 12 weeks: <strong>{addWeeks(12)}</strong>
            </dd>
          </dl>
          <p className="mt-2 text-muted">Change one thing at a time, compare with a normal week, and drop what does not work.</p>
        </div>
      )}
    </Frame>
  );
}

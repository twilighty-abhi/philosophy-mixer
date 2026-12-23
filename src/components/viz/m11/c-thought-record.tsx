"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

type Row = { stoic: [string, string]; cbt: [string, string] };

const SCENES: Record<string, { label: string; rows: Row[] }> = {
  reply: {
    label: "No reply from a friend",
    rows: [
      {
        stoic: ["Event", "A friend has not answered your message for two days."],
        cbt: ["Situation", "A friend has not answered your message for two days."],
      },
      {
        stoic: ["Impression", "\"She is ignoring me, and that is truly bad.\""],
        cbt: ["Automatic thought and feeling", "\"She is annoyed with me.\" Feeling: anxious."],
      },
      {
        stoic: ["Is it up to me?", "Her reply is not. My message, and how I treat her, are."],
        cbt: ["Evidence for", "She usually replies within hours."],
      },
      {
        stoic: ["Is the value judgement correct?", "Even if she is annoyed, that does not damage my character. It is not a true harm."],
        cbt: ["Evidence against", "She said this week would be busy. Her last message was warm."],
      },
      {
        stoic: ["Response", "Withhold assent. Check in kindly once, and let the rest go."],
        cbt: ["Balanced thought", "\"She is probably busy. If something is wrong, I can ask.\""],
      },
    ],
  },
  work: {
    label: "A mistake at work",
    rows: [
      {
        stoic: ["Event", "You sent a report with an error, and your manager pointed it out."],
        cbt: ["Situation", "You sent a report with an error, and your manager pointed it out."],
      },
      {
        stoic: ["Impression", "\"My reputation is ruined, and that is a disaster.\""],
        cbt: ["Automatic thought and feeling", "\"I am useless at this job.\" Feeling: ashamed."],
      },
      {
        stoic: ["Is it up to me?", "My manager's opinion is not. Fixing the error, and checking more carefully next time, are."],
        cbt: ["Evidence for", "This is the second error this month."],
      },
      {
        stoic: ["Is the value judgement correct?", "Reputation is outside my power, so it cannot be my true good. Doing the work well is."],
        cbt: ["Evidence against", "Most of my reports have had no errors. My manager asked me to lead the next one."],
      },
      {
        stoic: ["Response", "Correct the report, own the mistake plainly, and attend to the next task."],
        cbt: ["Balanced thought", "\"I made a mistake, which everyone does. I am not useless.\""],
      },
    ],
  },
};

export function ThoughtRecord() {
  const [scene, setScene] = useState("reply");
  const [step, setStep] = useState(1);
  const [before, setBefore] = useState(80);
  const [after, setAfter] = useState(80);
  const rows = SCENES[scene].rows;
  const shown = rows.slice(0, step);
  const finished = step >= rows.length;

  return (
    <Frame
      title="One event, two methods: a Stoic reappraisal and a CBT thought record"
      caption="Worked examples showing the structure of each method, not therapy. The belief ratings are your own guesses about the example, not a measure of anything. Notice the different questions: CBT asks whether the thought is accurate; the Stoic asks whether it is about something up to you, and whether the value judgement is correct."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(SCENES).map(([k, v]) => (
          <Pill
            key={k}
            active={scene === k}
            onClick={() => {
              setScene(k);
              setStep(1);
            }}
          >
            {v.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
        <p className="font-semibold" style={{ color: C.a }}>
          Stoic (Epictetus)
        </p>
        <p className="font-semibold" style={{ color: C.b }}>
          CBT thought record (Beck)
        </p>
        {shown.map((r, i) => (
          <div key={i} className="contents">
            <div className="rounded-lg border border-line p-2" style={{ borderLeft: `4px solid ${C.a}` }}>
              <p className="text-xs uppercase tracking-wide text-muted">{r.stoic[0]}</p>
              <p className="mt-1">{r.stoic[1]}</p>
            </div>
            <div className="rounded-lg border border-line p-2" style={{ borderLeft: `4px solid ${C.b}` }}>
              <p className="text-xs uppercase tracking-wide text-muted">{r.cbt[0]}</p>
              <p className="mt-1">{r.cbt[1]}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1 hover:border-foreground/40 disabled:opacity-40"
          disabled={finished}
          onClick={() => setStep((s) => Math.min(rows.length, s + 1))}
        >
          Next step
        </button>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setStep(1)}>
          Start again
        </button>
        <span className="text-muted" aria-live="polite">
          Step {step} of {rows.length}
        </span>
      </div>
      {step >= 2 && (
        <div className="mt-4 space-y-2">
          <Slider label="Belief in the first thought" value={before} min={0} max={100} step={5} onChange={setBefore} format={(v) => `${v}`} />
          {finished && <Slider label="Belief after the record" value={after} min={0} max={100} step={5} onChange={setAfter} format={(v) => `${v}`} />}
          {finished && (
            <svg viewBox="0 0 400 70" className="w-full max-w-md" role="img" aria-label={`Your self-rated belief in the first thought: ${before} out of 100 before, ${after} after.`}>
              {[
                ["Before", before, C.soft],
                ["After", after, C.b],
              ].map(([lab, v, col], i) => (
                <g key={lab as string}>
                  <text x={0} y={22 + i * 30} fontSize="12" fill="currentColor">
                    {lab as string}
                  </text>
                  <rect x={60} y={10 + i * 30} width={300} height={16} rx={3} fill={C.grid} />
                  <rect x={60} y={10 + i * 30} width={(300 * (v as number)) / 100} height={16} rx={3} fill={col as string} />
                  <text x={368} y={22 + i * 30} fontSize="12" fill="currentColor">
                    {v as number}
                  </text>
                </g>
              ))}
            </svg>
          )}
        </div>
      )}
    </Frame>
  );
}

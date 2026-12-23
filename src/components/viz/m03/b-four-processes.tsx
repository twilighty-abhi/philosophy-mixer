"use client";

import { useEffect, useState } from "react";
import { C, Frame, Pill } from "../shared";

const W = 640;
const H = 200;

type Stage = "attention" | "retention" | "reproduction" | "motivation";
const STAGES: { key: Stage; name: string; need: string; blocked: string }[] = [
  { key: "attention", name: "Attention", need: "notice the model", blocked: "The child was looking at something else and never noticed what the adult did. Nothing was learned." },
  { key: "retention", name: "Retention", need: "remember it", blocked: "The child noticed, but the memory did not last until the chance to act. Nothing is left to copy." },
  { key: "reproduction", name: "Reproduction", need: "be able to do it", blocked: "The child remembers the action but cannot physically do it, for example it needs more strength or skill." },
  { key: "motivation", name: "Motivation", need: "have a reason to", blocked: "The child has learned the action and could do it, but has no reason to. It is learned, but not shown." },
];

type Vicarious = "rewarded" | "none" | "punished";

export function FourProcesses() {
  const [blocked, setBlocked] = useState<Record<Stage, boolean>>({ attention: false, retention: false, reproduction: false, motivation: false });
  const [vic, setVic] = useState<Vicarious>("none");
  const [pos, setPos] = useState(0); // animation progress, 0 to 5

  const motivationOff = blocked.motivation || vic === "punished";
  const firstBlock = STAGES.findIndex((s) => (s.key === "motivation" ? motivationOff : blocked[s.key]));
  const stopAt = firstBlock === -1 ? 5 : firstBlock + 0.5;

  useEffect(() => {
    if (pos >= stopAt) return;
    const id = setTimeout(() => setPos((p) => Math.min(stopAt, p + 0.05)), 20);
    return () => clearTimeout(id);
  }, [pos, stopAt]);

  function restart() {
    setPos(0);
  }

  const x0 = 40;
  const step = (W - 80) / 5;
  const cx = (i: number) => x0 + step * i;
  const performed = firstBlock === -1;
  const learnedNotShown = firstBlock === 3;
  const message =
    firstBlock === -1
      ? vic === "rewarded"
        ? "All four steps are in place, and the child saw the model rewarded, which adds motivation. The action is performed."
        : "All four steps are in place. The action is performed."
      : firstBlock === 3 && vic === "punished" && !blocked.motivation
        ? "The child saw the model punished, so there is no reason to act. The action was still learned: given a reason later, the child can show it."
        : STAGES[firstBlock].blocked;

  return (
    <Frame
      title="Try it: the four steps from watching to doing"
      caption="A diagram of Bandura's four processes, not data. Block a step, or change what happens to the model, to see where watching stops turning into doing."
    >
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Block a step:</span>
        {STAGES.map((s) => (
          <label key={s.key} className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={blocked[s.key]}
              onChange={(e) => {
                setBlocked({ ...blocked, [s.key]: e.target.checked });
                restart();
              }}
            />
            {s.name}
          </label>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">What happens to the model:</span>
        {(["rewarded", "none", "punished"] as Vicarious[]).map((v) => (
          <Pill
            key={v}
            active={vic === v}
            onClick={() => {
              setVic(v);
              restart();
            }}
          >
            {v === "rewarded" ? "Praised" : v === "none" ? "Nothing" : "Told off"}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Flow from watching a model through attention, retention, reproduction and motivation. ${performed ? "The action is performed." : learnedNotShown ? "The action is learned but not performed." : `Stopped at ${STAGES[firstBlock].name.toLowerCase()}.`}`}
      >
        <line x1={cx(0)} x2={cx(5)} y1={80} y2={80} stroke={C.grid} strokeWidth="4" />
        <line x1={cx(0)} x2={cx(pos)} y1={80} y2={80} stroke={C.a} strokeWidth="4" />
        <g>
          <circle cx={cx(0)} cy={80} r={22} fill={C.b} />
          <text x={cx(0)} y={84} textAnchor="middle" fontSize="11" fill="#fff">
            watch
          </text>
          <text x={cx(0)} y={124} textAnchor="middle" fontSize="11" fill={C.soft}>
            model acts
          </text>
        </g>
        {STAGES.map((s, i) => {
          const isBlocked = s.key === "motivation" ? motivationOff : blocked[s.key];
          const reached = pos >= i + 1 - 0.01;
          return (
            <g key={s.key}>
              <rect
                x={cx(i + 1) - 44}
                y={56}
                width={88}
                height={48}
                rx="8"
                fill={reached ? "color-mix(in oklab, #2f7ed8 18%, transparent)" : "none"}
                stroke={isBlocked ? C.bad : reached ? C.a : C.soft}
                strokeWidth={isBlocked ? 2.5 : 1.5}
              />
              <text x={cx(i + 1)} y={78} textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">
                {s.name}
              </text>
              <text x={cx(i + 1)} y={94} textAnchor="middle" fontSize="10" fill={C.soft}>
                {s.need}
              </text>
              {isBlocked && (
                <g>
                  <line x1={cx(i + 1) - 52} x2={cx(i + 1) - 44} y1={70} y2={90} stroke={C.bad} strokeWidth="3" />
                  <text x={cx(i + 1)} y={124} textAnchor="middle" fontSize="11" fill={C.bad}>
                    blocked
                  </text>
                </g>
              )}
            </g>
          );
        })}
        <circle cx={cx(pos)} cy={80} r={7} fill={C.a} />
        <g opacity={performed && pos >= 5 ? 1 : 0.25}>
          <circle cx={cx(5)} cy={80} r={22} fill={performed ? C.good : C.soft} />
          <text x={cx(5)} y={84} textAnchor="middle" fontSize="11" fill="#fff">
            do
          </text>
          <text x={cx(5)} y={124} textAnchor="middle" fontSize="11" fill={C.soft}>
            action shown
          </text>
        </g>
        <text x={cx(0)} y={170} fontSize="12" fill="currentColor">
          {learnedNotShown ? "Learned: yes. Shown: no." : performed ? "Learned: yes. Shown: yes." : firstBlock <= 1 ? "Learned: no. Shown: no." : "Learned: yes. Shown: no (cannot do it)."}
        </text>
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {message}
      </p>
    </Frame>
  );
}

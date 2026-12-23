"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Recognition practice with fictional groups. The indicators are the descriptive warning signs that researchers
// and ex-member accounts describe; they are not diagnostic criteria.
const SIGNS = [
  { id: "ties", text: "Pressure to cut ties with outsiders" },
  { id: "leader", text: "A leader presented as uniquely authoritative" },
  { id: "question", text: "Punishment for questioning" },
  { id: "demands", text: "Demands for time and money that keep growing" },
  { id: "usthem", text: "An us-versus-them story about the outside world" },
] as const;
type Sign = (typeof SIGNS)[number]["id"];

const GROUPS: { name: string; text: string; signs: Sign[]; verdict: string }[] = [
  {
    name: "The Ridgeway Harriers",
    text: "A running club that trains at 6 am five days a week and expects members to enter two races a year. The coach is respected and blunt. Members often skip parties before races. People drop out all the time, and those who leave are still invited to the summer barbecue.",
    signs: [],
    verdict: "High demand, but open. The commitment is heavy and chosen, questioning the coach is normal, and leaving costs nothing socially. Demanding is not the same as controlling.",
  },
  {
    name: "The Quiet Hill community",
    text: "A small religious community with unusual beliefs and strict dietary rules. Members live ordinary working lives, visit family freely and argue openly about doctrine at weekly meetings. Some leave; they keep friends inside.",
    signs: [],
    verdict: "Unusual, but none of the indicators are present. Researchers stress that unusual beliefs alone are not the concern: control, exploitation and harm are.",
  },
  {
    name: "The Lantern Circle",
    text: "A self-improvement group whose founder is described as the only person who truly understands the method. Members who raise doubts are told they are \"not ready\" and are moved to the back of sessions. Course fees rise with each level, and senior members are expected to volunteer most evenings. Outsiders, including family, are described as \"asleep\" and a drain on members' progress.",
    signs: ["ties", "leader", "question", "demands", "usthem"],
    verdict: "All five indicators appear, and they reinforce one another. This is the kind of pattern the research describes, though in a real case careful judgement would still be needed.",
  },
];

export function GroupWarningSigns() {
  const [g, setG] = useState(0);
  const [ticked, setTicked] = useState<Sign[]>([]);
  const [shown, setShown] = useState(false);
  const group = GROUPS[g];

  function pick(k: number) {
    setG(k);
    setTicked([]);
    setShown(false);
  }

  const hits = ticked.filter((t) => group.signs.includes(t)).length;
  const missed = group.signs.filter((s) => !ticked.includes(s)).length;
  const extra = ticked.filter((t) => !group.signs.includes(t)).length;

  return (
    <Frame
      title="Try it: which warning signs do you see?"
      caption="Recognition practice with invented groups. The five indicators are descriptive warning signs that researchers and former members describe. They are not diagnostic criteria, and popular checklists (such as the BITE model) are not validated scientific instruments."
    >
      <div className="flex flex-wrap gap-2">
        {GROUPS.map((gr, k) => (
          <Pill key={gr.name} active={g === k} onClick={() => pick(k)}>
            {gr.name}
          </Pill>
        ))}
      </div>
      <p className="mt-3 text-sm">{group.text}</p>
      <fieldset className="mt-3">
        <legend className="text-sm text-muted">Tick each sign you think is present.</legend>
        <ul className="mt-2 space-y-1 text-sm">
          {SIGNS.map((s) => {
            const checked = ticked.includes(s.id);
            const present = group.signs.includes(s.id);
            return (
              <li key={s.id}>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => setTicked(checked ? ticked.filter((t) => t !== s.id) : [...ticked, s.id])}
                  />
                  <span>{s.text}</span>
                  {shown && (
                    <span style={{ color: present === checked ? C.good : C.bad }}>
                      {present ? (checked ? "present, and you spotted it" : "present, missed") : checked ? "not in this description" : ""}
                    </span>
                  )}
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>
      <button type="button" className="mt-3 rounded-full border border-foreground bg-foreground px-4 py-1 text-sm text-background" onClick={() => setShown(true)}>
        Check
      </button>
      {shown && (
        <div className="mt-3 rounded-lg border border-line p-3 text-sm" aria-live="polite">
          <p>
            You spotted {hits} of {group.signs.length} {group.signs.length === 1 ? "sign" : "signs"} present
            {missed ? `, missed ${missed}` : ""}
            {extra ? `, and ticked ${extra} not in the description` : ""}.
          </p>
          <p className="mt-1">{group.verdict}</p>
        </div>
      )}
    </Frame>
  );
}

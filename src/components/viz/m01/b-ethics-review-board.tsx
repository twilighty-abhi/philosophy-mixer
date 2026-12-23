"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// A role-play with invented proposals. There is no single correct verdict; the point is the questions.
type Proposal = { title: string; text: string; main: string; questions: string[]; safeguards: string };

const PROPOSALS: Proposal[] = [
  {
    title: "A deceptive memory study",
    text: "Students are told the study is about reading speed. In fact it tests whether a misleading question changes what they remember of a short video.",
    main: "Respect for persons",
    questions: [
      "Is deception necessary, or would an honest description work just as well?",
      "Does the study have real value?",
      "Is the risk minimal?",
      "Will participants be told the truth as early as possible, and offered the chance to withdraw their data?",
    ],
    safeguards: "The usual safeguards for deception: use it only when no honest design works, keep risk minimal, debrief promptly, and let people withdraw their data.",
  },
  {
    title: "An online mood experiment",
    text: "An app company quietly changes what 200,000 users see, making their feeds slightly gloomier, then measures the mood of what they post. Users agreed to the terms of service when they signed up.",
    main: "Respect for persons",
    questions: [
      "Do terms of service count as informed consent for research?",
      "Can users opt out?",
      "Could vulnerable users, such as people who are already depressed, be harmed?",
      "Will the data be de-identified, and could people be re-identified from what they posted?",
    ],
    safeguards: "This is close to the Facebook case later in this lesson, where the journal's own editors raised concerns about informed consent and opting out.",
  },
  {
    title: "Filming children at play",
    text: "Researchers video children's play in a school playground to study how they share toys.",
    main: "Respect for persons",
    questions: [
      "Who gives consent for the children, and do the children themselves agree?",
      "Who will see the video, and how will it be stored?",
      "Are faces identifiable, and can a family withdraw later?",
      "Could the study be done with notes instead of video?",
    ],
    safeguards: "Children have reduced autonomy, so they need extra protection, and video is rich data that is hard to make anonymous.",
  },
  {
    title: "A rat maze study",
    text: "A lab plans to train 60 rats on a maze, keeping them mildly hungry so that food rewards motivate them.",
    main: "The 3Rs (animal research)",
    questions: [
      "Replacement: could the question be answered without animals, for example with a computer model?",
      "Reduction: are 60 rats needed, or would fewer give a clear answer?",
      "Refinement: can the hunger and any other suffering be kept to a minimum?",
      "Has an animal-care committee reviewed it?",
    ],
    safeguards: "Animal studies go to an animal-care committee, which applies the 3Rs: replace, reduce, refine.",
  },
];

const VERDICTS = ["Approve", "Approve with changes", "Reject"] as const;
const PRINCIPLES = ["Respect for persons", "Beneficence", "Justice", "The 3Rs (animal research)"];

export function EthicsReviewBoard() {
  const [i, setI] = useState(0);
  const [verdict, setVerdict] = useState<string | null>(null);
  const [principle, setPrinciple] = useState<string | null>(null);
  const p = PROPOSALS[i];
  const ready = verdict && principle;

  function go(n: number) {
    setI(n);
    setVerdict(null);
    setPrinciple(null);
  }

  return (
    <Frame
      title="Role-play: you are on the ethics review board"
      caption="Invented proposals for practice. Real boards differ by country and institution, and there is no single right verdict. Several principles usually apply; the one shown is the main issue to start from."
    >
      <div className="flex flex-wrap gap-2">
        {PROPOSALS.map((x, n) => (
          <Pill key={x.title} active={i === n} onClick={() => go(n)}>
            {n + 1}. {x.title}
          </Pill>
        ))}
      </div>
      <p className="mt-4">{p.text}</p>
      <p className="mt-4 text-sm font-semibold">Your verdict</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {VERDICTS.map((v) => (
          <Pill key={v} active={verdict === v} onClick={() => setVerdict(v)}>
            {v}
          </Pill>
        ))}
      </div>
      <p className="mt-3 text-sm font-semibold">Main principle at stake</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {PRINCIPLES.map((v) => (
          <Pill key={v} active={principle === v} onClick={() => setPrinciple(v)}>
            {v}
          </Pill>
        ))}
      </div>
      <div className="mt-4 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        {ready ? (
          <>
            <p>
              You chose <strong>{verdict?.toLowerCase()}</strong>, citing <strong>{principle?.toLowerCase()}</strong>.{" "}
              <span style={{ color: principle === p.main ? C.good : C.b }}>
                {principle === p.main ? "That is the main issue here." : `The main issue here is ${p.main.toLowerCase()}, though yours may matter too.`}
              </span>
            </p>
            <p className="mt-2 font-semibold">Questions a board would ask</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {p.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
            <p className="mt-2 text-muted">{p.safeguards}</p>
            {i < PROPOSALS.length - 1 && (
              <button type="button" className="mt-2 text-accent underline underline-offset-2" onClick={() => go(i + 1)}>
                Next proposal
              </button>
            )}
          </>
        ) : (
          <p className="text-muted">Choose a verdict and a principle to see the questions a board would ask.</p>
        )}
      </div>
    </Frame>
  );
}

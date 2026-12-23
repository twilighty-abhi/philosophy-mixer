"use client";

import Link from "next/link";
import { useState } from "react";
import { Btn, Card, Intro, PastAttempts, SaveNote, Typical, useLabResults } from "./kit";

type FieldId = "question" | "hypothesis" | "measure" | "sample" | "stopping" | "analysis" | "against";
type Fields = Record<FieldId, string>;
type PreregData = { v: 1; fields: Fields; paragraph: string };

const MAX_LEN = 600;

const FIELDS: { id: FieldId; label: string; hint: string; rows: number; needsNumber?: boolean }[] = [
  {
    id: "question",
    label: "Your question",
    hint: "One sentence. Something you could actually find out, about yourself or about other people.",
    rows: 2,
  },
  {
    id: "hypothesis",
    label: "Hypothesis",
    hint: "What you expect, including the direction: which group, condition or time will be higher or lower.",
    rows: 2,
  },
  {
    id: "measure",
    label: "What will be measured",
    hint: "The one main outcome and exactly how you will score it, so someone else could score it the same way.",
    rows: 2,
  },
  {
    id: "sample",
    label: "Sample size",
    hint: "How many people, days or trials, as a number, and why that many.",
    rows: 2,
    needsNumber: true,
  },
  {
    id: "stopping",
    label: "Stopping rule",
    hint: "When data collection ends, decided now. For example: after the planned number, whatever the results look like.",
    rows: 2,
  },
  {
    id: "analysis",
    label: "The one analysis that will count",
    hint: "The single comparison or test that decides the question, including any exclusions. Everything else is exploratory.",
    rows: 2,
  },
  {
    id: "against",
    label: "What result would count against the hypothesis",
    hint: "The result that would make you say the hypothesis was not supported. Be specific.",
    rows: 2,
  },
];

const EMPTY: Fields = { question: "", hypothesis: "", measure: "", sample: "", stopping: "", analysis: "", against: "" };

const EXAMPLE: Fields = {
  question: "Do I remember word lists better a week later if I practise them by recalling rather than by rereading?",
  hypothesis: "Lists I practise by recalling will have more words remembered after one week than lists I practise by rereading",
  measure:
    "The number of words out of 12 that I type from memory in 90 seconds, one week after studying, counting exact matches and one-letter typos",
  sample: "10 pairs of lists, which is as many as I can fit into one month; a coin flip decides which list in each pair I recall",
  stopping: "Stop after the tenth pair whatever the scores look like, and do not look at any one-week scores before then",
  analysis:
    "The average of (recalled-list score minus reread-list score) across the 10 pairs, with a paired t-test, two-sided, at .05; no pairs dropped",
  against: "An average difference of zero or below, or a p-value of .05 or more, counts against the hypothesis",
};

function words(s: string) {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

/** Completeness only: is each part filled in with a few words (and a number where one is needed)? */
function check(id: FieldId, value: string): string | null {
  const f = FIELDS.find((x) => x.id === id)!;
  if (!value.trim()) return "Not filled in yet.";
  if (words(value) < 3) return "Add a few more words.";
  if (f.needsNumber && !/\d/.test(value)) return "Include the number.";
  return null;
}

/** Ends a part with a full stop unless it already ends with one, a question mark or an exclamation mark. */
function sentence(s: string) {
  const t = s.trim().replace(/[\s.;:,]+$/, "");
  if (!t) return "";
  return /[?!]$/.test(t) ? t : `${t}.`;
}

function assemble(f: Fields) {
  return [
    `Question: ${sentence(f.question)}`,
    `Hypothesis: ${sentence(f.hypothesis)}`,
    `What will be measured: ${sentence(f.measure)}`,
    `Sample size: ${sentence(f.sample)}`,
    `Stopping rule: ${sentence(f.stopping)}`,
    `The one analysis that will count: ${sentence(f.analysis)} Any other analysis will be reported as exploratory.`,
    `This result would count against the hypothesis: ${sentence(f.against)}`,
  ].join(" ");
}

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

export function PreregistrationLab() {
  const { results, status, saveState, save } = useLabResults<PreregData>("preregistration-writer");
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<FieldId, boolean>>>({});
  const [savedText, setSavedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const problems = Object.fromEntries(FIELDS.map((f) => [f.id, check(f.id, fields[f.id])])) as Record<FieldId, string | null>;
  const done = FIELDS.filter((f) => !problems[f.id]).length;
  const complete = done === FIELDS.length;
  const paragraph = complete ? assemble(fields) : "";
  const isSaved = complete && paragraph === savedText;

  function update(id: FieldId, value: string) {
    setFields((f) => ({ ...f, [id]: value.slice(0, MAX_LEN) }));
    setCopied(false);
  }

  async function keep() {
    if (!complete || isSaved) return;
    const text = paragraph;
    if (await save({ v: 1, fields: { ...fields }, paragraph: text })) setSavedText(text);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(paragraph);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-6">
      <Intro>
        <p>
          A <strong>preregistration</strong> is a plan written and time-stamped before any data are collected: what you
          expect, what you will measure, how much data you will collect, and the one analysis that will decide it. Later,
          anyone can tell the analysis you planned apart from the ones you tried after seeing the data.
        </p>
        <p>
          Write one for a question of your own. If you did the{" "}
          <Link href="/labs/fish-for-significance" className="text-accent underline underline-offset-2">
            fish for significance
          </Link>{" "}
          lab, each part below closes one of the doors you used there: choosing the outcome, the subgroup, the exclusions
          or the moment to stop after seeing the results.
        </p>
        <p className="text-sm text-muted">
          This page checks only that each part is filled in. It cannot tell whether your plan is a good one. When every
          part is done it assembles the paragraph, and saving it keeps a dated copy in your past attempts.
        </p>
      </Intro>

      <Card title="Write your preregistration">
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            void keep();
          }}
        >
          {FIELDS.map((f, i) => {
            const problem = problems[f.id];
            const show = touched[f.id] && problem;
            return (
              <div key={f.id} className="space-y-1">
                <label htmlFor={`prereg-${f.id}`} className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-medium">
                  <span>
                    {i + 1}. {f.label}
                  </span>
                  <span className={`text-xs font-normal ${problem ? "text-muted" : "text-emerald-700 dark:text-emerald-400"}`}>
                    {problem ? "to do" : "✓ filled in"}
                  </span>
                </label>
                <p id={`prereg-${f.id}-hint`} className="text-xs text-muted">
                  {f.hint}
                </p>
                <textarea
                  id={`prereg-${f.id}`}
                  rows={f.rows}
                  value={fields[f.id]}
                  maxLength={MAX_LEN}
                  onChange={(e) => update(f.id, e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, [f.id]: true }))}
                  aria-describedby={`prereg-${f.id}-hint${show ? ` prereg-${f.id}-problem` : ""}`}
                  aria-invalid={show ? true : undefined}
                  className="w-full rounded-lg border border-line bg-background p-3 text-sm"
                />
                {show && (
                  <p id={`prereg-${f.id}-problem`} className="text-xs text-red-700 dark:text-red-300">
                    {problem}
                  </p>
                )}
              </div>
            );
          })}

          <div className="rounded-lg border border-line px-4 py-3 text-sm" role="status">
            {complete ? "All seven parts are filled in." : `${done} of ${FIELDS.length} parts filled in.`}
          </div>

          <details className="rounded-lg border border-line px-4 py-3 text-sm">
            <summary className="cursor-pointer font-medium">See a worked example</summary>
            <dl className="mt-3 space-y-2">
              {FIELDS.map((f) => (
                <div key={f.id}>
                  <dt className="text-xs text-muted">{f.label}</dt>
                  <dd>{EXAMPLE[f.id]}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-muted">
              A made-up plan to show the shape. One person&apos;s ten pairs of lists would still be a small, noisy test.
            </p>
          </details>

          {complete && (
            <div className="space-y-3">
              <h3 className="font-semibold">Your preregistration</h3>
              <p className="rounded-lg bg-background px-4 py-3 text-[0.95rem] leading-relaxed">{paragraph}</p>
              <div className="flex flex-wrap items-center gap-3">
                <Btn type="submit" disabled={isSaved}>
                  {isSaved ? "Saved" : "Save as a past attempt"}
                </Btn>
                <Btn kind="secondary" onClick={() => void copy()}>
                  {copied ? "Copied" : "Copy the paragraph"}
                </Btn>
                <SaveNote state={saveState} />
              </div>
            </div>
          )}
        </form>
      </Card>

      <Typical
        sources={[
          { text: "Nosek, Ebersole, DeHaven and Mellor (2018). The preregistration revolution. PNAS 115(11).", doi: "10.1073/pnas.1708274114" },
          { text: "Simmons, Nelson and Simonsohn (2011). False-positive psychology. Psychological Science 22(11).", doi: "10.1177/0956797611417632" },
          { text: "Kerr (1998). HARKing: hypothesizing after the results are known. Personality and Social Psychology Review 2(3).", doi: "10.1207/s15327957pspr0203_4" },
          { text: "Scheel, Schijen and Lakens (2021). An excess of positive results: comparing the standard psychology literature with Registered Reports. Advances in Methods and Practices in Psychological Science 4(2).", doi: "10.1177/25152459211007467" },
          { text: "Protzko et al. (2023). High replicability of newly discovered social-behavioural findings is achievable. Nature Human Behaviour (retracted September 2024).", doi: "10.1038/s41562-023-01749-9" },
          { text: "Course library: Module 0, lesson w2-l3 (the replication crisis and open science); replication file entry p-hacking-flexibility (status: replicated)." },
        ]}
      >
        <p>
          <strong>What it protects against.</strong> Preregistration means writing and time-stamping your hypotheses,
          design and analysis plan before collecting data, so that planned and exploratory analyses can be told apart.
          Nosek and colleagues (2018) put it as separating prediction from postdiction. That targets two questionable
          research practices:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>p-hacking</strong>: trying many analyses, outcomes, subgroups or stopping rules until p drops below .05,
            and reporting only the winner. Simmons, Nelson and Simonsohn (2011) showed by simulation that ordinary
            flexibility of this kind produced false positives about 61% of the time when four common flexibilities were
            combined, against the nominal 5% (a figure the course library takes from summaries of the paper).
          </li>
          <li>
            <strong>HARKing</strong>, hypothesising after the results are known: presenting a hypothesis formed after
            seeing the data as if it had been planned (Kerr, 1998).
          </li>
        </ul>
        <p>
          Many people do these things without noticing, which is why writing the plan down first helps even honest
          researchers. Exploratory analysis is still allowed; it is simply labelled as exploratory.
        </p>
        <p>
          <strong>What it does not protect against.</strong> A preregistration does not guarantee a true result: it makes
          the evidence easier to judge, and it does not fix a weak design. A plan for a study that is too small is still a
          plan for a noisy study. It also only helps if readers check that the paper did what the plan said. A 2023 paper
          by Protzko and colleagues, reporting that findings produced with rigour-enhancing practices replicated 86% of the
          time, was retracted in September 2024 after concerns about transparency and the accuracy of its preregistration
          claims.
        </p>
        <p>
          <strong>A step further.</strong> In a Registered Report, a journal accepts the paper on the strength of its
          question and method before the results exist. Scheel, Schijen and Lakens (2021) found 44% positive results in
          Registered Reports against 96% in standard papers. How much preregistration and Registered Reports improve
          findings in practice, and how much work they add for researchers, is still debated.
        </p>
      </Typical>

      <PastAttempts
        results={results}
        status={status}
        empty="No preregistrations saved yet."
        columns={[
          { label: "Question", cell: (d) => clip(d.fields.question, 70) },
          {
            label: "Paragraph",
            cell: (d) => (
              <details>
                <summary className="cursor-pointer">{clip(d.paragraph, 60)}</summary>
                <p className="mt-2 max-w-prose whitespace-normal leading-relaxed">{d.paragraph}</p>
              </details>
            ),
          },
        ]}
      />
    </div>
  );
}

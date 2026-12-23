"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// A demonstration of the Barnum effect. The statements were written for this course and are
// deliberately vague: everyone gets the same "profile", whatever they answer. Nothing is saved.
const STATEMENTS = [
  "You can be sociable and outgoing, but there are times when you would much rather have your own company.",
  "You have potential that you have not yet fully used.",
  "You sometimes wonder whether you made the right decision about something important.",
  "You value your independence and dislike being told what to do without a good reason.",
  "Although you can seem confident to others, you are often harder on yourself than you let on.",
];

const QUESTIONS = [
  { q: "Are you more of a morning or an evening person?", options: ["Morning", "Evening", "It depends"] },
  { q: "Which would you rather do on a free afternoon?", options: ["See friends", "Read or watch something", "Go outside"] },
  { q: "When you make a decision, you usually go with:", options: ["My head", "My gut", "Other people's advice"] },
];

const RATINGS = ["Not at all", "Slightly", "Moderately", "Very", "Extremely"];

export function BarnumDemo() {
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null]);
  const [stage, setStage] = useState<"quiz" | "profile" | "reveal">("quiz");
  const [rating, setRating] = useState<number | null>(null);
  const ready = answers.every((a) => a !== null);

  return (
    <Frame
      title="Try it: your personal profile"
      caption="A demonstration of the Barnum effect, written for this course. The statements are not from any study. Nothing you choose is saved."
    >
      {stage === "quiz" && (
        <div className="space-y-4 text-sm">
          <p className="text-muted">Answer three quick questions to generate your profile.</p>
          {QUESTIONS.map((item, i) => (
            <fieldset key={item.q}>
              <legend>{item.q}</legend>
              <div className="mt-1 flex flex-wrap gap-2">
                {item.options.map((o, k) => (
                  <Pill key={o} active={answers[i] === k} onClick={() => setAnswers((a) => a.map((v, j) => (j === i ? k : v)))}>
                    {o}
                  </Pill>
                ))}
              </div>
            </fieldset>
          ))}
          <button
            type="button"
            disabled={!ready}
            onClick={() => setStage("profile")}
            className="rounded-lg border border-line px-4 py-2 font-semibold disabled:opacity-40"
          >
            Show my profile
          </button>
        </div>
      )}

      {stage !== "quiz" && (
        <div className="text-sm">
          <ul className="space-y-2 rounded-lg border border-line p-4">
            {STATEMENTS.map((s) => (
              <li key={s} className="flex gap-2">
                <span aria-hidden="true" style={{ color: C.a }}>
                  •
                </span>
                {s}
              </li>
            ))}
          </ul>
          <fieldset className="mt-4">
            <legend>How well does this describe you?</legend>
            <div className="mt-1 flex flex-wrap gap-2">
              {RATINGS.map((r, k) => (
                <Pill key={r} active={rating === k} onClick={() => setRating(k)}>
                  {r}
                </Pill>
              ))}
            </div>
          </fieldset>
          {stage === "profile" && (
            <button
              type="button"
              disabled={rating === null}
              onClick={() => setStage("reveal")}
              className="mt-4 rounded-lg border border-line px-4 py-2 font-semibold disabled:opacity-40"
            >
              Reveal how it was made
            </button>
          )}
          {stage === "reveal" && (
            <div className="mt-4 space-y-2 rounded-lg border p-4" style={{ borderColor: C.b }} aria-live="polite">
              <p>
                <strong>Everyone gets exactly this profile.</strong> Your answers were ignored. Any combination of answers, out of the 27 possible, produces the same
                five statements.
              </p>
              <p>
                You rated it <strong>{rating !== null ? RATINGS[rating].toLowerCase() : "unrated"}</strong> as a description of you. Each statement is true of
                almost anyone: most people are sometimes sociable and sometimes not, have unused potential, and doubt some decisions. Feeling that a description fits
                says very little about whether the test that produced it measures anything.
              </p>
              <button
                type="button"
                className="text-accent underline underline-offset-2"
                onClick={() => {
                  setAnswers([null, null, null]);
                  setRating(null);
                  setStage("quiz");
                }}
              >
                Start again
              </button>
            </div>
          )}
        </div>
      )}
    </Frame>
  );
}

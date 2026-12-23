"use client";

import type { ComponentType } from "react";
import { ControlSorter } from "./c-control-sorter";
import { AssentSteps } from "./c-assent-steps";
import { ThoughtRecord } from "./c-thought-record";
import { EvidenceLadder } from "./c-evidence-ladder";
import { DesireSorter } from "./c-desire-sorter";
import { IncomePlateau } from "./c-income-plateau";
import { ExistTimeline } from "./c-exist-timeline";
import { AdversityCurve } from "./c-adversity-curve";
import { EssenceWalkthrough } from "./c-essence-walkthrough";
import { BadFaithDetector } from "./c-bad-faith";
import { AbsurdResponses } from "./c-absurd-responses";
import { Sisyphus } from "./c-sisyphus";

// Visuals registered by unit c of module 11. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "stoic-control-sorter": ControlSorter,
  "stoic-assent-steps": AssentSteps,
  "stoic-cbt-thought-record": ThoughtRecord,
  "stoic-cbt-evidence-ladder": EvidenceLadder,
  "epicurus-desire-sorter": DesireSorter,
  "epicurus-income-plateau": IncomePlateau,
  "existentialism-timeline": ExistTimeline,
  "nietzsche-adversity-curve": AdversityCurve,
  "sartre-essence-walkthrough": EssenceWalkthrough,
  "sartre-bad-faith-detector": BadFaithDetector,
  "camus-absurd-responses": AbsurdResponses,
  "camus-sisyphus": Sisyphus,
};

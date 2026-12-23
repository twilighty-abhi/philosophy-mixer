"use client";

import type { ComponentType } from "react";
import { BlindingSimulator } from "./b-blinding-simulator";
import { ConfoundDetective } from "./b-confound-detective";
import { GageTimeline } from "./b-gage-timeline";
import { HypothesisBuilder } from "./b-hypothesis-builder";
import { MeehlParadox } from "./b-meehl-paradox";
import { ReliabilityTarget } from "./b-reliability-target";
import { SamplingBias } from "./b-sampling-bias";
import { ScaleShift } from "./b-scale-shift";
import { SimpsonAdmissions } from "./b-simpson-admissions";
import { TestRetest } from "./b-test-retest";
import { ValiditySpotter } from "./b-validity-spotter";

// Visuals registered by unit b of module 1. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "hypothesis-builder": HypothesisBuilder,
  "meehl-sample-size-paradox": MeehlParadox,
  "sampling-bias-simulator": SamplingBias,
  "gage-story-timeline": GageTimeline,
  "confound-detective": ConfoundDetective,
  "simpson-admissions-paradox": SimpsonAdmissions,
  "reliability-validity-target": ReliabilityTarget,
  "test-retest-simulator": TestRetest,
  "blinding-bias-simulator": BlindingSimulator,
  "validity-type-spotter": ValiditySpotter,
  "survey-scale-shift": ScaleShift,
};

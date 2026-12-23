"use client";

import type { ComponentType } from "react";
import { EatingDisorderFeatures } from "./a-eating-disorder-features";
import { AutismRecordedRise } from "./a-autism-recorded-rise";
import { VaccineTimeline } from "./a-vaccine-timeline";
import { AdhdTraitCutoff } from "./a-adhd-trait-cutoff";
import { ReadingTails } from "./a-reading-tails";

// Visuals registered by unit a of module 13. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "eating-disorders-feature-compare": EatingDisorderFeatures,
  "autism-recorded-rise": AutismRecordedRise,
  "autism-vaccine-timeline": VaccineTimeline,
  "adhd-trait-cutoff": AdhdTraitCutoff,
  "dyslexia-reading-tails": ReadingTails,
};

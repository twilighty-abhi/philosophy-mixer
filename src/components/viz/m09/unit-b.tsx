"use client";

import type { ComponentType } from "react";
import { CandidateGeneSampleSizes } from "./b-candidate-gene";
import { DepressionModelsCompared } from "./b-depression-models";
import { BipolarMoodTimeline } from "./b-mood-timeline";
import { BipolarTwinHeritability } from "./b-twin-heritability";

// Visuals registered by unit b of module 9. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "depression-models-compared": DepressionModelsCompared,
  "candidate-gene-sample-sizes": CandidateGeneSampleSizes,
  "bipolar-mood-timeline": BipolarMoodTimeline,
  "bipolar-twin-heritability": BipolarTwinHeritability,
};

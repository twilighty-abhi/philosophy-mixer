"use client";

import type { ComponentType } from "react";
import { AddictionModelSorter } from "./b-addiction-sorter";
import { AddictionSeverityScale } from "./b-addiction-severity";
import { CandidateGeneSampleSizes } from "./b-candidate-gene";
import { DepressionModelsCompared } from "./b-depression-models";
import { HarmReductionEvidence } from "./b-harm-reduction-evidence";
import { AddictionDrugPredictionError } from "./b-drug-prediction-error";
import { BipolarMoodTimeline } from "./b-mood-timeline";
import { RatParkClaimCheck } from "./b-rat-park";
import { BipolarTwinHeritability } from "./b-twin-heritability";
import { TraumaDualRepresentation } from "./b-dual-representation";
import { TraumaOutcomeTrajectories } from "./b-trauma-trajectories";

// Visuals registered by unit b of module 9. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "depression-models-compared": DepressionModelsCompared,
  "candidate-gene-sample-sizes": CandidateGeneSampleSizes,
  "bipolar-mood-timeline": BipolarMoodTimeline,
  "bipolar-twin-heritability": BipolarTwinHeritability,
  "trauma-outcome-trajectories": TraumaOutcomeTrajectories,
  "trauma-dual-representation": TraumaDualRepresentation,
  "addiction-severity-scale": AddictionSeverityScale,
  "addiction-model-sorter": AddictionModelSorter,
  "addiction-drug-prediction-error": AddictionDrugPredictionError,
  "rat-park-claim-check": RatParkClaimCheck,
  "harm-reduction-evidence": HarmReductionEvidence,
};

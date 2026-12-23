"use client";

import type { ComponentType } from "react";
import { IatRetestNoise } from "./b-iat-retest";
import { IatValidityCompare } from "./b-iat-validity";
import { AttachmentDimensionsMap } from "./b-attachment-map";
import { DivorcePredictionOverfit } from "./b-divorce-overfit";
import { PrejudiceEffectOverlap } from "./b-effect-overlap";
import { CommitmentInvestmentModel } from "./b-investment-model";
import { MereExposureLab } from "./b-mere-exposure";
import { AttractionPredictabilityRanges } from "./b-range-bars";
import { StereotypeContentMap } from "./b-stereotype-content";
import { StereotypeThreatFunnel } from "./b-threat-funnel";

// Visuals registered by unit b of module 7. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "stereotype-content-map": StereotypeContentMap,
  "iat-validity-compare": IatValidityCompare,
  "iat-retest-noise": IatRetestNoise,
  "prejudice-effect-overlap": PrejudiceEffectOverlap,
  "stereotype-threat-funnel": StereotypeThreatFunnel,
  "mere-exposure-lab": MereExposureLab,
  "attraction-predictability-ranges": AttractionPredictabilityRanges,
  "attachment-dimensions-map": AttachmentDimensionsMap,
  "divorce-prediction-overfit": DivorcePredictionOverfit,
  "commitment-investment-model": CommitmentInvestmentModel,
};

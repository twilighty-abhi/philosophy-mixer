"use client";

import type { ComponentType } from "react";
import { TeenRiskModel } from "./b-teen-risk-model";
import { VarianceShare } from "./b-variance-share";
import { IdentityStatuses } from "./b-identity-statuses";
import { AgeDesigns } from "./b-age-designs";
import { WellbeingShapes } from "./b-wellbeing-shapes";
import { BigFiveSelfRating } from "./b-big-five-self-rating";
import { TraitAggregation } from "./b-trait-aggregation";
import { IfThenSignatures } from "./b-if-then-signatures";
import { TwinPersonality } from "./b-twin-personality";
import { StabilityByAge } from "./b-stability-by-age";
import { RankVsMean } from "./b-rank-vs-mean";
import { EffectSizeCurves } from "./b-effect-size-curves";
import { TypeRetest } from "./b-type-retest";
import { BarnumDemo } from "./b-barnum-demo";

// Visuals registered by unit b of module 6. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "teen-dual-systems-risk-model": TeenRiskModel,
  "personality-variance-share-grid": VarianceShare,
  "identity-status-grid-sorter": IdentityStatuses,
  "ageing-cross-sectional-vs-longitudinal": AgeDesigns,
  "ageing-wellbeing-by-measure": WellbeingShapes,
  "big-five-demo-self-rating": BigFiveSelfRating,
  "person-situation-correlation-aggregation": TraitAggregation,
  "person-situation-if-then-signatures": IfThenSignatures,
  "personality-twin-model-simulator": TwinPersonality,
  "personality-stability-by-age": StabilityByAge,
  "personality-rank-vs-mean-change": RankVsMean,
  "personality-change-effect-size-curves": EffectSizeCurves,
  "personality-type-retest-flips": TypeRetest,
  "personality-barnum-profile-demo": BarnumDemo,
};

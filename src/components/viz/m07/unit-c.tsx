"use client";

import type { ComponentType } from "react";
import { AggressionEffectEstimates } from "./c-aggression-estimates";
import { AggressionFunnelPlot } from "./c-aggression-funnel";
import { BystanderAnyoneHelps } from "./c-bystander-anyone";
import { BystanderGenoveseRecord } from "./c-bystander-genovese";
import { CrowdSideModel } from "./c-crowd-side";
import { PublicGoodsPunishment } from "./c-public-goods";

// Visuals registered by unit c of module 7. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "bystander-genovese-record": BystanderGenoveseRecord,
  "bystander-anyone-helps": BystanderAnyoneHelps,
  "cooperation-public-goods-game": PublicGoodsPunishment,
  "aggression-game-effect-estimates": AggressionEffectEstimates,
  "aggression-publication-bias-funnel": AggressionFunnelPlot,
  "crowd-side-anonymity-model": CrowdSideModel,
};

"use client";

import type { ComponentType } from "react";
import { AggressionEffectEstimates } from "./c-aggression-estimates";
import { AggressionFunnelPlot } from "./c-aggression-funnel";
import { BystanderAnyoneHelps } from "./c-bystander-anyone";
import { BystanderGenoveseRecord } from "./c-bystander-genovese";
import { ContagionEffectSize } from "./c-contagion-effect-size";
import { CrowdSideModel } from "./c-crowd-side";
import { NormBoomerang } from "./c-norm-boomerang";
import { PublicGoodsPunishment } from "./c-public-goods";
import { ReplicationProjects } from "./c-replication-projects";

// Visuals registered by unit c of module 7. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "bystander-genovese-record": BystanderGenoveseRecord,
  "bystander-anyone-helps": BystanderAnyoneHelps,
  "cooperation-public-goods-game": PublicGoodsPunishment,
  "aggression-game-effect-estimates": AggressionEffectEstimates,
  "aggression-publication-bias-funnel": AggressionFunnelPlot,
  "crowd-side-anonymity-model": CrowdSideModel,
  "norms-boomerang-effect": NormBoomerang,
  "contagion-effect-size-overlap": ContagionEffectSize,
  "replication-projects-results": ReplicationProjects,
};

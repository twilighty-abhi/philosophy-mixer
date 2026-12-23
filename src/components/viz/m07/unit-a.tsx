"use client";

import type { ComponentType } from "react";
import { AschGroupSize } from "./a-asch-task";
import { MilgramConditions } from "./a-milgram-conditions";
import { SpeClaimsBoard } from "./a-spe-claims";
import { EssayAttributionTry } from "./a-essay-attribution";
import { EffectSizeOverlap } from "./a-effect-overlap";
import { DissonanceRatings } from "./a-dissonance-ratings";
import { FreeChoiceArtifact } from "./a-free-choice-artifact";
import { CorrelationScatter } from "./a-correlation-scatter";
import { FacilitationMatrix } from "./a-facilitation-matrix";
import { LoafingModel } from "./a-loafing-model";
import { HiddenProfilePuzzle } from "./a-hidden-profile";
import { MinimalGroupsGame } from "./a-minimal-groups";

// Visuals registered by unit a of module 7. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "asch-group-size": AschGroupSize,
  "milgram-conditions": MilgramConditions,
  "spe-claims-board": SpeClaimsBoard,
  "attribution-essay-try": EssayAttributionTry,
  "social-effect-size-overlap": EffectSizeOverlap,
  "dissonance-dollar-ratings": DissonanceRatings,
  "dissonance-free-choice-artifact": FreeChoiceArtifact,
  "attitude-behaviour-scatter": CorrelationScatter,
  "social-facilitation-matrix": FacilitationMatrix,
  "social-loafing-model": LoafingModel,
  "group-hidden-profile": HiddenProfilePuzzle,
  "minimal-groups-game": MinimalGroupsGame,
};

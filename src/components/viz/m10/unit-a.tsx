"use client";

import type { ComponentType } from "react";
import { ArgumentMap } from "./a-argument-map";
import { ThoughtExperiment } from "./a-thought-experiment";
import { MindBodyMap } from "./a-mind-body-map";
import { DualismArrows } from "./a-dualism-arrows";
import { HardProblemExplainer } from "./a-hard-problem";
import { WorkspaceIgnition } from "./a-workspace-ignition";
import { TheoryScorecard } from "./a-theory-scorecard";
import { CogitateDuel } from "./a-cogitate-duel";
import { IntegrationToy } from "./a-integration-toy";

// Visuals registered by unit a of module 10. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "phil-argument-map": ArgumentMap,
  "phil-thought-experiment": ThoughtExperiment,
  "mind-body-position-map": MindBodyMap,
  "dualism-causal-patterns": DualismArrows,
  "hard-problem-explainer": HardProblemExplainer,
  "workspace-ignition-model": WorkspaceIgnition,
  "consciousness-theory-scorecard": TheoryScorecard,
  "cogitate-prediction-duel": CogitateDuel,
  "iit-integration-toy": IntegrationToy,
};

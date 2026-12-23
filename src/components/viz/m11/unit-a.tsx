"use client";

import type { ComponentType } from "react";
import { ArgumentBuilder } from "./a-argument-builder";
import { ConditionalGrid } from "./a-conditional-grid";
import { FallacySpotter } from "./a-fallacy-spotter";
import { GettierWalkthrough } from "./a-gettier-walkthrough";
import { IgnoranceBayes } from "./a-ignorance-bayes";
import { ScepticArgument } from "./a-sceptic-argument";
import { TransferTest } from "./a-transfer-test";
import { WasonLab } from "./a-wason-lab";

// Visuals registered by unit a of module 11. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "argument-validity-builder": ArgumentBuilder,
  "conditional-pattern-grid": ConditionalGrid,
  "wason-selection-lab": WasonLab,
  "fallacy-spotter-practice": FallacySpotter,
  "fallacy-ignorance-bayes": IgnoranceBayes,
  "critical-thinking-transfer-test": TransferTest,
  "gettier-case-walkthrough": GettierWalkthrough,
  "sceptic-argument-routes": ScepticArgument,
};

"use client";

import type { ComponentType } from "react";
import { AnchoringWheel } from "./a-anchoring-wheel";
import { CabProblem } from "./a-cab-problem";
import { DebateSorter } from "./a-debate-sorter";
import { FormatToggle } from "./a-format-toggle";
import { FramingDemo } from "./a-framing-demo";
import { LindaProblem } from "./a-linda";
import { ProspectValue } from "./a-prospect-value";
import { ProspectWeighting } from "./a-prospect-weighting";
import { Satisficing } from "./a-satisficing";
import { TwoResponse } from "./a-two-response";

// Visuals registered by unit a of module 4. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "anchoring-wheel-demo": AnchoringWheel,
  "linda-conjunction-demo": LindaProblem,
  "base-rate-cab-icons": CabProblem,
  "probability-format-toggle": FormatToggle,
  "biases-debate-sorter": DebateSorter,
  "dual-process-two-response": TwoResponse,
  "prospect-value-function": ProspectValue,
  "prospect-probability-weighting": ProspectWeighting,
  "framing-disease-demo": FramingDemo,
  "satisficing-flat-hunt": Satisficing,
};

"use client";

import type { ComponentType } from "react";
import { ElmRoutes } from "./a-elm-routes";
import { FearEfficacy } from "./a-fear-efficacy";
import { FramingDemo } from "./a-framing-demo";
import { PrimingRecord } from "./a-priming-record";
import { PrincipleSorter } from "./a-principle-sorter";
import { SleeperEffect } from "./a-sleeper-effect";
import { TowelReuse } from "./a-towel-reuse";

// Visuals registered by unit a of module 8. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "influence-principle-sorter": PrincipleSorter,
  "social-norms-towel-reuse": TowelReuse,
  "elm-two-routes-flow": ElmRoutes,
  "fear-appeal-efficacy-grid": FearEfficacy,
  "sleeper-effect-timeline": SleeperEffect,
  "framing-disease-problem-demo": FramingDemo,
  "priming-replication-record": PrimingRecord,
};

"use client";

import type { ComponentType } from "react";
import { ElmRoutes } from "./a-elm-routes";
import { PrincipleSorter } from "./a-principle-sorter";
import { TowelReuse } from "./a-towel-reuse";

// Visuals registered by unit a of module 8. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "influence-principle-sorter": PrincipleSorter,
  "social-norms-towel-reuse": TowelReuse,
  "elm-two-routes-flow": ElmRoutes,
};

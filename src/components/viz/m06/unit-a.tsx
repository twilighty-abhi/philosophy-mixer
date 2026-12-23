"use client";

import type { ComponentType } from "react";
import { InfantHabituation } from "./a-habituation";

// Visuals registered by unit a of module 6. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "infant-habituation-sim": InfantHabituation,
};

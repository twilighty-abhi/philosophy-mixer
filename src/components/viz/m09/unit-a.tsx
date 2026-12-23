"use client";

import type { ComponentType } from "react";
import { DisorderThreshold } from "./a-disorder-threshold";

// Visuals registered by unit a of module 9. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "mental-disorder-threshold": DisorderThreshold,
};

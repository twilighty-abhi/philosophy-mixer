"use client";

import type { ComponentType } from "react";
import { NetworkSwitch } from "./b-network-switch";
import { CorrelationTrap } from "./b-correlation-trap";
import { LtpSynapse } from "./b-ltp-synapse";
import { TaxiDesigns } from "./b-taxi-designs";
import { CriticalPeriod } from "./b-critical-period";
import { CaveatSorter } from "./b-caveat-sorter";

// Visuals registered by unit b of module 2. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "brain-networks-rest-task": NetworkSwitch,
  "brain-networks-correlation-trap": CorrelationTrap,
  "plasticity-ltp-synapse": LtpSynapse,
  "plasticity-taxi-designs": TaxiDesigns,
  "critical-period-window": CriticalPeriod,
  "neurogenesis-caveat-sorter": CaveatSorter,
};

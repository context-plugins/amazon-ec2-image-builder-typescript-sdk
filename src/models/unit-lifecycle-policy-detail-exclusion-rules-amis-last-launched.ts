import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines the unit of time that the lifecycle policy uses to calculate elapsed time since the last
 * launch.
 */
export const UnitLifecyclePolicyDetailExclusionRulesAmisLastLaunched = {
  Days: "DAYS",
  Weeks: "WEEKS",
  Months: "MONTHS",
  Years: "YEARS",
} as const;
export type UnitLifecyclePolicyDetailExclusionRulesAmisLastLaunched =
  | (typeof UnitLifecyclePolicyDetailExclusionRulesAmisLastLaunched)[keyof typeof UnitLifecyclePolicyDetailExclusionRulesAmisLastLaunched]
  | (string & {});

export const unitLifecyclePolicyDetailExclusionRulesAmisLastLaunchedSchema: EnumSchema<UnitLifecyclePolicyDetailExclusionRulesAmisLastLaunched> =
  s.enumOf<UnitLifecyclePolicyDetailExclusionRulesAmisLastLaunched>(
    UnitLifecyclePolicyDetailExclusionRulesAmisLastLaunched,
  );

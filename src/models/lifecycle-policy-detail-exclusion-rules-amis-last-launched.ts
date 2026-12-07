import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unitLifecyclePolicyDetailExclusionRulesAmisLastLaunchedSchema,
  type UnitLifecyclePolicyDetailExclusionRulesAmisLastLaunched,
} from "./unit-lifecycle-policy-detail-exclusion-rules-amis-last-launched.js";

export type LifecyclePolicyDetailExclusionRulesAmisLastLaunched = {
  /** The integer number of units for the time period. For example 6 (months). */
  value: number;
  /**
   * Defines the unit of time that the lifecycle policy uses to calculate elapsed time since the
   * last launch.
   */
  unit: UnitLifecyclePolicyDetailExclusionRulesAmisLastLaunched;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyDetailExclusionRulesAmisLastLaunchedSchema: Schema<LifecyclePolicyDetailExclusionRulesAmisLastLaunched> =
  s.object<LifecyclePolicyDetailExclusionRulesAmisLastLaunched>(
    {
      value: s.int(),
      unit: unitLifecyclePolicyDetailExclusionRulesAmisLastLaunchedSchema,
    },
    { additionalProperties: s.json() },
  );

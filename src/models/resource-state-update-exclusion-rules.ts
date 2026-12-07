import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecyclePolicyDetailExclusionRulesAmisSchema,
  type LifecyclePolicyDetailExclusionRulesAmis,
} from "./lifecycle-policy-detail-exclusion-rules-amis.js";

export type ResourceStateUpdateExclusionRules = {
  amis?: LifecyclePolicyDetailExclusionRulesAmis;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceStateUpdateExclusionRulesSchema: Schema<ResourceStateUpdateExclusionRules> =
  s.object<ResourceStateUpdateExclusionRules>(
    {
      amis: s.optional(s.lazy(() => lifecyclePolicyDetailExclusionRulesAmisSchema)),
    },
    { additionalProperties: s.json() },
  );

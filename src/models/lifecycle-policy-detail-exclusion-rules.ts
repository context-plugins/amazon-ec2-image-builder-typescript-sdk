import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecyclePolicyDetailExclusionRulesAmisSchema,
  type LifecyclePolicyDetailExclusionRulesAmis,
} from "./lifecycle-policy-detail-exclusion-rules-amis.js";

export type LifecyclePolicyDetailExclusionRules = {
  /**
   * Contains a list of tags that Image Builder uses to skip lifecycle actions for Image Builder
   * image resources that have them.
   */
  tagMap?: Record<string, string>;
  amis?: LifecyclePolicyDetailExclusionRulesAmis;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyDetailExclusionRulesSchema: Schema<LifecyclePolicyDetailExclusionRules> =
  s.object<LifecyclePolicyDetailExclusionRules>(
    {
      tagMap: s.optional(s.record(s.string(), s.string())),
      amis: s.optional(s.lazy(() => lifecyclePolicyDetailExclusionRulesAmisSchema)),
    },
    { additionalProperties: s.json() },
  );

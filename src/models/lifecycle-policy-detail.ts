import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecyclePolicyDetailActionSchema,
  type LifecyclePolicyDetailAction,
} from "./lifecycle-policy-detail-action.js";
import {
  lifecyclePolicyDetailExclusionRulesSchema,
  type LifecyclePolicyDetailExclusionRules,
} from "./lifecycle-policy-detail-exclusion-rules.js";
import {
  lifecyclePolicyDetailFilterSchema,
  type LifecyclePolicyDetailFilter,
} from "./lifecycle-policy-detail-filter.js";

export type LifecyclePolicyDetail = {
  action: LifecyclePolicyDetailAction;
  filter: LifecyclePolicyDetailFilter;
  exclusionRules?: LifecyclePolicyDetailExclusionRules;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyDetailSchema: Schema<LifecyclePolicyDetail> = s.object<LifecyclePolicyDetail>(
  {
    action: lifecyclePolicyDetailActionSchema,
    filter: lifecyclePolicyDetailFilterSchema,
    exclusionRules: s.optional(s.lazy(() => lifecyclePolicyDetailExclusionRulesSchema)),
  },
  { additionalProperties: s.json() },
);

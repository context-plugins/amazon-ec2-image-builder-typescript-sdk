import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeLifecyclePolicyDetailFilterSchema,
  type TypeLifecyclePolicyDetailFilter,
} from "./type-lifecycle-policy-detail-filter.js";
import { unitSchema, type Unit } from "./unit.js";

export type LifecyclePolicyDetailFilter = {
  /**
   * Filter resources based on either AGE or COUNT. You can only use the count filter with the
   * DELETE action type.
   */
  type: TypeLifecyclePolicyDetailFilter;
  /**
   * The number of units for the time period or for the count. For example, a value of 6 might refer
   * to six months or six AMIs. For count-based filters, this value represents the minimum number of
   * resources to keep on hand. If you have fewer resources than this number, the resource is
   * excluded from lifecycle actions.
   */
  value: number;
  /**
   * Defines the unit of time that the lifecycle policy uses to determine impacted resources. This
   * is required for age-based rules.
   */
  unit?: Unit;
  /**
   * For age-based filters, this is the number of resources to keep on hand after the lifecycle
   * DELETE action is applied. Impacted resources are only deleted if you have more than this number
   * of resources. If you have fewer resources than this number, the impacted resource is not
   * deleted.
   */
  retainAtLeast?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyDetailFilterSchema: Schema<LifecyclePolicyDetailFilter> =
  s.object<LifecyclePolicyDetailFilter>(
    {
      type: typeLifecyclePolicyDetailFilterSchema,
      value: s.int(),
      unit: s.optional(s.lazy(() => unitSchema)),
      retainAtLeast: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );

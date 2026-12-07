import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifecycleExecutionResourcesImpactedSummary = {
  /**
   * Indicates whether the lifecycle execution identified any resources to take lifecycle actions
   * on.
   */
  hasImpactedResources?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleExecutionResourcesImpactedSummarySchema: Schema<LifecycleExecutionResourcesImpactedSummary> =
  s.object<LifecycleExecutionResourcesImpactedSummary>(
    {
      hasImpactedResources: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

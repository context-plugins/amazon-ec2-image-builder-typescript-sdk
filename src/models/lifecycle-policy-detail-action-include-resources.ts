import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifecyclePolicyDetailActionIncludeResources = {
  /** Specifies whether the lifecycle action should apply to distributed AMIs. */
  amis?: boolean;
  /**
   * Specifies whether the lifecycle action should apply to snapshots associated with distributed
   * AMIs.
   */
  snapshots?: boolean;
  /** Specifies whether the lifecycle action should apply to distributed containers. */
  containers?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyDetailActionIncludeResourcesSchema: Schema<LifecyclePolicyDetailActionIncludeResources> =
  s.object<LifecyclePolicyDetailActionIncludeResources>(
    {
      amis: s.optional(s.boolean()),
      snapshots: s.optional(s.boolean()),
      containers: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

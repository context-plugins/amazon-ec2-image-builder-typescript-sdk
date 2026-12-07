import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecyclePolicyDetailExclusionRulesAmisLastLaunchedSchema,
  type LifecyclePolicyDetailExclusionRulesAmisLastLaunched,
} from "./lifecycle-policy-detail-exclusion-rules-amis-last-launched.js";

export type LifecyclePolicyDetailExclusionRulesAmis = {
  /** Configures whether public AMIs are excluded from the lifecycle action. */
  isPublic?: boolean;
  /** Configures Amazon Web Services Regions that are excluded from the lifecycle action. */
  regions?: string[];
  /**
   * The lifecycle action doesn't apply to AMIs that are shared with any of the specified Amazon Web
   * Services accounts.
   */
  sharedAccounts?: string[];
  lastLaunched?: LifecyclePolicyDetailExclusionRulesAmisLastLaunched;
  /**
   * Lifecycle actions don't apply to AMIs that have any of these tags. Both the key and the value
   * must match.
   */
  tagMap?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyDetailExclusionRulesAmisSchema: Schema<LifecyclePolicyDetailExclusionRulesAmis> =
  s.object<LifecyclePolicyDetailExclusionRulesAmis>(
    {
      isPublic: s.optional(s.boolean()),
      regions: s.optional(s.array(s.string())),
      sharedAccounts: s.optional(s.array(s.string())),
      lastLaunched: s.optional(s.lazy(() => lifecyclePolicyDetailExclusionRulesAmisLastLaunchedSchema)),
      tagMap: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );

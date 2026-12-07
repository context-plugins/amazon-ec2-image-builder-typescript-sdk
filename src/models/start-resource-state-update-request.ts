import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceStateUpdateExclusionRulesSchema,
  type ResourceStateUpdateExclusionRules,
} from "./resource-state-update-exclusion-rules.js";
import {
  resourceStateUpdateIncludeResourcesSchema,
  type ResourceStateUpdateIncludeResources,
} from "./resource-state-update-include-resources.js";
import { resourceStateSchema, type ResourceState } from "./resource-state.js";

export type StartResourceStateUpdateRequest = {
  /**
   * The Amazon Resource Name (ARN) of the image build version to update. The image must be in one
   * of these terminal states: AVAILABLE, DEPRECATED, DISABLED, FAILED, or CANCELLED. Images with
   * FAILED or CANCELLED status can transition only to DELETED.
   */
  resourceArn: string;
  state: ResourceState;
  /**
   * The name or Amazon Resource Name (ARN) of the IAM role that's used to update image state. You
   * must provide this property together with includeResources. Neither is valid without the other.
   */
  executionRole?: string;
  includeResources?: ResourceStateUpdateIncludeResources;
  exclusionRules?: ResourceStateUpdateExclusionRules;
  /**
   * The timestamp that indicates when resources are updated by a lifecycle action. This property is
   * valid only when the target status is DEPRECATED, and the value must be a future time. If you
   * don't specify a value, Image Builder begins the state update right away. For a scheduled
   * deprecation, included AMIs get their EC2 deprecation time set immediately, and Image Builder
   * schedules the image resource to transition to DEPRECATED at that time.
   */
  updateAt?: Date;
  /**
   * A unique, case-sensitive identifier you provide to ensure that the operation runs no more than
   * one time. If you retry a request with the same client token, Image Builder returns the original
   * response without running the operation again. For more information, see Ensuring idempotency in
   * the Amazon EC2 API Reference.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startResourceStateUpdateRequestSchema: Schema<StartResourceStateUpdateRequest> =
  s.object<StartResourceStateUpdateRequest>(
    {
      resourceArn: s.string(),
      state: resourceStateSchema,
      executionRole: s.optional(s.string()),
      includeResources: s.optional(s.lazy(() => resourceStateUpdateIncludeResourcesSchema)),
      exclusionRules: s.optional(s.lazy(() => resourceStateUpdateExclusionRulesSchema)),
      updateAt: s.optional(s.dateTime()),
      clientToken: s.string(),
    },
    { additionalProperties: s.json() },
  );

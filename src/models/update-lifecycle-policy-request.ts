import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecyclePolicyDetailSchema, type LifecyclePolicyDetail } from "./lifecycle-policy-detail.js";
import {
  lifecyclePolicyResourceSelectionSchema,
  type LifecyclePolicyResourceSelection,
} from "./lifecycle-policy-resource-selection.js";
import {
  resourceTypeUpdateLifecyclePolicyRequestSchema,
  type ResourceTypeUpdateLifecyclePolicyRequest,
} from "./resource-type-update-lifecycle-policy-request.js";
import {
  statusUpdateLifecyclePolicyRequestSchema,
  type StatusUpdateLifecyclePolicyRequest,
} from "./status-update-lifecycle-policy-request.js";

export type UpdateLifecyclePolicyRequest = {
  /** The Amazon Resource Name (ARN) of the lifecycle policy resource. */
  lifecyclePolicyArn: string;
  /**
   * Optional description for the lifecycle policy. Because the update replaces the entire
   * configuration, omitting this property removes any existing description.
   */
  description?: string;
  /**
   * Indicates whether the lifecycle policy resource is enabled. Defaults to ENABLED when omitted,
   * so updating a disabled policy without setting this property re-enables it.
   */
  status?: StatusUpdateLifecyclePolicyRequest;
  /**
   * The name or Amazon Resource Name (ARN) for the IAM role you create that grants Image Builder
   * access to run lifecycle actions.
   */
  executionRole: string;
  /**
   * The type of image resource that the lifecycle policy applies to. The value must match the
   * policy's existing resource type. You can't change the resource type of an existing lifecycle
   * policy.
   */
  resourceType: ResourceTypeUpdateLifecyclePolicyRequest;
  /** The configuration details for a lifecycle policy resource. */
  policyDetails: LifecyclePolicyDetail[];
  resourceSelection: LifecyclePolicyResourceSelection;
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

export const updateLifecyclePolicyRequestSchema: Schema<UpdateLifecyclePolicyRequest> =
  s.object<UpdateLifecyclePolicyRequest>(
    {
      lifecyclePolicyArn: s.string(),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusUpdateLifecyclePolicyRequestSchema)),
      executionRole: s.string(),
      resourceType: resourceTypeUpdateLifecyclePolicyRequestSchema,
      policyDetails: s.array(s.lazy(() => lifecyclePolicyDetailSchema)),
      resourceSelection: lifecyclePolicyResourceSelectionSchema,
      clientToken: s.string(),
    },
    { additionalProperties: s.json() },
  );

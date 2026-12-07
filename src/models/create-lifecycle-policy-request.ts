import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecyclePolicyDetailSchema, type LifecyclePolicyDetail } from "./lifecycle-policy-detail.js";
import {
  lifecyclePolicyResourceSelectionSchema,
  type LifecyclePolicyResourceSelection,
} from "./lifecycle-policy-resource-selection.js";
import {
  resourceTypeCreateLifecyclePolicyRequestSchema,
  type ResourceTypeCreateLifecyclePolicyRequest,
} from "./resource-type-create-lifecycle-policy-request.js";
import {
  statusCreateLifecyclePolicyRequestSchema,
  type StatusCreateLifecyclePolicyRequest,
} from "./status-create-lifecycle-policy-request.js";

export type CreateLifecyclePolicyRequest = {
  /**
   * The name of the lifecycle policy to create. Policy names must be unique to your account in each
   * Amazon Web Services Region. Image Builder generates the policy ARN from a normalized form of
   * the name, so names that differ only in case, spaces, or underscores count as the same name. You
   * can't change the name after creation.
   */
  name: string;
  /** Optional description for the lifecycle policy. */
  description?: string;
  /**
   * Indicates whether the lifecycle policy resource is enabled. If you don't specify a status, it
   * defaults to ENABLED. Only enabled policies run on their schedule.
   */
  status?: StatusCreateLifecyclePolicyRequest;
  /**
   * The name or Amazon Resource Name (ARN) for the IAM role you create that grants Image Builder
   * access to run lifecycle actions. You must have permission to pass the role, and the role's
   * trust policy must allow the Image Builder service principal to assume it.
   */
  executionRole: string;
  /**
   * The type of Image Builder resource that the lifecycle policy applies to. The resource type
   * determines the allowed rule actions: policies for AMI-based Image Builder images support
   * DELETE, DEPRECATE, and DISABLE, and policies for container-based Image Builder images support
   * only DELETE. You can't change the resource type after creation.
   */
  resourceType: ResourceTypeCreateLifecyclePolicyRequest;
  /**
   * Configuration details for the lifecycle policy rules. A policy can contain at most one rule per
   * action type: one DELETE, one DEPRECATE, and one DISABLE.
   */
  policyDetails: LifecyclePolicyDetail[];
  resourceSelection: LifecyclePolicyResourceSelection;
  /** Tags to apply to the lifecycle policy resource. */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier you provide to ensure that the operation runs no more than
   * one time. If you retry a request with the same client token, Image Builder returns the original
   * response without running the operation again. For more information, see Ensuring idempotency in
   * the Amazon EC2 API Reference.
   */
  clientToken: string;
  /**
   * Validates the required permissions and request parameters without performing the operation. If
   * validation succeeds, the operation returns a DryRunOperationException error response.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLifecyclePolicyRequestSchema: Schema<CreateLifecyclePolicyRequest> =
  s.object<CreateLifecyclePolicyRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusCreateLifecyclePolicyRequestSchema)),
      executionRole: s.string(),
      resourceType: resourceTypeCreateLifecyclePolicyRequestSchema,
      policyDetails: s.array(s.lazy(() => lifecyclePolicyDetailSchema)),
      resourceSelection: lifecyclePolicyResourceSelectionSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.string(),
      dryRun: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

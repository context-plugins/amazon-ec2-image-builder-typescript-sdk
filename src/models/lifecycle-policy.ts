import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecyclePolicyDetailSchema, type LifecyclePolicyDetail } from "./lifecycle-policy-detail.js";
import {
  lifecyclePolicyResourceSelectionSchema,
  type LifecyclePolicyResourceSelection,
} from "./lifecycle-policy-resource-selection.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";
import { statusLifecyclePolicySchema, type StatusLifecyclePolicy } from "./status-lifecycle-policy.js";

export type LifecyclePolicy = {
  /** The Amazon Resource Name (ARN) of the lifecycle policy resource. */
  arn?: string;
  /** The name of the lifecycle policy. */
  name?: string;
  /** Optional description for the lifecycle policy. */
  description?: string;
  /**
   * Indicates whether the lifecycle policy resource is enabled. Only enabled policies run on their
   * schedule. Disabling or deleting a policy removes its schedule and cancels any in-flight
   * lifecycle execution.
   */
  status?: StatusLifecyclePolicy;
  /**
   * The name or Amazon Resource Name (ARN) of the IAM role that Image Builder uses to run the
   * lifecycle policy. This is a custom role that you create.
   */
  executionRole?: string;
  /** The type of resources the lifecycle policy targets. */
  resourceType?: ResourceType;
  /**
   * The list of rules for the lifecycle policy. Each rule pairs an action with a filter and
   * optional exclusion rules. A policy can contain at most one rule per action type.
   */
  policyDetails?: LifecyclePolicyDetail[];
  resourceSelection?: LifecyclePolicyResourceSelection;
  /** The timestamp when Image Builder created the lifecycle policy resource. */
  dateCreated?: Date;
  /** The timestamp when Image Builder updated the lifecycle policy resource. */
  dateUpdated?: Date;
  /** The timestamp for the last time Image Builder ran the lifecycle policy. */
  dateLastRun?: Date;
  /**
   * To help manage your lifecycle policy resources, you can assign your own metadata to each
   * resource in the form of tags. Each tag consists of a key and an optional value, both of which
   * you define.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicySchema: Schema<LifecyclePolicy> = s.object<LifecyclePolicy>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusLifecyclePolicySchema)),
    executionRole: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeSchema)),
    policyDetails: s.optional(s.array(s.lazy(() => lifecyclePolicyDetailSchema))),
    resourceSelection: s.optional(s.lazy(() => lifecyclePolicyResourceSelectionSchema)),
    dateCreated: s.optional(s.dateTime()),
    dateUpdated: s.optional(s.dateTime()),
    dateLastRun: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);

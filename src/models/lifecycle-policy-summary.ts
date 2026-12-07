import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";
import {
  statusLifecyclePolicySummarySchema,
  type StatusLifecyclePolicySummary,
} from "./status-lifecycle-policy-summary.js";

export type LifecyclePolicySummary = {
  /** The Amazon Resource Name (ARN) of the lifecycle policy. */
  arn?: string;
  /** The name of the lifecycle policy. */
  name?: string;
  /** Optional description for the lifecycle policy. */
  description?: string;
  /** The lifecycle policy resource status. */
  status?: StatusLifecyclePolicySummary;
  /**
   * The name or Amazon Resource Name (ARN) of the IAM role that Image Builder uses to run the
   * lifecycle policy.
   */
  executionRole?: string;
  /** The type of resources the lifecycle policy targets. */
  resourceType?: ResourceType;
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

export const lifecyclePolicySummarySchema: Schema<LifecyclePolicySummary> = s.object<LifecyclePolicySummary>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusLifecyclePolicySummarySchema)),
    executionRole: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeSchema)),
    dateCreated: s.optional(s.dateTime()),
    dateUpdated: s.optional(s.dateTime()),
    dateLastRun: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);

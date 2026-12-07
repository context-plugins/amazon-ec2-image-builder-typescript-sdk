import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecycleExecutionResourcesImpactedSummarySchema,
  type LifecycleExecutionResourcesImpactedSummary,
} from "./lifecycle-execution-resources-impacted-summary.js";
import { lifecycleExecutionStateSchema, type LifecycleExecutionState } from "./lifecycle-execution-state.js";

export type LifecycleExecution = {
  /** Identifies the lifecycle policy runtime instance. */
  lifecycleExecutionId?: string;
  /** The Amazon Resource Name (ARN) of the lifecycle policy that ran. */
  lifecyclePolicyArn?: string;
  resourcesImpactedSummary?: LifecycleExecutionResourcesImpactedSummary;
  state?: LifecycleExecutionState;
  /** The timestamp when the lifecycle runtime instance started. */
  startTime?: Date;
  /** The timestamp when the lifecycle runtime instance completed. */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleExecutionSchema: Schema<LifecycleExecution> = s.object<LifecycleExecution>(
  {
    lifecycleExecutionId: s.optional(s.string()),
    lifecyclePolicyArn: s.optional(s.string()),
    resourcesImpactedSummary: s.optional(s.lazy(() => lifecycleExecutionResourcesImpactedSummarySchema)),
    state: s.optional(s.lazy(() => lifecycleExecutionStateSchema)),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);

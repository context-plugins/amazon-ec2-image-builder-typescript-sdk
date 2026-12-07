import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusLifecycleExecutionResourceStateSchema,
  type StatusLifecycleExecutionResourceState,
} from "./status-lifecycle-execution-resource-state.js";

export type LifecycleExecutionResourceState = {
  /** The runtime status of the lifecycle action taken for the impacted resource. */
  status?: StatusLifecycleExecutionResourceState;
  /** Messaging that clarifies the reason for the assigned status. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleExecutionResourceStateSchema: Schema<LifecycleExecutionResourceState> =
  s.object<LifecycleExecutionResourceState>(
    {
      status: s.optional(s.lazy(() => statusLifecycleExecutionResourceStateSchema)),
      reason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

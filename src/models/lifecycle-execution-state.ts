import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusEc2ImageBuilderOperationsApiSchema,
  type StatusEc2ImageBuilderOperationsApi,
} from "./status-ec2-image-builder-operations-api.js";

export type LifecycleExecutionState = {
  /** The runtime status of the lifecycle execution. */
  status?: StatusEc2ImageBuilderOperationsApi;
  /** The reason for the current status. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleExecutionStateSchema: Schema<LifecycleExecutionState> =
  s.object<LifecycleExecutionState>(
    {
      status: s.optional(s.lazy(() => statusEc2ImageBuilderOperationsApiSchema)),
      reason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

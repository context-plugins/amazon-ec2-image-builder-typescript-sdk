import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecycleExecutionResourceStateSchema,
  type LifecycleExecutionResourceState,
} from "./lifecycle-execution-resource-state.js";

export type LifecycleExecutionSnapshotResource = {
  /** Identifies the impacted snapshot resource. */
  snapshotId?: string;
  state?: LifecycleExecutionResourceState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleExecutionSnapshotResourceSchema: Schema<LifecycleExecutionSnapshotResource> =
  s.object<LifecycleExecutionSnapshotResource>(
    {
      snapshotId: s.optional(s.string()),
      state: s.optional(s.lazy(() => lifecycleExecutionResourceStateSchema)),
    },
    { additionalProperties: s.json() },
  );

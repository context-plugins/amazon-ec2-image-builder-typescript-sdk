import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartResourceStateUpdateResponse = {
  /**
   * Identifies the lifecycle execution that performs the resource state update. Image Builder only
   * returns this field when it started a lifecycle execution for the update. Use it with
   * GetLifecycleExecution to track progress.
   */
  lifecycleExecutionId?: string;
  /**
   * The requested Amazon Resource Name (ARN) of the Image Builder resource for the asynchronous
   * update.
   */
  resourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startResourceStateUpdateResponseSchema: Schema<StartResourceStateUpdateResponse> =
  s.object<StartResourceStateUpdateResponse>(
    {
      lifecycleExecutionId: s.optional(s.string()),
      resourceArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

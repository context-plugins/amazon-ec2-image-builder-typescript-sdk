import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelLifecycleExecutionResponse = {
  /**
   * The unique identifier of the lifecycle execution that the cancellation request applies to. The
   * cancellation completes asynchronously.
   */
  lifecycleExecutionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelLifecycleExecutionResponseSchema: Schema<CancelLifecycleExecutionResponse> =
  s.object<CancelLifecycleExecutionResponse>(
    {
      lifecycleExecutionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

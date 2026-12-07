import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelLifecycleExecutionRequest = {
  /** Identifies the specific runtime instance of the image lifecycle to cancel. */
  lifecycleExecutionId: string;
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

export const cancelLifecycleExecutionRequestSchema: Schema<CancelLifecycleExecutionRequest> =
  s.object<CancelLifecycleExecutionRequest>(
    {
      lifecycleExecutionId: s.string(),
      clientToken: s.string(),
    },
    { additionalProperties: s.json() },
  );

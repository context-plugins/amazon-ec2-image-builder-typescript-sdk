import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecycleExecutionSchema, type LifecycleExecution } from "./lifecycle-execution.js";

export type GetLifecycleExecutionResponse = {
  lifecycleExecution?: LifecycleExecution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLifecycleExecutionResponseSchema: Schema<GetLifecycleExecutionResponse> =
  s.object<GetLifecycleExecutionResponse>(
    {
      lifecycleExecution: s.optional(s.lazy(() => lifecycleExecutionSchema)),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecycleExecutionSchema, type LifecycleExecution } from "./lifecycle-execution.js";

export type ListLifecycleExecutionsResponse = {
  /** A list of lifecycle runtime instances for the specified resource. */
  lifecycleExecutions?: LifecycleExecution[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLifecycleExecutionsResponseSchema: Schema<ListLifecycleExecutionsResponse> =
  s.object<ListLifecycleExecutionsResponse>(
    {
      lifecycleExecutions: s.optional(s.array(s.lazy(() => lifecycleExecutionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

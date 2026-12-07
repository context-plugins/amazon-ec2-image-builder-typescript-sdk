import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecycleExecutionResourceSchema,
  type LifecycleExecutionResource,
} from "./lifecycle-execution-resource.js";
import { lifecycleExecutionStateSchema, type LifecycleExecutionState } from "./lifecycle-execution-state.js";

export type ListLifecycleExecutionResourcesResponse = {
  /** The unique identifier for the runtime instance of the lifecycle policy. */
  lifecycleExecutionId?: string;
  lifecycleExecutionState?: LifecycleExecutionState;
  /** A list of resources that were identified for lifecycle actions. */
  resources?: LifecycleExecutionResource[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLifecycleExecutionResourcesResponseSchema: Schema<ListLifecycleExecutionResourcesResponse> =
  s.object<ListLifecycleExecutionResourcesResponse>(
    {
      lifecycleExecutionId: s.optional(s.string()),
      lifecycleExecutionState: s.optional(s.lazy(() => lifecycleExecutionStateSchema)),
      resources: s.optional(s.array(s.lazy(() => lifecycleExecutionResourceSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

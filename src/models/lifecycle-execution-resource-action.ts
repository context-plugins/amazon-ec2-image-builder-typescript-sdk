import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";

export type LifecycleExecutionResourceAction = {
  /** The name of the lifecycle action that was identified for the resource. */
  name?: Name;
  /** The reason why the lifecycle policy action is taken. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleExecutionResourceActionSchema: Schema<LifecycleExecutionResourceAction> =
  s.object<LifecycleExecutionResourceAction>(
    {
      name: s.optional(s.lazy(() => nameSchema)),
      reason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

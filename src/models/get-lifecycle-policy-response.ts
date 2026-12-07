import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecyclePolicySchema, type LifecyclePolicy } from "./lifecycle-policy.js";

export type GetLifecyclePolicyResponse = {
  lifecyclePolicy?: LifecyclePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLifecyclePolicyResponseSchema: Schema<GetLifecyclePolicyResponse> =
  s.object<GetLifecyclePolicyResponse>(
    {
      lifecyclePolicy: s.optional(s.lazy(() => lifecyclePolicySchema)),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLifecyclePolicyResponse = {
  /** The Amazon Resource Name (ARN) of the lifecycle policy that was deleted. */
  lifecyclePolicyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLifecyclePolicyResponseSchema: Schema<DeleteLifecyclePolicyResponse> =
  s.object<DeleteLifecyclePolicyResponse>(
    {
      lifecyclePolicyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

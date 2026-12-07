import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLifecyclePolicyResponse = {
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /** The Amazon Resource Name (ARN) of the lifecycle policy that the request created. */
  lifecyclePolicyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLifecyclePolicyResponseSchema: Schema<CreateLifecyclePolicyResponse> =
  s.object<CreateLifecyclePolicyResponse>(
    {
      clientToken: s.optional(s.string()),
      lifecyclePolicyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

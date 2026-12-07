import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutComponentPolicyResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The Amazon Resource Name (ARN) of the component that this policy was applied to. */
  componentArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putComponentPolicyResponseSchema: Schema<PutComponentPolicyResponse> =
  s.object<PutComponentPolicyResponse>(
    {
      requestId: s.optional(s.string()),
      componentArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

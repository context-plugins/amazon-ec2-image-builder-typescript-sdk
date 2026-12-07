import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetComponentPolicyResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The component policy. */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComponentPolicyResponseSchema: Schema<GetComponentPolicyResponse> =
  s.object<GetComponentPolicyResponse>(
    {
      requestId: s.optional(s.string()),
      policy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

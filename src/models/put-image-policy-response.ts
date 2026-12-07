import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutImagePolicyResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The Amazon Resource Name (ARN) of the image that this policy was applied to. */
  imageArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putImagePolicyResponseSchema: Schema<PutImagePolicyResponse> = s.object<PutImagePolicyResponse>(
  {
    requestId: s.optional(s.string()),
    imageArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

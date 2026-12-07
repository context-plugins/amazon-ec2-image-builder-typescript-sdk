import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetImagePolicyResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * The resource policy for the image, as a JSON policy document. If the image has no policy
   * applied, the response contains an empty JSON object ({}).
   */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getImagePolicyResponseSchema: Schema<GetImagePolicyResponse> = s.object<GetImagePolicyResponse>(
  {
    requestId: s.optional(s.string()),
    policy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

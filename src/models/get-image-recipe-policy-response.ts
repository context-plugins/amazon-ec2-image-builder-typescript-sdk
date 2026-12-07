import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetImageRecipePolicyResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * The resource policy for the image recipe, as a JSON policy document. If no policy has been
   * applied, the response contains an empty JSON object ({}).
   */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getImageRecipePolicyResponseSchema: Schema<GetImageRecipePolicyResponse> =
  s.object<GetImageRecipePolicyResponse>(
    {
      requestId: s.optional(s.string()),
      policy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

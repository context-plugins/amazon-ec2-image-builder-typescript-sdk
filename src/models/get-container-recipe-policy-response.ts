import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetContainerRecipePolicyResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * The resource policy for the container recipe, as a JSON policy document. If no policy has been
   * applied, the response contains an empty JSON object ({}).
   */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContainerRecipePolicyResponseSchema: Schema<GetContainerRecipePolicyResponse> =
  s.object<GetContainerRecipePolicyResponse>(
    {
      requestId: s.optional(s.string()),
      policy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

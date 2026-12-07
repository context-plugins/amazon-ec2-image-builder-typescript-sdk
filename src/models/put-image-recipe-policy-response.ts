import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutImageRecipePolicyResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The Amazon Resource Name (ARN) of the image recipe that this policy was applied to. */
  imageRecipeArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putImageRecipePolicyResponseSchema: Schema<PutImageRecipePolicyResponse> =
  s.object<PutImageRecipePolicyResponse>(
    {
      requestId: s.optional(s.string()),
      imageRecipeArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

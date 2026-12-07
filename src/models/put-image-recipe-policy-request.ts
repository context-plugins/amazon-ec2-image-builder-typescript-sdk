import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutImageRecipePolicyRequest = {
  /** The Amazon Resource Name (ARN) of the image recipe that this policy should be applied to. */
  imageRecipeArn: string;
  /** The policy to apply. */
  policy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putImageRecipePolicyRequestSchema: Schema<PutImageRecipePolicyRequest> =
  s.object<PutImageRecipePolicyRequest>(
    {
      imageRecipeArn: s.string(),
      policy: s.string(),
    },
    { additionalProperties: s.json() },
  );

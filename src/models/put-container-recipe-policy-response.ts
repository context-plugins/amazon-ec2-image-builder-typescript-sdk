import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutContainerRecipePolicyResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The Amazon Resource Name (ARN) of the container recipe that this policy was applied to. */
  containerRecipeArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putContainerRecipePolicyResponseSchema: Schema<PutContainerRecipePolicyResponse> =
  s.object<PutContainerRecipePolicyResponse>(
    {
      requestId: s.optional(s.string()),
      containerRecipeArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

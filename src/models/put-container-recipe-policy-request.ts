import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutContainerRecipePolicyRequest = {
  /**
   * The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.
   */
  containerRecipeArn: string;
  /** The policy to apply to the container recipe. */
  policy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putContainerRecipePolicyRequestSchema: Schema<PutContainerRecipePolicyRequest> =
  s.object<PutContainerRecipePolicyRequest>(
    {
      containerRecipeArn: s.string(),
      policy: s.string(),
    },
    { additionalProperties: s.json() },
  );

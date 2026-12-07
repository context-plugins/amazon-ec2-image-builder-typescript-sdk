import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutImagePolicyRequest = {
  /** The Amazon Resource Name (ARN) of the image that this policy should be applied to. */
  imageArn: string;
  /**
   * The resource policy to apply to the image, as a JSON policy document. Image Builder validates
   * the policy with Amazon Web Services RAM before applying it, and rejects invalid policies with
   * InvalidParameterValueException.
   */
  policy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putImagePolicyRequestSchema: Schema<PutImagePolicyRequest> = s.object<PutImagePolicyRequest>(
  {
    imageArn: s.string(),
    policy: s.string(),
  },
  { additionalProperties: s.json() },
);

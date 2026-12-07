import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutComponentPolicyRequest = {
  /** The Amazon Resource Name (ARN) of the component that this policy should be applied to. */
  componentArn: string;
  /** The policy to apply. */
  policy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putComponentPolicyRequestSchema: Schema<PutComponentPolicyRequest> =
  s.object<PutComponentPolicyRequest>(
    {
      componentArn: s.string(),
      policy: s.string(),
    },
    { additionalProperties: s.json() },
  );

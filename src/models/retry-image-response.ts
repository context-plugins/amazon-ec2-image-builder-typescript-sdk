import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetryImageResponse = {
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /** The ARN of the image to be retried. */
  imageBuildVersionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryImageResponseSchema: Schema<RetryImageResponse> = s.object<RetryImageResponse>(
  {
    clientToken: s.optional(s.string()),
    imageBuildVersionArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

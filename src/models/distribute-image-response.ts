import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DistributeImageResponse = {
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /**
   * The Amazon Resource Name (ARN) of the new Image Builder image resource that this operation
   * creates to track the distribution. Use this ARN with GetImage to monitor distribution progress.
   */
  imageBuildVersionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const distributeImageResponseSchema: Schema<DistributeImageResponse> =
  s.object<DistributeImageResponse>(
    {
      clientToken: s.optional(s.string()),
      imageBuildVersionArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

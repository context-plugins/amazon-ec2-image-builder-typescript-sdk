import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteImageResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * The Amazon Resource Name (ARN) of the Image Builder image resource that this request deleted.
   */
  imageBuildVersionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteImageResponseSchema: Schema<DeleteImageResponse> = s.object<DeleteImageResponse>(
  {
    requestId: s.optional(s.string()),
    imageBuildVersionArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

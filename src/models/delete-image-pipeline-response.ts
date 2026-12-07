import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteImagePipelineResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The Amazon Resource Name (ARN) of the image pipeline that was deleted. */
  imagePipelineArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteImagePipelineResponseSchema: Schema<DeleteImagePipelineResponse> =
  s.object<DeleteImagePipelineResponse>(
    {
      requestId: s.optional(s.string()),
      imagePipelineArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

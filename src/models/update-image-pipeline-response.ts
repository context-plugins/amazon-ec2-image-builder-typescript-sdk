import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateImagePipelineResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /** The Amazon Resource Name (ARN) of the image pipeline that was updated by this request. */
  imagePipelineArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateImagePipelineResponseSchema: Schema<UpdateImagePipelineResponse> =
  s.object<UpdateImagePipelineResponse>(
    {
      requestId: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      imagePipelineArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

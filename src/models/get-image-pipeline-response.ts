import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imagePipelineSchema, type ImagePipeline } from "./image-pipeline.js";

export type GetImagePipelineResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  imagePipeline?: ImagePipeline;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getImagePipelineResponseSchema: Schema<GetImagePipelineResponse> =
  s.object<GetImagePipelineResponse>(
    {
      requestId: s.optional(s.string()),
      imagePipeline: s.optional(s.lazy(() => imagePipelineSchema)),
    },
    { additionalProperties: s.json() },
  );

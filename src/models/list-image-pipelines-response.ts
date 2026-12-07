import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imagePipelineSchema, type ImagePipeline } from "./image-pipeline.js";

export type ListImagePipelinesResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The list of image pipelines. */
  imagePipelineList?: ImagePipeline[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImagePipelinesResponseSchema: Schema<ListImagePipelinesResponse> =
  s.object<ListImagePipelinesResponse>(
    {
      requestId: s.optional(s.string()),
      imagePipelineList: s.optional(s.array(s.lazy(() => imagePipelineSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

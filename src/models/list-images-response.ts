import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageVersionSchema, type ImageVersion } from "./image-version.js";

export type ListImagesResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * The list of image semantic versions. The semantic version has four nodes: ../. You can assign
   * values for the first three, and can filter on all of them. Filtering: You can use wildcards (x)
   * to specify the most recent versions or nodes when selecting the base image or components for
   * your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard
   * must also be wildcards.
   */
  imageVersionList?: ImageVersion[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImagesResponseSchema: Schema<ListImagesResponse> = s.object<ListImagesResponse>(
  {
    requestId: s.optional(s.string()),
    imageVersionList: s.optional(s.array(s.lazy(() => imageVersionSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

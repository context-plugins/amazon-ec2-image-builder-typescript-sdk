import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ListImagePipelineImagesRequest = {
  /** The Amazon Resource Name (ARN) of the image pipeline whose images you want to view. */
  imagePipelineArn: string;
  /** Use the following filters to streamline results: name version */
  filters?: Filter[];
  /**
   * The maximum number of items to return in a single request. If you don't specify a value, Image
   * Builder returns up to 25 items. The largest page size that you can request is 100 items. A page
   * can contain fewer items than the maximum, with a nextToken to continue paging.
   */
  maxResults?: number;
  /**
   * A token to specify where to start paginating. Use the nextToken value from a previously
   * truncated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImagePipelineImagesRequestSchema: Schema<ListImagePipelineImagesRequest> =
  s.object<ListImagePipelineImagesRequest>(
    {
      imagePipelineArn: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

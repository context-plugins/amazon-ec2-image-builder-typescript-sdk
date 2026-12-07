import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageScanFindingAggregationSchema,
  type ImageScanFindingAggregation,
} from "./image-scan-finding-aggregation.js";

export type ListImageScanFindingAggregationsResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * The aggregation type specifies what type of key is used to group the image scan findings. Image
   * Builder returns results based on the request filter. If you didn't specify a filter in the
   * request, the type defaults to accountId. Aggregation types accountId imageBuildVersionArn
   * imagePipelineArn vulnerabilityId Each aggregation includes counts by severity level for medium
   * severity and higher level findings, plus a total for all of the findings for each key value.
   */
  aggregationType?: string;
  /** An array of image scan finding aggregations that match the filter criteria. */
  responses?: ImageScanFindingAggregation[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImageScanFindingAggregationsResponseSchema: Schema<ListImageScanFindingAggregationsResponse> =
  s.object<ListImageScanFindingAggregationsResponse>(
    {
      requestId: s.optional(s.string()),
      aggregationType: s.optional(s.string()),
      responses: s.optional(s.array(s.lazy(() => imageScanFindingAggregationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountAggregationSchema, type AccountAggregation } from "./account-aggregation.js";
import { imageAggregationSchema, type ImageAggregation } from "./image-aggregation.js";
import {
  imagePipelineAggregationSchema,
  type ImagePipelineAggregation,
} from "./image-pipeline-aggregation.js";
import {
  vulnerabilityIdAggregationSchema,
  type VulnerabilityIdAggregation,
} from "./vulnerability-id-aggregation.js";

export type ImageScanFindingAggregation = {
  accountAggregation?: AccountAggregation;
  imageAggregation?: ImageAggregation;
  imagePipelineAggregation?: ImagePipelineAggregation;
  vulnerabilityIdAggregation?: VulnerabilityIdAggregation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageScanFindingAggregationSchema: Schema<ImageScanFindingAggregation> =
  s.object<ImageScanFindingAggregation>(
    {
      accountAggregation: s.optional(s.lazy(() => accountAggregationSchema)),
      imageAggregation: s.optional(s.lazy(() => imageAggregationSchema)),
      imagePipelineAggregation: s.optional(s.lazy(() => imagePipelineAggregationSchema)),
      vulnerabilityIdAggregation: s.optional(s.lazy(() => vulnerabilityIdAggregationSchema)),
    },
    { additionalProperties: s.json() },
  );

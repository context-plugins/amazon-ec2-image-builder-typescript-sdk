import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type ImageAggregation = {
  /** The Amazon Resource Name (ARN) that identifies the image for this aggregation. */
  imageBuildVersionArn?: string;
  severityCounts?: SeverityCounts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageAggregationSchema: Schema<ImageAggregation> = s.object<ImageAggregation>(
  {
    imageBuildVersionArn: s.optional(s.string()),
    severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
  },
  { additionalProperties: s.json() },
);

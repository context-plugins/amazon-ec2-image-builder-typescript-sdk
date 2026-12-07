import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CvssScoreAdjustment = {
  /** The metric that Amazon Inspector used to adjust the CVSS score. */
  metric?: string;
  /** The reason for the CVSS score adjustment. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cvssScoreAdjustmentSchema: Schema<CvssScoreAdjustment> = s.object<CvssScoreAdjustment>(
  {
    metric: s.optional(s.string()),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cvssScoreAdjustmentSchema, type CvssScoreAdjustment } from "./cvss-score-adjustment.js";

export type CvssScoreDetails = {
  /** The source for the CVSS score. */
  scoreSource?: string;
  /**
   * The source of the CVSS data that the Amazon Inspector score for the finding is based on, for
   * example NVD or a vendor security feed.
   */
  cvssSource?: string;
  /** The CVSS version that generated the score. */
  version?: string;
  /** The CVSS score. */
  score?: number;
  /** A vector that measures the severity of the vulnerability. */
  scoringVector?: string;
  /**
   * The adjustments that Amazon Inspector applied to the base CVSS score to produce its own score
   * for the finding. The list is empty when Amazon Inspector made no adjustments.
   */
  adjustments?: CvssScoreAdjustment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cvssScoreDetailsSchema: Schema<CvssScoreDetails> = s.object<CvssScoreDetails>(
  {
    scoreSource: s.optional(s.string()),
    cvssSource: s.optional(s.string()),
    version: s.optional(s.string()),
    score: s.optional(s.float64()),
    scoringVector: s.optional(s.string()),
    adjustments: s.optional(s.array(s.lazy(() => cvssScoreAdjustmentSchema))),
  },
  { additionalProperties: s.json() },
);

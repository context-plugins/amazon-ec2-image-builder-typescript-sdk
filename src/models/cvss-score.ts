import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CvssScore = {
  /** The CVSS base score. */
  baseScore?: number;
  /** The vector string of the CVSS score. */
  scoringVector?: string;
  /** The CVSS version that generated the score. */
  version?: string;
  /** The source of the CVSS score. */
  source?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cvssScoreSchema: Schema<CvssScore> = s.object<CvssScore>(
  {
    baseScore: s.optional(s.float64()),
    scoringVector: s.optional(s.string()),
    version: s.optional(s.string()),
    source: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

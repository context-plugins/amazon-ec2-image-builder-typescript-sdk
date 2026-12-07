import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SeverityCounts = {
  /** The total number of findings across all severity levels for the specified filter. */
  all?: number;
  /** The number of critical severity findings for the specified filter. */
  critical?: number;
  /** The number of high severity findings for the specified filter. */
  high?: number;
  /** The number of medium severity findings for the specified filter. */
  medium?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const severityCountsSchema: Schema<SeverityCounts> = s.object<SeverityCounts>(
  {
    all: s.optional(s.int()),
    critical: s.optional(s.int()),
    high: s.optional(s.int()),
    medium: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);

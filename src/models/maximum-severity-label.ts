import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The maximum severity allowed for findings on the output AMI. A finding above this severity fails
 * the image, unless fixAvailable excludes it. Valid values are INFORMATIONAL, LOW, MEDIUM, and
 * HIGH. A CRITICAL finding that counts always fails the image.
 */
export const MaximumSeverityLabel = {
  Informational: "INFORMATIONAL",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type MaximumSeverityLabel =
  | (typeof MaximumSeverityLabel)[keyof typeof MaximumSeverityLabel]
  | (string & {});

export const maximumSeverityLabelSchema: EnumSchema<MaximumSeverityLabel> =
  s.enumOf<MaximumSeverityLabel>(MaximumSeverityLabel);

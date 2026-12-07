import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maximumSeverityLabelSchema, type MaximumSeverityLabel } from "./maximum-severity-label.js";

export type ScanResultCondition = {
  /**
   * The maximum severity allowed for findings on the output AMI. A finding above this severity
   * fails the image, unless fixAvailable excludes it. Valid values are INFORMATIONAL, LOW, MEDIUM,
   * and HIGH. A CRITICAL finding that counts always fails the image.
   */
  maximumSeverityLabel: MaximumSeverityLabel;
  /**
   * Specifies whether only findings that have a fix available count toward maximumSeverityLabel.
   * When false, Image Builder counts every finding. The default is true.
   */
  fixAvailable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanResultConditionSchema: Schema<ScanResultCondition> = s.object<ScanResultCondition>(
  {
    maximumSeverityLabel: maximumSeverityLabelSchema,
    fixAvailable: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);

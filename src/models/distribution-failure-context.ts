import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionFailureSchema, type RegionFailure } from "./region-failure.js";

export type DistributionFailureContext = {
  /** The error message for the distribution failure. */
  errorMessage?: string;
  /**
   * The details about the failure for each Region where the image didn't finish distribution or
   * configuration.
   */
  regionFailures?: RegionFailure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const distributionFailureContextSchema: Schema<DistributionFailureContext> =
  s.object<DistributionFailureContext>(
    {
      errorMessage: s.optional(s.string()),
      regionFailures: s.optional(s.array(s.lazy(() => regionFailureSchema))),
    },
    { additionalProperties: s.json() },
  );

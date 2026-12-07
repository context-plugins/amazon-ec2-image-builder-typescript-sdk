import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageConfigurationStepSchema, type ImageConfigurationStep } from "./image-configuration-step.js";
import { statusRegionFailureSchema, type StatusRegionFailure } from "./status-region-failure.js";

export type RegionFailure = {
  /** The Region where the failure occurred. */
  region?: string;
  /**
   * The failure status for the Region. Indicates whether the process failed, was canceled, or timed
   * out.
   */
  status?: StatusRegionFailure;
  /**
   * The image configuration step where the failure occurred. Image Builder sets this property when
   * the failure happened during post-distribution configuration, such as launch template updates or
   * virtual machine (VM) export. This property doesn't appear for failures that occurred while
   * Image Builder copied the image to the Region.
   */
  imageConfigurationStep?: ImageConfigurationStep;
  /** The error message for the failure in the Region. */
  errorMessage?: string;
  /** The account ID of the account that the image was distributed to in the Region. */
  targetAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionFailureSchema: Schema<RegionFailure> = s.object<RegionFailure>(
  {
    region: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusRegionFailureSchema)),
    imageConfigurationStep: s.optional(s.lazy(() => imageConfigurationStepSchema)),
    errorMessage: s.optional(s.string()),
    targetAccountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

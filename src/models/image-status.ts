import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status that the image had when the failure occurred. This indicates the stage of the image
 * creation process where the image failed, for example BUILDING or DISTRIBUTING.
 */
export const ImageStatus = {
  Pending: "PENDING",
  Creating: "CREATING",
  Building: "BUILDING",
  Testing: "TESTING",
  Distributing: "DISTRIBUTING",
  Integrating: "INTEGRATING",
  Available: "AVAILABLE",
  Cancelled: "CANCELLED",
  Failed: "FAILED",
  Deprecated: "DEPRECATED",
  Deleted: "DELETED",
  Disabled: "DISABLED",
} as const;
export type ImageStatus = (typeof ImageStatus)[keyof typeof ImageStatus] | (string & {});

export const imageStatusSchema: EnumSchema<ImageStatus> = s.enumOf<ImageStatus>(ImageStatus);

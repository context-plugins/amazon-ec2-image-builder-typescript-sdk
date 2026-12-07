import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the image. A new image moves through build, test, and distribution statuses during
 * creation, and ends in the AVAILABLE, FAILED, or CANCELLED state. The DEPRECATED, DISABLED, and
 * DELETED statuses come from later resource management actions.
 */
export const StatusEc2ImageBuilderGetimageApi = {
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
export type StatusEc2ImageBuilderGetimageApi =
  | (typeof StatusEc2ImageBuilderGetimageApi)[keyof typeof StatusEc2ImageBuilderGetimageApi]
  | (string & {});

export const statusEc2ImageBuilderGetimageApiSchema: EnumSchema<StatusEc2ImageBuilderGetimageApi> =
  s.enumOf<StatusEc2ImageBuilderGetimageApi>(StatusEc2ImageBuilderGetimageApi);

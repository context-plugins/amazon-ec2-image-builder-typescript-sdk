import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the last image that this pipeline built, such as BUILDING, TESTING, FAILED, or
 * AVAILABLE.
 */
export const LastRunStatus = {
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
export type LastRunStatus = (typeof LastRunStatus)[keyof typeof LastRunStatus] | (string & {});

export const lastRunStatusSchema: EnumSchema<LastRunStatus> = s.enumOf<LastRunStatus>(LastRunStatus);

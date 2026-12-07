import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The failure status for the Region. Indicates whether the process failed, was canceled, or timed
 * out.
 */
export const StatusRegionFailure = {
  Failed: "FAILED",
  Cancelled: "CANCELLED",
  TimedOut: "TIMED_OUT",
} as const;
export type StatusRegionFailure =
  | (typeof StatusRegionFailure)[keyof typeof StatusRegionFailure]
  | (string & {});

export const statusRegionFailureSchema: EnumSchema<StatusRegionFailure> =
  s.enumOf<StatusRegionFailure>(StatusRegionFailure);

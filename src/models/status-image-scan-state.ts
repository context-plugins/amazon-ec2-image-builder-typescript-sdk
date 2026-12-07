import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of vulnerability scans for the image. The scan starts as PENDING and moves
 * through SCANNING and COLLECTING to COMPLETED. Image Builder sets the status to ABANDONED if the
 * image reaches a terminal state before the scan finding collection completes. A scan can also end
 * as FAILED or TIMED_OUT.
 */
export const StatusImageScanState = {
  Pending: "PENDING",
  Scanning: "SCANNING",
  Collecting: "COLLECTING",
  Completed: "COMPLETED",
  Abandoned: "ABANDONED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
} as const;
export type StatusImageScanState =
  | (typeof StatusImageScanState)[keyof typeof StatusImageScanState]
  | (string & {});

export const statusImageScanStateSchema: EnumSchema<StatusImageScanState> =
  s.enumOf<StatusImageScanState>(StatusImageScanState);

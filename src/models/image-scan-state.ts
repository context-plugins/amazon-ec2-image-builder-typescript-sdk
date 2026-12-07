import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusImageScanStateSchema, type StatusImageScanState } from "./status-image-scan-state.js";

export type ImageScanState = {
  /**
   * The current state of vulnerability scans for the image. The scan starts as PENDING and moves
   * through SCANNING and COLLECTING to COMPLETED. Image Builder sets the status to ABANDONED if the
   * image reaches a terminal state before the scan finding collection completes. A scan can also
   * end as FAILED or TIMED_OUT.
   */
  status?: StatusImageScanState;
  /** The reason for the scan status for the image. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageScanStateSchema: Schema<ImageScanState> = s.object<ImageScanState>(
  {
    status: s.optional(s.lazy(() => statusImageScanStateSchema)),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

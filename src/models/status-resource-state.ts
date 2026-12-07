import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status to which you want to move the image resource. Set the status to AVAILABLE to restore
 * an image that's currently deprecated or disabled.
 */
export const StatusResourceState = {
  Available: "AVAILABLE",
  Deleted: "DELETED",
  Deprecated: "DEPRECATED",
  Disabled: "DISABLED",
} as const;
export type StatusResourceState =
  | (typeof StatusResourceState)[keyof typeof StatusResourceState]
  | (string & {});

export const statusResourceStateSchema: EnumSchema<StatusResourceState> =
  s.enumOf<StatusResourceState>(StatusResourceState);

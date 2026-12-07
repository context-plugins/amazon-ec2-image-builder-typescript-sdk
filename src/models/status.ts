import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the image pipeline. If you don't specify a status, it defaults to ENABLED. A
 * disabled pipeline doesn't run on its schedule, but you can still start builds manually.
 */
export const Status = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);

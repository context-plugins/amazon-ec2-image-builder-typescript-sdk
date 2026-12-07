import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the component. Components with a status of DEPRECATED or DISABLED can't be
 * added to new recipes.
 */
export const StatusEc2ImageBuilderGetComponentApi = {
  Deprecated: "DEPRECATED",
  Disabled: "DISABLED",
  Active: "ACTIVE",
} as const;
export type StatusEc2ImageBuilderGetComponentApi =
  | (typeof StatusEc2ImageBuilderGetComponentApi)[keyof typeof StatusEc2ImageBuilderGetComponentApi]
  | (string & {});

export const statusEc2ImageBuilderGetComponentApiSchema: EnumSchema<StatusEc2ImageBuilderGetComponentApi> =
  s.enumOf<StatusEc2ImageBuilderGetComponentApi>(StatusEc2ImageBuilderGetComponentApi);

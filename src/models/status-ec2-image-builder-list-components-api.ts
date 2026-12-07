import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes the current status of the component version. */
export const StatusEc2ImageBuilderListComponentsApi = {
  Deprecated: "DEPRECATED",
  Disabled: "DISABLED",
  Active: "ACTIVE",
} as const;
export type StatusEc2ImageBuilderListComponentsApi =
  | (typeof StatusEc2ImageBuilderListComponentsApi)[keyof typeof StatusEc2ImageBuilderListComponentsApi]
  | (string & {});

export const statusEc2ImageBuilderListComponentsApiSchema: EnumSchema<StatusEc2ImageBuilderListComponentsApi> =
  s.enumOf<StatusEc2ImageBuilderListComponentsApi>(StatusEc2ImageBuilderListComponentsApi);

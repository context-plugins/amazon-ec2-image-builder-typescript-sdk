import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The runtime status of the lifecycle execution. */
export const StatusEc2ImageBuilderOperationsApi = {
  InProgress: "IN_PROGRESS",
  Cancelled: "CANCELLED",
  Cancelling: "CANCELLING",
  Failed: "FAILED",
  Success: "SUCCESS",
  Pending: "PENDING",
} as const;
export type StatusEc2ImageBuilderOperationsApi =
  | (typeof StatusEc2ImageBuilderOperationsApi)[keyof typeof StatusEc2ImageBuilderOperationsApi]
  | (string & {});

export const statusEc2ImageBuilderOperationsApiSchema: EnumSchema<StatusEc2ImageBuilderOperationsApi> =
  s.enumOf<StatusEc2ImageBuilderOperationsApi>(StatusEc2ImageBuilderOperationsApi);

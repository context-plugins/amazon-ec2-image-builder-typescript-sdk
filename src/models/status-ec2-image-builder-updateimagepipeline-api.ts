import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the image pipeline. Defaults to ENABLED when omitted. To keep a pipeline disabled,
 * include this property set to DISABLED in your update request.
 */
export const StatusEc2ImageBuilderUpdateimagepipelineApi = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StatusEc2ImageBuilderUpdateimagepipelineApi =
  | (typeof StatusEc2ImageBuilderUpdateimagepipelineApi)[keyof typeof StatusEc2ImageBuilderUpdateimagepipelineApi]
  | (string & {});

export const statusEc2ImageBuilderUpdateimagepipelineApiSchema: EnumSchema<StatusEc2ImageBuilderUpdateimagepipelineApi> =
  s.enumOf<StatusEc2ImageBuilderUpdateimagepipelineApi>(StatusEc2ImageBuilderUpdateimagepipelineApi);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the image pipeline. A disabled pipeline doesn't run on its schedule, but you can
 * still start builds manually. Image Builder can also disable a pipeline automatically when
 * consecutive scheduled builds fail.
 */
export const StatusEc2ImageBuilderGetimagepipelineApi = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StatusEc2ImageBuilderGetimagepipelineApi =
  | (typeof StatusEc2ImageBuilderGetimagepipelineApi)[keyof typeof StatusEc2ImageBuilderGetimagepipelineApi]
  | (string & {});

export const statusEc2ImageBuilderGetimagepipelineApiSchema: EnumSchema<StatusEc2ImageBuilderGetimagepipelineApi> =
  s.enumOf<StatusEc2ImageBuilderGetimagepipelineApi>(StatusEc2ImageBuilderGetimagepipelineApi);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The platform of the image pipeline, inherited from the recipe that the pipeline uses. */
export const PlatformEc2ImageBuilderGetimagepipelineApi = {
  Windows: "Windows",
  Linux: "Linux",
  MacOs: "macOS",
} as const;
export type PlatformEc2ImageBuilderGetimagepipelineApi =
  | (typeof PlatformEc2ImageBuilderGetimagepipelineApi)[keyof typeof PlatformEc2ImageBuilderGetimagepipelineApi]
  | (string & {});

export const platformEc2ImageBuilderGetimagepipelineApiSchema: EnumSchema<PlatformEc2ImageBuilderGetimagepipelineApi> =
  s.enumOf<PlatformEc2ImageBuilderGetimagepipelineApi>(PlatformEc2ImageBuilderGetimagepipelineApi);
